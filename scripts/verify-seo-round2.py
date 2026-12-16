"""Owner-requested round-two metadata: baseline, exact field checks, held-page protection."""
import argparse, concurrent.futures, csv, html, json, pathlib, re, runpy, time, urllib.parse, urllib.request
from typing import Any
ROOT=pathlib.Path(__file__).resolve().parents[1]
BASE=runpy.run_path(str(ROOT/'scripts/verify-approved-seo.py'))
class Parser(BASE['MetadataParser']):
    def __init__(self):
        super().__init__(); self.result.update(h1=[],forms=[],jsonld=[]);self.h1=False;self.jsonld=False
    def handle_starttag(self,tag,attrs):
        super().handle_starttag(tag,attrs);a=dict(attrs)
        if tag=='h1':self.h1=True;self.result['h1'].append('')
        if tag in ['form','input','textarea','select']:
            self.result['forms'].append([tag,{k:v for k,v in a.items() if k in ['name','type','action','method','required','checked','value','disabled','id']}])
        if tag=='script' and a.get('type')=='application/ld+json':self.jsonld=True;self.result['jsonld'].append('')
    def handle_endtag(self,tag):
        super().handle_endtag(tag)
        if tag=='h1':self.h1=False
        if tag=='script':self.jsonld=False
    def handle_data(self,data):
        super().handle_data(data)
        if self.h1:self.result['h1'][-1]+=data
        if self.jsonld:self.result['jsonld'][-1]+=data

def crawl(base: str,path: str) -> tuple[str,dict[str,Any]]:
    for attempt in range(3):
        try:
            request=urllib.request.Request(base.rstrip('/')+path,headers={'User-Agent':'CAROS-SEO-round2-verification/1.0'})
            with urllib.request.urlopen(request,timeout=60) as r:
                p=Parser();p.feed(r.read().decode());return path,{'status':r.status,**p.result}
        except Exception:
            if attempt==2:raise
            time.sleep(1)
    raise RuntimeError('Crawl retry exhausted')

def requested_paths():
    rows=json.loads((ROOT/'docs/seo-round2-request.json').read_text())
    paths=set(urllib.parse.urlsplit(r['page']).path for r in rows)
    paths.update(json.loads((ROOT/'lib/approved-seo.json').read_text()))
    paths.update('/es'+p[3:] if p.startswith('/en/') else '/en'+p[3:] for p in list(paths))
    # Extract bounded loc text only: no XML entity/DTD expansion on a fetched document.
    with urllib.request.urlopen('https://getcaros.com/sitemap.xml',timeout=60) as r:raw=r.read(2_000_001)
    assert len(raw)<=2_000_000,'Sitemap unexpectedly large'
    for loc in re.findall(r'<loc>([^<]{1,2048})</loc>',raw.decode()):
        u=urllib.parse.urlsplit(html.unescape(loc))
        if u.netloc=='getcaros.com':paths.add(u.path or '/')
    return sorted(paths)

def check(results,baseline,registry):
    errors=[]
    for path,r in results.items():
        old=baseline[path];copy=registry.get(path,{})
        expected_titles=[copy['title']] if 'title' in copy else old['titles']
        if r['titles']!=expected_titles:errors.append([path,'title',r['titles'],expected_titles])
        expected_description=[copy['description']] if 'description' in copy else old['meta'].get('description')
        if r['meta'].get('description')!=expected_description:errors.append([path,'description',r['meta'].get('description'),expected_description])
        for k in ['status','links','h1','forms','jsonld']:
            if r.get(k)!=old.get(k):errors.append([path,k,'unintended change'])
        allowed={}
        if 'title' in copy:allowed.update({'og:title':copy['title'],'twitter:title':copy['title']})
        if 'description' in copy:allowed.update({'og:description':copy['description'],'twitter:description':copy['description']})
        for k in set(r['meta'])|set(old['meta']):
            if k=='description':continue
            if r['meta'].get(k)==old['meta'].get(k):continue
            if k not in allowed or r['meta'].get(k)!=[allowed[k]]:errors.append([path,k,'unintended meta change',r['meta'].get(k),old['meta'].get(k)])
    return errors

def main():
    p=argparse.ArgumentParser();p.add_argument('--base',default='https://getcaros.com');p.add_argument('--out',required=True);p.add_argument('--baseline');p.add_argument('--report');a=p.parse_args()
    old=json.loads(pathlib.Path(a.baseline).read_text()) if a.baseline else None
    paths=sorted(old) if old else requested_paths()
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:results=dict(ex.map(lambda path:crawl(a.base,path),paths))
    pathlib.Path(a.out).write_text(json.dumps(results,ensure_ascii=False,indent=2)+'\n')
    registry=json.loads((ROOT/'lib/approved-seo-round2.json').read_text())
    if not old:
        changed={};already=[]
        for path,copy in registry.items():
            assert results[path]['status']==200,path
            for field,value in copy.items():
                current=results[path]['titles'][0] if field=='title' else results[path]['meta'].get('description',[''])[0]
                if current==value:already.append([path,field])
                else:changed.setdefault(path,{})[field]=value
        print(json.dumps({'baseline_urls':len(results),'requested_changes':sum(map(len,registry.values())),'needed_fields':sum(map(len,changed.values())),'needed_pages':len(changed),'already_matching_fields':already},ensure_ascii=False,indent=2))
        return
    errors=check(results,old,registry)
    if errors:
        print(json.dumps(errors,ensure_ascii=False,indent=2));raise SystemExit('FAILED: '+str(len(errors))+' metadata/body preservation checks')
    print('PASS:',len(results),'URLs; exact requested metadata, keep-current/held/unlisted metadata, forms, H1, JSON-LD, images, canonicals/hreflang and robots preserved.')
    if a.report:
        rows=json.loads((ROOT/'docs/seo-round2-request.json').read_text())
        with open(a.report,'w',newline='') as f:
            w=csv.writer(f);w.writerow(['page','title','description','result'])
            for row in rows:
                path=urllib.parse.urlsplit(row['page']).path;r=results[path]
                w.writerow([row['page'],r['titles'][0],r['meta'].get('description',[''])[0],'ON HOLD — UNCHANGED' if row['status'].startswith('ON HOLD') else 'VERIFIED — EXACT REQUEST; KEEP-CURRENT FIELDS RETAINED'])
if __name__=='__main__':main()

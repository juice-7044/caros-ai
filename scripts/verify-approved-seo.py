import argparse, concurrent.futures, html.parser, json, pathlib, urllib.request
ROOT=pathlib.Path(__file__).resolve().parents[1]
APPROVED=json.loads((ROOT/'lib/approved-seo.json').read_text())
class MetadataParser(html.parser.HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True); self.result={'titles':[],'meta':{},'links':{}}; self.title=False
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='title':self.title=True; self.result['titles'].append('')
        if tag=='meta' and ('name' in a or 'property' in a):self.result['meta'].setdefault(a.get('name',a.get('property')),[]).append(a.get('content',''))
        if tag=='link' and a.get('rel') in ['canonical','alternate']:self.result['links'][a.get('hreflang','canonical')]=a.get('href')
    def handle_endtag(self,tag):
        if tag=='title':self.title=False
    def handle_data(self,data):
        if self.title:self.result['titles'][-1]+=data

def crawl(base,path):
    req=urllib.request.Request(base.rstrip('/')+path,headers={'User-Agent':'CAROS-approved-SEO-verification/1.0'})
    with urllib.request.urlopen(req,timeout=60) as r:
        p=MetadataParser();p.feed(r.read().decode());return path,{'status':r.status,**p.result}

def main():
    p=argparse.ArgumentParser();p.add_argument('--base',default='https://getcaros.com');p.add_argument('--out',required=True);p.add_argument('--baseline');a=p.parse_args()
    paths=list(APPROVED)
    paths+=['/es'+x[3:] if x.startswith('/en/') else '/en'+x[3:] for x in list(paths)]
    assert len(set(paths))==16
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:results=dict(ex.map(lambda path:crawl(a.base,path),paths))
    pathlib.Path(a.out).write_text(json.dumps(results,ensure_ascii=False,indent=2))
    if a.baseline:
        old=json.loads(pathlib.Path(a.baseline).read_text())
        for path,r in results.items():
            assert r['status']==200,path
            if path in APPROVED:
                copy=APPROVED[path];assert r['titles']==[copy['title']],(path,r['titles'])
                assert r['meta'].get('description')==[copy['description']] if 'description' in copy else r['meta'].get('description')==old[path]['meta'].get('description'),(path,'description')
                assert r['meta'].get('og:title')==[copy['title']],(path,'og:title')
                for k in ['og:image','twitter:image']:
                    assert r['meta'].get(k)==old[path]['meta'].get(k),(path,k,'share image changed')
                assert r['links']==old[path]['links'],(path,'canonicals/hreflang changed')
                assert r['meta'].get('robots')==old[path]['meta'].get('robots'),(path,'robots')
            else:assert r==old[path],(path,'unlisted locale changed')
        print('PASS: all 8 titles, 7 descriptions, pending Spanish description retained; 8 counterpart routes unchanged; images, canonicals, hreflang and robots preserved (16 URLs).')
    else:print('Baseline saved:',len(results),'URLs; HTTP',sorted(set(x['status'] for x in results.values())))
if __name__=='__main__':main()

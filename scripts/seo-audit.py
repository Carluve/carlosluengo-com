#!/usr/bin/env python3
"""Live SEO audit of carlosluengo.com: crawls the sitemap and reports duplicate
titles and descriptions, long titles, canonicals, H1s, JSON-LD types, missing alts,
noindex pages and thin pages. Usage: python3 scripts/seo-audit.py (writes pages.json
and links.txt in the current directory)."""
import re, json, sys, urllib.request, concurrent.futures as cf, html
from collections import Counter, defaultdict
# Python's default User-Agent gets a 403 from bot protection, so send a browser-like one.
UA={'User-Agent':'Mozilla/5.0 (seo-audit)'}
def get(u):
    try:
        r=urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=20)
        return r.status, r.read().decode('utf-8','replace'), r.geturl()
    except urllib.error.HTTPError as e: return e.code,'',u
    except Exception as e: return 0,str(e),u
_,idx,_=get('https://carlosluengo.com/sitemap-index.xml')
urls=[]
for sm in re.findall(r'<loc>(.*?)</loc>',idx):
    _,x,_=get(sm); urls+=re.findall(r'<loc>(.*?)</loc>',x)
print('sitemap urls',len(urls))
def an(u):
    s,b,f=get(u); d={'u':u,'s':s}
    if s!=200: return d
    t=re.search(r'<title>(.*?)</title>',b,re.S); d['title']=html.unescape(t.group(1).strip()) if t else None
    m=re.search(r'<meta[^>]*name="description"[^>]*>',b); 
    d['desc']=html.unescape(re.search(r'content="([^"]*)"',m.group(0)).group(1)) if m else None
    c=re.search(r'<link[^>]*rel="canonical"[^>]*>',b); d['canon']=re.search(r'href="([^"]*)"',c.group(0)).group(1) if c else None
    d['h1']=len(re.findall(r'<h1[\s>]',b))
    d['ld']=[]
    for j in re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>',b,re.S):
        try:
            o=json.loads(j); objs=o.get('@graph',[o]) if isinstance(o,dict) else o
            d['ld']+= [x.get('@type') for x in objs if isinstance(x,dict)]
        except Exception as e: d['ld'].append('PARSEFAIL')
    imgs=re.findall(r'<img[^>]*>',b); d['noalt']=sum(1 for i in imgs if not re.search(r'alt="[^"]+',i))
    d['hreflang']=re.findall(r'hreflang="([^"]+)"',b)
    d['robots']=(re.search(r'name="robots" content="([^"]*)"',b) or re.search(r'content="([^"]*)" name="robots"',b))
    d['robots']=d['robots'].group(1) if d['robots'] else None
    d['lang']=(re.search(r'<html[^>]*lang="([^"]*)"',b) or [None,None])[1]
    d['ogimg']=bool(re.search(r'og:image',b)); d['md']=bool(re.search(r'type="text/markdown"',b))
    d['links']=list(set(re.findall(r'href="(/[^"#?]*)"',b)))
    d['words']=len(re.sub(r'<[^>]+>',' ',re.sub(r'<(script|style)[^>]*>.*?</\1>','',b,flags=re.S)).split())
    return d
with cf.ThreadPoolExecutor(12) as ex: R=list(ex.map(an,urls))
json.dump(R,open('pages.json','w'),ensure_ascii=False,indent=1)
bad=[r for r in R if r['s']!=200]; print('non200',[(r['u'],r['s']) for r in bad])
ok=[r for r in R if r['s']==200]
tc=Counter(r['title'] for r in ok); dc=Counter(r['desc'] for r in ok)
print('dup titles',[(t,n) for t,n in tc.items() if n>1][:10])
print('dup desc',sum(n for d,n in dc.items() if n>1), [ (d[:60],n) for d,n in dc.items() if n>1][:8])
print('no desc',[r['u'] for r in ok if not r['desc']][:10])
print('title>60',len([r for r in ok if r['title'] and len(r['title'])>60]), 'desc>160',len([r for r in ok if r['desc'] and len(r['desc'])>160]),'desc<70',len([r for r in ok if r['desc'] and len(r['desc'])<70]))
print('canon mismatch',[(r['u'],r['canon']) for r in ok if r['canon'] and r['canon'].rstrip('/')!=r['u'].rstrip('/')][:10])
print('h1!=1',[(r['u'],r['h1']) for r in ok if r['h1']!=1][:15])
print('ld types',Counter(t for r in ok for t in r['ld']))
print('no ld',len([r for r in ok if not r['ld']]),[r['u'] for r in ok if not r['ld']][:8])
print('noalt imgs',sum(r['noalt'] for r in ok),[ (r['u'],r['noalt']) for r in ok if r['noalt']][:8])
print('noindex',[r['u'] for r in ok if r['robots'] and 'noindex' in r['robots']])
print('lang',Counter(r['lang'] for r in ok)); print('no md alt',len([r for r in ok if not r['md']]))
print('thin<300',[(r['u'],r['words']) for r in ok if r['words']<300][:10])
alll=set(l for r in ok for l in r['links']); print('internal links',len(alll))
open('links.txt','w').write('\n'.join(sorted(alll)))

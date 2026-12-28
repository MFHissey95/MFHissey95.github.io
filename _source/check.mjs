import {readFileSync as read,existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const urls=[...read('sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
const titles=new Set(),descriptions=new Set(),edges=new Map()
for(const url of urls){
 const file=new URL(url).pathname.slice(1)||'index.html'
 const html=read(file,'utf8')
 assert(!/perspectives|(?:conference|pilot|first-hire)\.html/i.test(html),file)
 assert.equal(html.match(/<h1>/g)?.length,1,file)
 assert(html.includes('rel="canonical" href="'+url+'"'),file)
 assert(!/case stud(y|ies)/i.test(html),file)
 const graph=JSON.parse(html.match(/application\/ld\+json">(.+?)<\/script>/)[1])['@graph']
 assert(graph.some(n=>n.url===url&&n['@id']===url+'#page'),file)
 const essay=graph.find(n=>n['@type']==='Article')
 assert.equal(html.split('class="scope-note"').length,2,file)
 if(essay){
  assert(!/captur\b|micromobility|proof of delivery|driver’s app|scooter/i.test(html),file)
  assert(essay.articleSection && essay.about.length && essay.author.name==='Michael Hissey',file)
  assert(essay.citation.length && essay.citation.every(c=>html.includes('href="'+c.url+'"')),file)
  assert(html.includes('<article class="buyer-essay">') && html.includes('By Michael Hissey'),file)
 }
 const title=html.match(/<title>(.+?)<\/title>/)[1]
 const desc=html.match(/name="description" content="([^"]+)"/)[1]
 assert(!titles.has(title)&&!descriptions.has(desc),file)
 titles.add(title);descriptions.add(desc)
 if(['index.html','experience.html'].includes(file)){
  assert.match(html,/Markopolo AI[^]*?href="experience.html#consulting-work"[^]*?<h3>Consulting Work<\/h3>[^]*?2025 — Present[^]*?<h3>Brightmine<\/h3>/)
 }
 const links=[]
 for(const [,path] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  if(/^(https:|mailto:|#)/.test(path))continue
  const [resource,anchor]=path.split('#')
  const target=resource.split('?')[0]
  assert(existsSync(target),file+' missing '+path)
  if(anchor)assert(read(target,'utf8').includes('id="'+anchor+'"'),file+' missing anchor '+path)
  if(target.endsWith('.html'))links.push(target)
 }
 edges.set(file,links)
}
const golf=read('hissey-golf.html','utf8')
assert(golf.includes('<dl class="golf-positioning">') && !golf.includes('class="position"'), 'Golf comparison must stay separate from the career grid')
const visited=new Set(['index.html'])
for(const page of visited) for(const target of edges.get(page))visited.add(target)
assert.equal(visited.size,urls.length)
console.log('Checked '+visited.size+' reachable pages.')

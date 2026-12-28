// Generate an offline review copy after running build.mjs.
import {readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
const output=resolve(process.argv[2] || 'Hissey-GTM-Preview.html')
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const read=path=>readFileSync(path,'utf8')
const formats={jpg:'jpeg',png:'png',webp:'webp'}
const keys=[...read('sitemap.xml').matchAll(/<loc>https:\/\/hisseygtm\.com\/([^<]*)<\/loc>/g)]
  .map(match=>match[1].replace('.html','')||'index')
const start=process.argv[3]||'index'
if(!keys.includes(start)) throw Error('Unknown preview page')
keys.splice(keys.indexOf(start),1)
keys.unshift(start)
const bodies=keys.reverse().map(key=>{
 const source=read(key+'.html')
 const body=source.split('<body>')[1].split('</body>')[0]
   .replace(/src="([a-z]+\.(png|jpg|webp))"/g,(_,file,ext)=>'src="data:image/'+formats[ext]+';base64,'+readFileSync(file).toString('base64')+'"')
   .replaceAll('href="experience.html#consulting-work"','href="#consulting-work"')
   .replace(/href="([\w-]+)\.html"/g,(_,slug)=>{
      if(!keys.includes(slug)) throw Error(slug)
      return 'href="#'+slug+'"'
   })
   .replace('href="#main"','href="#'+key+'" onclick="this.parentNode.querySelector(\'main\').focus();return false"')
   .replace('id="main"','').replaceAll('"menu"','"menu-'+key+'"')
 return '<div id="'+key+'" class="page">'+body+'</div>'
})

const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>Michael Hissey | Hissey GTM Preview</title>
<style>
${read('style.css')}
.page{display:none}
.page:has(:target),.page:target,#${start}{display:block}
.page:has(:target) ~ #${start},.page:target ~ #${start}{display:none}
</style></head><body>
${bodies.join('\n')}
<script>
const buttons=document.querySelectorAll('header button')
function setOpen(button,open){
 button.setAttribute('aria-expanded', String(open))
 button.textContent=open?'Close ×':'Menu +'
}
buttons.forEach(button=>button.onclick=()=>setOpen(button,button.getAttribute('aria-expanded')!=='true'))
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')buttons.forEach(b=>{if(b.getAttribute('aria-expanded')==='true'){setOpen(b,false);b.focus()}})
})
window.addEventListener('hashchange',()=>{
 buttons.forEach(b=>setOpen(b,false))
 const target=document.getElementById(location.hash.slice(1))
 if(target && !target.classList.contains('page'))target.scrollIntoView()
 else window.scrollTo(0,0)
})
document.documentElement.classList.add('js')
</script></body></html>`
writeFileSync(output,html)


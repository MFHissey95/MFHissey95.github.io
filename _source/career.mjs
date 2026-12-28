export function career(roles,keys,link){
  const rows=roles.map(([company,sector,title,period,outcome],i)=>link(keys[i],`
    <div class="company"><h3>${company}</h3><small>${sector}</small></div>
    <div class="remit"><h4>${title}</h4><p>${outcome}</p></div>
    <small class="period">${period}</small><span class="go" aria-hidden="true">↗</span>`,'position'))
  rows.splice(keys.indexOf('brightmine'),0,`<a class="position" href="experience.html#consulting-work">
    <div class="company"><h3>Hissey GTM</h3><small class="consulting-scope">Brand, Product Marketing, GTM Strategy, and Revenue Operations Consulting</small></div>
    <div class="remit"><h4>Independent GTM Consultant</h4><p>I’ve written product launch materials for TheGuarantors, led a website redesign for Strata Alliance and moderated executive roundtables for The Ortus Club.</p></div>
    <small class="period">2025 — Present</small><span class="go" aria-hidden="true">↓</span></a>`)
  return '<div class="career">'+rows.join('')+'</div>'
}
export function profile(roles,keys,link,i,group,mark=''){
  const [company,sector,title,period,outcome,lead,scope,...lines]=roles[i]
  const parts=lines.filter(Boolean).map(line=>line.startsWith('## ')?'<h2>'+line.slice(3)+'</h2>':'<p>'+line+'</p>').join('')
  return `<div class="wrap role">
  <div class="crumb">${link('experience','← Experience')}</div>
  <section class="mast"><div><small>${sector} &nbsp; / &nbsp; ${period}</small><h1>${company}</h1><p>${title}</p></div></section>
  <div class="rolebody"><div class="scope">${mark?'<div class="rolemark">'+mark+'</div>':''}<small>Areas of responsibility</small><ul>${scope.split(' • ').map(x=>'<li>'+x+'</li>').join('')}</ul></div>
  <div class="history"><p class="lead">${lead}</p><blockquote>${outcome}</blockquote>${parts}</div></div>
  <div class="other"><small>${group}</small>${roles.map(([name],j)=>j===i?'':link(keys[j],name+' ↗','text')).join('')}</div></div>`
}

export function schema(key, title, pages, url, parent, isArticle) {
  const root=url('index'), id=part=>({'@id':root+'#'+part})
  const person={...id('michael'),'@type':'Person',name:'Michael Hissey',url:url('about'),
    jobTitle:'Founding Head of Go-to-Market',worksFor:{'@type':'Organization',name:'Captur'},
    image:root+'mike.png',sameAs:['https://www.linkedin.com/in/michael-hissey/'],
    alumniOf:{'@type':'CollegeOrUniversity',name:'Harvard University'},
    knowsAbout:['Enterprise AI sales','B2B product marketing','US market entry','Revenue operations']}
  if(isArticle)delete person.worksFor
  const site={...id('site'),'@type':'WebSite',url:root,name:'Hissey GTM',publisher:id('michael')}
  const type={about:'ProfilePage',experience:'CollectionPage',expertise:'CollectionPage',perspectives:'CollectionPage',contact:'ContactPage'}[key]||'WebPage'
  const page={'@type':type,'@id':url(key)+'#page',url:url(key),name:title,description:pages[key].description,isPartOf:id('site'),inLanguage:'en-US'}
  const graph=[site,person,page]
  if(key==='about')page.mainEntity=id('michael')
  if(isArticle){
    page.mainEntity={'@id':url(key)+'#article'}
    graph.push({...page.mainEntity,'@type':'Article',headline:pages[key].title,author:id('michael'),url:url(key),description:page.description,mainEntityOfPage:{'@id':page['@id']}})
    const [section,...topics]={
      'first-hire':['Founding teams','First GTM hire','Founder-led sales'],
      pilot:['Enterprise AI','AI pilot evaluation','Incremental profit'],
      conference:['Business development','B2B conference follow-up','Event attribution'],
      'enterprise-ai-sales':['Enterprise AI sales','Paid AI pilots','Rollout planning'],
      'us-market-entry':['US market entry','Customer segmentation','E-commerce retention'],
      'product-marketing':['B2B product marketing','Business cases','Return on investment'],
      'revenue-operations':['Revenue operations','B2B sales pipeline management','Buyer actions','CRM stages','Lead scoring']
    }[key]
    const essay=graph.at(-1)
    essay.articleSection=section
    essay.inLanguage='en-US'
    essay.about=topics.map(name=>({'@type':'Thing',name}))
    essay.citation=[...pages[key].body.matchAll(/<a href="(https:\/\/[^"]+)">([^<]+)<\/a>/g)].map(([,url,name])=>({'@type':'CreativeWork',url,name}))
    essay.author={...id('michael'),'@type':'Person',name:person.name,url:person.url}
  }
  if(key!=='index'){
    const chain=['index',...(parent!==key?[parent]:[]),key]
    page.breadcrumb={'@type':'BreadcrumbList',itemListElement:chain.map((slug,i)=>({'@type':'ListItem',position:i+1,name:slug==='index'?'Home':pages[slug].title,item:url(slug)}))}
  }
  return JSON.stringify({'@context':'https://schema.org','@graph':graph})
}

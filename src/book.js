// 匯出用的 A4 分頁排版。每一頁都是固定大小的 .a4，內容放不下就接到下一頁。
const themes=[
 {dark:'#2c2461',mid:'#6049d8',mark:'#ec6530',paper:'#fbf9ff',pale:'#e8e4fb'},
 {dark:'#123f35',mid:'#17614e',mark:'#ec6530',paper:'#fdf8e8',pale:'#ebeed9'},
 {dark:'#1b2f5c',mid:'#2f5da8',mark:'#ec6530',paper:'#f8fafd',pale:'#dfe9f6'},
 {dark:'#5a2614',mid:'#b34e28',mark:'#17614e',paper:'#fef8f1',pale:'#f8e4d4'},
 {dark:'#4d2049',mid:'#854680',mark:'#e0643c',paper:'#fdf8fb',pale:'#f3e0ee'},
 {dark:'#222633',mid:'#4a5168',mark:'#d9632f',paper:'#fafafa',pale:'#e9ebf0'}]
const skillNames=['AI 工具應用','視覺設計','影音製作','網站設計','問題解決','團隊合作']
const rated=()=>state.end.skills.map((v,i)=>({name:skillNames[i],from:v[0],to:v[1]})).filter(v=>v.from&&v.to)
const hasEnd=()=>{let e=state.end;return ['title','growth','ai','next','quote'].some(k=>good(e[k]))||rated().length>0}

function skillChart(){
 let rows=rated(),top=Math.max(...rows.map(r=>r.to-r.from)),best=top>0?rows.filter(r=>r.to-r.from===top):[],note=state.end.best
 let bars=r=>[1,2,3,4,5].map(n=>'<i class="'+(n<=Math.min(r.from,r.to)?'was':n<=r.to?'up':n<=r.from?'less':'')+'"></i>').join('')
 return '<div class="skillbox"><b>我的期初與期末自評</b><div class="row"><small>每項 1 至 5 分，右列數字為期初與期末自評。</small><small class="legend"><i class="was"></i>期初<i class="up"></i>進步幅度</small></div><div class="skillbody"><div>'+rows.map(r=>'<div class="skill"><span>'+r.name+'</span><span class="bars">'+bars(r)+'</span><span>'+r.from+' → '+r.to+'</span></div>').join('')+'</div>'+
 (best.length||good(note)?'<div class="best">'+(best.length?'<small>進步最多的項目</small><strong>'+best.map(r=>r.name).join('、')+'</strong>':'')+(good(note)?'<p>'+esc(note)+'</p>':'')+'</div>':'')+'</div></div>'
}

function buildBook(book,included){
 const el=h=>{let t=document.createElement('template');t.innerHTML=h;return t.content.firstElementChild}
 const p=state.profile,e=state.end,who=[p.cls,p.name].filter(good).map(v=>v.trim()).join(' / ')
 const course='<span>115-1　/　多媒體與人工智慧科技</span>'
 let body,label
 book.innerHTML='';book.style.zoom=1;book.classList.add('measuring')
 const page=()=>{let a=el('<article class="a4"><div class="ph">'+course+'<span>'+label+'</span></div><div class="pb"></div><div class="pf"><span>'+esc(who)+'</span><span>'+(demo?'教學示例・人物與經驗皆為虛構':'')+'</span><b></b></div></article>');book.append(a);body=a.querySelector('.pb')}
 const start=t=>{label=t;page()}
 const room=()=>body.getBoundingClientRect().bottom-(body.lastElementChild?body.lastElementChild.getBoundingClientRect().bottom:body.getBoundingClientRect().top)
 const put=h=>{let n=el(h);body.append(n);if(room()>=0)return n;n.remove();return null}
 const force=h=>put(h)||(body.children.length&&(page(),put(h)))||body.appendChild(el(h))
 const part=(title,text)=>'<section class="part">'+(title?'<h3>'+title+'</h3>':'')+'<p>'+esc(text)+'</p></section>'
 // 長文字找出這一頁放得下的長度，剩下的接到下一頁
 function flow(title,text){
  text=text.trim()
  while(text){
   if(put(part(title,text)))return
   if(body.children.length&&room()<130){page();continue}
   let chars=[...text],lo=0,hi=chars.length
   while(lo<hi){let mid=(lo+hi+1)>>1,n=put(part(title,chars.slice(0,mid).join('')));if(n){n.remove();lo=mid}else hi=mid-1}
   if(!lo){if(body.children.length){page();continue}body.append(el(part(title,text)));return}
   let cut=lo;for(let k=lo;k>lo-60&&k>0;k--)if(/[。！？；，\n]/.test(chars[k-1])){cut=k;break}
   put(part(title,chars.slice(0,cut).join('')));text=chars.slice(cut).join('').trim();title='';if(text)page()
  }
 }
 // 兩段短文字並排，長的各自成段
 function parts(list){
  list=list.filter(v=>good(v[1]))
  while(list.length){
   let [a,b]=list
   if(b&&a[1].length<=170&&b[1].length<=170&&put('<div class="duo">'+part(...a)+part(...b)+'</div>'))list=list.slice(2)
   else{flow(...a);list=list.slice(1)}
  }
 }
 const box=(title,text)=>force('<div class="keybox"><b>'+title+'</b><p>'+esc(text.trim())+'</p></div>')
 const heading=(title,lead)=>force('<div class="head"><h2>'+esc(title)+'</h2>'+(good(lead)?'<p class="lead">'+esc(lead.trim())+'</p>':'')+'</div>')

 // 封面
 const title=p.title.trim()||'我的學習歷程',longIntro=p.intro.trim().length>220,size=[...title].length
 const cover=el('<article class="a4 cover4"><div class="ph">'+course+'<span>課程學習成果'+(demo?'　/　模擬範例':'')+'</span></div><div class="ctitle"><h1 style="font-size:'+(size<=9?52:size<=14?42:size<=30?32:22)+'px">'+esc(title)+'</h1>'+(good(p.sub)?'<p>'+esc(p.sub.trim())+'</p>':'')+'</div><div class="chero'+(p.cover?' photo':'')+'">'+(p.cover?'<img alt="封面圖片" src="'+p.cover+'">':heroArt())+'</div><div class="cinfo">'+(good(p.intro)&&!longIntro?'<b>我的學習起點</b><p>'+esc(p.intro.trim())+'</p>':'')+'<div class="cwho"><span>'+esc(who)+'</span>'+(included.length?'<b>'+String(included.length).padStart(2,'0')+' 單元　/　01 學期</b>':'')+'</div>'+(demo?'<small>教學示例・人物與經驗皆為虛構，未使用學生資料。</small>':'')+'</div></article>')
 book.append(cover)
 if(longIntro){start('學習起點');heading('我的學習起點','');flow('',p.intro)}

 // 單元頁
 for(const i of included){
  const u=state.units[i],m=u.mode,pics=files(u)?u.pics:[],url=files(u)?validURL(u.url):''
  start('0'+(i+1)+'　/　'+topics[i])
  heading(u.title.trim()||topics[i],u.lead)
  force('<p class="meta">'+['個人創作','小組合作','小組合作','未完成的探索','課堂練習'][m]+(grp(u)&&u.role.length?'　/　'+u.role.map(r=>roles[r]).join('、'):'')+'</p>')
  if(pics.length)force('<div class="shots n'+pics.length+'">'+pics.map((v,j)=>'<figure><div><img alt="作品或過程圖片 '+(j+1)+'" src="'+v+'"></div>'+(good(u.caps[j])?'<figcaption><b>0'+(j+1)+'</b>　'+esc(u.caps[j].trim())+'</figcaption>':'')+'</figure>').join('')+'</div>')
  else force('<div class="unitband" style="background:'+palette[i]+'">'+unitArt(i)+'</div>')
  const short=u.reflection.trim().length<=260
  parts([[grp(u)?'我的分工與貢獻':m===4?'練習內容':'創作目標',u.task],['我的實作過程',u.process],[m===3?'卡關的原因':'困難與調整',u.issue],['AI 與我的分工',u.ai],['接下來的計畫',m===3?u.plan:''],['我的學習反思',short?'':u.reflection]])
  if(url)force('<section class="part"><h3>作品連結</h3><a href="'+esc(url)+'" rel="noreferrer noopener" target="_blank">'+esc(url)+'</a></section>')
  if(short&&good(u.reflection))box('我的學習反思',u.reflection)
 }

 // 期末頁
 if(hasEnd()){
  start('學期總反思'+(rated().length?'　/　能力自評':''))
  heading(e.title.trim()||'學期反思','')
  if(rated().length)force(skillChart())
  parts([['我最大的改變',e.growth],['我與 AI 的分工',e.ai],['下一步與未來方向',e.next]])
  if(good(e.quote))force('<div class="keybox quote"><p>'+esc(e.quote.trim())+'</p></div>')
 }
 const all=[...book.querySelectorAll('.a4')]
 all.forEach((a,i)=>{let n=a.querySelector('.pf b');if(n)n.textContent=String(i+1).padStart(2,'0')+' / '+String(all.length).padStart(2,'0')})
 book.classList.remove('measuring');fitBook()
}
function fitBook(){let b=$('#book');if(b)b.style.zoom=Math.min(1,b.parentElement.clientWidth/794)}
addEventListener('resize',fitBook)

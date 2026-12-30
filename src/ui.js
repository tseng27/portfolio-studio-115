const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog'),icons=k=>'<svg class="i" aria-hidden="true"><use href="#i'+k+'"/></svg>',esc=v=>String(v??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]))
const topics=['AI × AR 擴增實境','農產行銷短影音','AI 品牌網站設計','360° 全景攝影與 VR','AI 品牌升級實戰','校園 30 秒短片']
const prompts=['掃描圖像後，你想讓觀眾看到什麼變化？','你在前幾秒如何吸引觀眾注意農產品？','網站初版哪裡不好用？你怎麼測試修正版？','轉動全景畫面時，你發現了什麼？','虛擬農場或周邊商品為品牌增加了什麼？','哪一個鏡頭最難拍？你調整了什麼？']
const modes=['個人完成作品','小組完成，有成果檔案','小組完成，檔案在組員手上','有參與，作品尚未完成','有練習，沒留下紀錄','未參與此單元']
const tips=['上傳作品或補充網址，再寫下自己的設計選擇。','請分開說明小組成果和你做的部分。只放可以使用的素材。','不用向組員索取檔案。寫下你在組內做的事與具體經驗，就能收錄這一頁。','不需要完成品。記下嘗試過的方法、卡住的地方，以及下一步。','從記得的一次練習開始寫。沒有照片也可以完成，不確定的細節請留空。','這個單元會從進度和輸出中略過。原本填寫的內容會保留，隨時可改選。']
const roles=['主題發想','資料蒐集','AI 提示詞','圖像設計','網站製作','攝影運鏡','影片剪輯','音樂收音','測試修改','分工協調','成果發表','其他']
const roleQ=['哪個點子最後被採用？為什麼？','你找到哪一項對小組有用的資料？','哪段提示詞是你修改的？','你為何選這個構圖或色彩？','你負責哪個頁面或互動？','你拍了哪些鏡頭？怎樣讓畫面更穩？','你刪掉了哪一段？為什麼？','怎麼安排音量和聲音出現的時間？','你在哪裡發現問題？怎麼確認修好了？','你怎麼讓組員的工作接得起來？','你怎麼讓觀眾理解作品？','你實際負責哪些工作？']
const statuses=['未開始','進行中','已完成','已略過'],swatches=[1,0,2,3,4,5],colors=['#6049d8','#116957','#224a88','#b34e28','#854680','#222633']
const blank=()=>({version:1,profile:{title:'',sub:'',name:'',cls:'',intro:'',cover:''},end:{title:'',skills:topics.map(()=>[0,0]),best:'',growth:'',ai:'',next:'',quote:''},units:topics.map(()=>({mode:-1,title:'',lead:'',role:[],task:'',process:'',issue:'',ai:'',reflection:'',plan:'',url:'',pics:[],caps:[],show:true})),order:topics.map((_,i)=>i),color:1})
// 舊草稿與舊備份沒有後來新增的欄位，先補上空白值
function upgrade(x){let b=blank(),fill=(d,s)=>{for(let k in d)if(s[k]===undefined)s[k]=d[k]};if(x&&x.profile&&x.end&&Array.isArray(x.units)){fill(b.profile,x.profile);fill(b.end,x.end);x.units.forEach(u=>u&&fill(blank().units[0],u))}return x}
function example(){
 let x=blank();x.profile={title:'一顆鳳梨的旅行',sub:'從一張會動的圖，到一座可以逛的農場',cover:'',name:'林予晴（虛構學生）',cls:'208 班',intro:'我想試試看，如果把鳳梨吉祥物阿旺放進影片、網站和全景農場，能不能讓人跟著牠走，自己發現鳳梨長在哪裡？'}
 const data=[
 [0,'一掃描，阿旺就醒了',[],'我想讓海報上的鳳梨從葉子裡突然跳出來。','我先設計海報，再用 EYEJACK 把動態畫面疊上去，讓音效在阿旺跳出來時才響。','原本背景的山也在晃。我把動畫第一格換成原圖，並要求固定鏡頭。','我發現前面的安靜，會讓跳出來的那一刻更有趣。'],
 [1,'前兩秒，先讓人想咬一口',[0,6],'組員準備圖片和音效，我把素材剪成 15 秒的農產廣告。','我把旋轉標誌移到最後，前兩秒換成鳳梨切片特寫，再接果園和吉祥物。','同學看第一版時以為是動畫社招生。改版後，只播兩秒就能認出鳳梨。','我捨不得刪掉片頭，但觀眾能不能在兩秒內看懂，對這支短片更重要。'],
 [0,'手機上，阿旺的頭被切掉了',[],'我用 Codex 把品牌素材整理成可以在手機上看的網站。','我把手機直式畫面的問題寫清楚，指定要完整看到葉冠和腳，再把按鈕移到圖片下。','主圖會被裁切，我改成完整顯示。淺黃色按鈕配白字看不清楚，改用深綠底。我也把「了解更多」換成「走進鳳梨田」。','我學會說清楚哪台裝置、哪個畫面、要保留什麼。'],
 [4,'照片的最左邊會接到最右邊',[],'我試著在全景檢視器裡轉一圈。','我對照畫面左右兩邊，發現房子的屋頂沒有接起來。','我把農舍移到左前方，接縫只留遠山。','下次我想試試用碎石取代腳下容易變形的葉子。'],
 [3,'讓阿旺當一次果園導遊',[4,8],'我負責把全景圖和商品展示頁串起來。','我試著讓訪客移動滑鼠觸發提示，再點選阿旺看商品。','拿手機的同學看不到滑鼠提示，我還沒有測完全部商品的返回路徑。','桌機能操作，不代表手機也一樣。'],
 [2,'下課後，球場還有聲音',[5,7],'我們三人拍了 36 秒的《最後一球》。我負責分鏡、運鏡與收音，另外兩位同學負責控球和剪輯。','我從走廊慢慢靠近球場，接著把鏡頭降到膝蓋旁跟拍籃球。球碰框的時候，我留下現場聲。','第一次一按錄影就走，畫面會晃。我先站穩錄兩秒才起步，停下來也多錄兩秒，組員就能從穩定的地方剪進去。','我原本只在意球有沒有拍到，這次才發現鏡頭前後多留的兩秒，會讓下一位剪接的同學輕鬆很多。']]
 data.forEach(([mode,title,role,task,process,issue,reflection],i)=>Object.assign(x.units[i],{mode,title,role,task,process,issue,reflection}))
 x.units[4].plan='把提示改成常駐的數字圓點，再請組員用手機從商品頁回到果園。'
 x.units[2].ai='Codex 寫程式，我決定主視覺和按鈕文字，再用手機試用。'
 ;['我想讓觀眾先看到一張安靜的海報，再被一顆探出頭的鳳梨嚇一跳。','我想拍一支讓同學看完會記得口感的直式短片。','電腦上看起來很順，拿手機一開，才看到問題。','我想知道，轉完一圈，畫面還能接回來嗎？','我把網站和全景圖接起來，讓訪客找鳳梨、看商品，再回到田裡。','《最後一球》，36 秒橫式短片，三人一組。'].forEach((v,i)=>x.units[i].lead=v)
 x.end={title:'我學會把「怪怪的」說清楚',skills:[[3,5],[3,4],[2,3],[1,4],[2,4],[3,3]],best:'以前我只會換圖片。現在我能重現手機版的問題，寫出修改要求，再試一次。',quote:'我想把下次的第一個問題，從「好看嗎？」換成「你會點哪裡？」',growth:'以前我只會說「怪怪的」，現在我能描述遇到問題的畫面、提出修改要求，再自己測一次。',ai:'AI 建議讓商品都跳動，我試過後發現看不清價格，最後只有被選到的商品會放大。',next:'我想找三位沒看過網站的同學，觀察他們會先點哪裡，再決定怎麼改導覽。'};return x}
let page='home',idx=0,filter=-1,demo=false,mine=blank(),sample=example(),state=mine,db,serial=0,failure=false,timer,busy=0
const active=()=>state.units[idx],grp=u=>[1,2,3].includes(u.mode),files=u=>[0,1,3].includes(u.mode),good=v=>typeof v==='string'&&!!v.trim(),validURL=s=>{try{const u=new URL(s);return ['http:','https:'].includes(u.protocol)&&!u.username&&!u.password?u.href:''}catch{return ''}}
const missing=u=>u.mode<0?['參與情況']:u.mode===5?[]:[!good(u.task)&&'個人任務',!good(u.process)&&'實作過程',!good(u.reflection)&&'學習反思',u.mode===3&&!good(u.issue)&&'未完成原因',u.mode===3&&!good(u.plan)&&'下一步'].filter(Boolean)
const status=u=>u.mode===5?3:u.mode<0?0:missing(u).length?1:2
const has=u=>u.mode>=0&&u.mode<5&&([u.title,u.lead,u.task,u.process,u.reflection,u.issue,u.ai,u.mode===3?u.plan:''].some(good)||(grp(u)&&u.role.length)||(files(u)&&(u.pics.length||validURL(u.url))))
const I=icons,btn=(a,t,k='',cls='secondary',extra='')=>'<button type="button" data-act="'+a+'" class="'+cls+'" '+extra+'>'+(k?I(k):'')+t+'</button>',badge=u=>'<span class="state s'+status(u)+'">'+statuses[status(u)]+'</span>'
function toast(t){clearTimeout(timer);$('.toast').textContent=t;timer=setTimeout(()=>$('.toast').textContent='',3600)}
function footer(){ $('.foot').innerHTML='<div class="flex">'+I(failure?'CircleAlert':'HardDrive')+'<span>'+(failure?'本機儲存失敗，請立即下載備份':demo?'範例僅供試填，離開範例後重設':'草稿只保存在此瀏覽器，換裝置前請先備份')+'</span></div>'+btn('backup','下載備份','Download','link')}
function persist(){if(demo)return;let id=++serial;try{let t=db.transaction('p','readwrite');t.objectStore('p').put(mine,'draft');t.oncomplete=()=>{if(id===serial&&failure){failure=false;footer()}};t.onabort=()=>lost(id)}catch{lost(id)}}
function lost(id){if(id!==serial)return;if(!failure)toast('無法儲存在此瀏覽器，請下載備份。');failure=true;footer()}
function head(){
 $('header').innerHTML='<div class="bar"><button class="logo" data-act="home">'+draw('42 42',box(1,1,40,40,purple,12)+path('M9 17L21 10L33 17L21 24Z',white)+path('M9 22L21 29L33 22 M9 27L21 34L33 27','none','stroke="#fff" stroke-width="2"')).replace('stroke="#303055"','stroke="none"')+'歷程製作所</button><nav>'+[['home','學習總覽','LayoutGrid'],['profile','基本資料','UserRound'],['end','學期反思','NotebookPen']].map(([a,t,k])=>btn(a,t,k,page===a||(page==='unit'&&a==='home')?'on':'')).join('')+'</nav><div class="actions">'+btn('manage','資料管理'+I('ChevronDown'),'FolderOpen','ghost','aria-label="資料管理"')+btn('preview','預覽與匯出','Eye','primary')+'</div></div>';footer()
}
function home(){
 let total=state.units.filter(u=>u.mode!==5).length,done=state.units.filter(u=>status(u)===2).length
 return '<div class="hero"><div class="eyebrow flex"><span>115-1</span>多媒體與人工智慧科技</div><h1>'+(demo?'林予晴的學習歷程':'我的學習歷程')+'</h1><div class="flex progtext"><div class="progress"><div style="width:'+(total?100*done/total:0)+'%"></div></div><span>已完成 <b>'+done+' / '+total+'</b> 個單元</span></div>'+btn(demo?'exit':'demo',demo?'回到我的草稿':'查看填寫範例',demo?'ArrowLeft':'BookOpen','white')+'<a class="pdflink" href="example-portfolio.pdf" target="_blank" rel="noopener">'+I('FileText')+'成品範例 PDF</a>'+heroArt()+'</div><div class="section row"><div class="flex"><h2>課程單元</h2><span class="count">6 個單元</span></div><div class="filters">'+[-1,1,2,0,...(total<6?[3]:[])].map(v=>btn('filter:'+v,v===-1?'全部':statuses[v],'',filter===v?'on':'','aria-pressed="'+(filter===v)+'"')).join('')+'</div></div><div class="grid">'+state.units.map((u,i)=>filter===-1||filter===status(u)?'<button class="card" data-act="unit:'+i+'"><div class="cover" style="background:'+palette[i]+'">'+unitArt(i)+'<span class="unitno">UNIT 0'+(i+1)+'</span></div><div class="row caption"><div><h3>'+topics[i]+'</h3>'+badge(u)+'</div><span class="go">'+I('ArrowRight')+'</span></div></button>':'').join('')+'</div>'+(filter!==-1&&!state.units.some(u=>status(u)===filter)?'<div class="empty">目前沒有「'+statuses[filter]+'」的單元。<br>'+btn('filter:-1','顯示全部單元','LayoutGrid','link')+'</div>':'')
}
const back=()=>btn('home','學習總覽','ArrowLeft','link')
function field(k,title,hint='',type='area',opt=true){
 let v=(page==='unit'?active():state[page])[k],attrs='data-k="'+k+'" placeholder="'+esc(hint)+'"'
 return '<label class="field"><span>'+title+(opt?' <small>（選填）</small>':'')+'</span>'+(type==='area'?'<textarea rows="3" maxlength="1800" '+attrs+'>'+esc(v)+'</textarea>':'<input type="'+type+'" maxlength="'+(type==='url'?1500:100)+'" '+attrs+' value="'+esc(v)+'">')+'</label>'
}
function basic(){let p=page==='profile';return '<div class="narrow">'+back()+'<div class="pagetop"><h1>'+(p?'基本資料':'學期反思')+'</h1></div><div class="panel stack">'+(p?'<div class="tip">只填希望出現在封面的資料。可以用暱稱，不需要學號或聯絡方式。</div>'+field('title','作品集名稱','我的學習歷程','text')+field('sub','副標題','用一句話介紹這學期的作品','text')+'<div class="pair">'+field('name','姓名或暱稱','如何稱呼你？','text')+field('cls','班級','例如 208 班','text')+'</div>'+field('intro','選課動機與學習目標','學期初的你，最想試試看什麼？')+'<h3>封面圖片 <small>選填，沒有放圖會使用預設插圖</small></h3><div class="thumbs">'+(state.profile.cover?'<figure><img alt="封面圖片" src="'+state.profile.cover+'">'+btn('uncover','','X','','aria-label="移除封面圖片"')+'</figure>':'')+btn('pickcover',state.profile.cover?'更換圖片':'選擇圖片','ImagePlus')+'</div><input hidden id="coverpic" type="file" accept="image/png,image/webp,image/jpeg">':'<div class="tip">挑一個真的發生過的片段，說明自己的改變。沒有填寫的段落會自動略過。</div>'+field('title','反思標題','例如：我學會把問題說清楚','text')+skillForm()+field('growth','我最大的改變','比較第一次和最後一次嘗試，你現在能做什麼了？')+field('ai','我與 AI 的分工','你曾經捨棄 AI 的哪個建議？最後採用了什麼做法？')+field('next','下一步與未來方向','你想做什麼新的測試，或進一步探索哪個領域？')+field('quote','一句結語','用一句話，留給下一次的自己','text'))+'<div class="row">'+btn('home','返回總覽','ArrowLeft')+btn(p?'unit:0':'preview',p?'開始第一單元':'預覽與匯出',p?'ArrowRight':'Eye','primary')+'</div></div></div>'}
function skillForm(){
 let pick=(i,j,name)=>'<select data-skill="'+i+':'+j+'" aria-label="'+name+(j?'期末':'期初')+'分數">'+[0,1,2,3,4,5].map(n=>'<option value="'+n+'"'+(state.end.skills[i][j]===n?' selected':'')+'>'+(n||'—')+'</option>').join('')+'</select>'
 return '<div><h3>能力自評 <small>選填，1 分最低、5 分最高</small></h3><div class="skillform"><small>能力</small><small>期初</small><small>期末</small>'+skillNames.map((n,i)=>'<span>'+n+'</span>'+pick(i,0,n)+pick(i,1,n)).join('')+'</div><small>兩格都選了分數的項目，才會出現在成品的圖表裡。</small></div>'+field('best','進步最多的地方','你現在能做到哪件以前做不到的事？','text')
}
function unit(){
 const u=active(),m=u.mode
 return back()+'<div class="pagetop row"><h1><span style="color:var(--vio)">0'+(idx+1)+'　</span>'+topics[idx]+'</h1><div id="current">'+badge(u)+'</div></div><div class="workspace"><div class="panel stack"><h2>這次你怎麼參與？</h2><div class="choice">'+modes.map((t,j)=>btn('mode:'+j,t,'',j===m?'on':'','aria-pressed="'+(m===j)+'"')).join('')+'</div><div class="tip">'+(m<0?'先選一種情況，問題會自動調整。沒有作品檔案也可以寫。':tips[m])+'</div>'+
 (m>=0&&m!==5?field('title','紀錄標題','留空時使用課程單元名稱','text')+field('lead','一句話介紹','放在標題下方，例如：我想讓觀眾先看到什麼？','text')+
 (grp(u)?'<div class="stack"><h3>我的角色 <small>可複選，也可直接在下方說明</small></h3><div class="chips">'+roles.map((r,j)=>btn('role:'+j,r,u.role.includes(j)?'Check':'','chip '+(u.role.includes(j)?'on':''),'aria-pressed="'+u.role.includes(j)+'"')).join('')+'</div><small id="questions">'+questions(u)+'</small></div>':'')+
 field('task',grp(u)?'我在小組中負責什麼？':m===4?'我練習了什麼？':'我的創作目標',grp(u)?'小組共同做了什麼？其中哪一部分由你負責？':prompts[idx],'area',false)+
 field('process',m===4?'我記得的一次操作':'我的實作過程',prompts[idx],'area',false)+
 field('issue',m===3?'卡在哪裡？為什麼還沒完成？':'困難與調整','原本遇到什麼問題？你試過什麼方法？','area',m!==3)+
 (m===3?field('plan','下一步怎麼做？','如果多一節課，你想先處理哪件事？','area',false):'')+field('ai','AI 協作紀錄','工具幫了什麼忙？哪些修改由你決定？')+
 (files(u)?'<div class="line"></div><h3>'+(m===3?'過程草稿':'作品與過程圖片')+' <small>選填</small></h3><button class="drop" id="drop" data-act="pick">'+I('ImagePlus')+' 選擇或拖放圖片<small>JPG、PNG、WebP，每張 12 MB 內，最多 4 張</small></button><input hidden id="pics" type="file" multiple accept="image/png,image/webp,image/jpeg"><div class="thumbs">'+thumbs(u)+'</div>'+field('url','作品、影片或共用檔案連結','https://…','url')+'<small id="urlhint"></small>':'')+
 field('reflection','我的學習反思','從具體經驗說明你學到什麼，下一次會有什麼不同？','area',false):'')+
 '<div class="row">'+btn(idx?'unit:'+(idx-1):'profile',idx?'上一單元':'基本資料','ArrowLeft','ghost')+btn(idx===5?'end':'unit:'+(idx+1),idx===5?'學期反思':'下一單元','ArrowRight','primary')+'</div></div><div class="panel side"><div class="row"><h2>即時預覽</h2>'+btn('preview','完整預覽','Eye','link')+'</div><div id="live"></div></div></div>'
}
function questions(u){return u.role.map(r=>roleQ[r]).join('　')||'選擇角色後，這裡會出現適合你的引導問題。'}
function thumbs(u){return u.pics.map((v,j)=>'<figure><img alt="圖片 '+(j+1)+'" src="'+v+'"><input data-cap="'+j+'" maxlength="60" placeholder="圖說（選填）" aria-label="圖片 '+(j+1)+' 的圖說" value="'+esc(u.caps[j]||'')+'">'+btn('remove:'+j,'','X','','aria-label="移除圖片 '+(j+1)+'"')+'</figure>').join('')}
function block(t,s){return good(s)?'<h3>'+t+'</h3><p>'+esc(s)+'</p>':''}
function sheet(u,i){
 let m=u.mode,url=validURL(u.url)
 return '<article class="sheet"><div class="kicker">UNIT 0'+(i+1)+'　 /　'+topics[i]+'</div><h2>'+esc(u.title.trim()||topics[i])+'</h2>'+(good(u.lead)?'<p>'+esc(u.lead)+'</p>':'')+'<div class="sub">'+['個人創作','小組合作','小組合作','未完成的探索','課堂練習'][m]+(grp(u)&&u.role.length?'　｜　'+u.role.map(r=>roles[r]).join('、'):'')+'</div>'+
 (files(u)&&u.pics.length?'<div class="picset">'+u.pics.map(v=>'<img alt="作品或過程圖片" src="'+v+'">').join('')+'</div>':'')+block(grp(u)?'我的分工與貢獻':m===4?'練習內容':'創作目標',u.task)+block('我的實作過程',u.process)+block(m===3?'卡關的原因':'困難與調整',u.issue)+block('AI 與我的分工',u.ai)+block('我的學習反思',u.reflection)+(m===3?block('接下來的計畫',u.plan):'')+(files(u)&&url?'<h3>作品連結</h3><a href="'+esc(url)+'" rel="noreferrer noopener" target="_blank">'+esc(url)+'</a>':'')+'</article>'
}
function live(){
 if(page!=='unit')return
 let u=active(),mi=missing(u);$('#current').innerHTML=badge(u)
 $('#live').innerHTML=(has(u)?sheet(u,idx):'<div class="empty">'+I('NotebookPen')+'<p>'+(u.mode===5?'本單元不列入作品集':'開始填寫後，在這裡查看排版')+'</p></div>')+'<div class="line" style="margin:18px 0"></div><small>'+(u.mode===5?'改選其他參與情況即可恢復。':mi.length?'完成此單元還需填寫：'+mi.join('、'):'已完成必要紀錄，沒有圖片也可以匯出。')+'</small>'
 if($('#urlhint'))$('#urlhint').textContent=good(u.url)&&!validURL(u.url)?'網址格式有誤，不會放入作品集。請使用 https:// 或 http:// 開頭的網址。':'連結會出現在成品中，請確認檢視權限。'
}
function preview(){
 let all=state.order.filter(i=>has(state.units[i])),included=all.filter(i=>state.units[i].show),f=state.units.map(status),remain=included.filter(i=>f[i]===1).map(i=>'0'+(i+1)),T=themes[state.color]
 let list=all.map((i,j)=>'<div class="row sortline"><label><input type="checkbox" data-show="'+i+'" '+(state.units[i].show?'checked':'')+'>0'+(i+1)+'　'+topics[i]+'</label><div class="flex">'+btn('up:'+i,'','ArrowUp','','aria-label="上移" '+(!j?'disabled':''))+btn('down:'+i,'','ArrowDown','','aria-label="下移" '+(j===all.length-1?'disabled':''))+'</div></div>').join('')
 return '<div class="narrow">'+back()+'<div class="pagetop row"><h1>預覽與匯出</h1>'+btn('print','列印 / 存成 PDF','Printer','primary')+'</div><div class="panel stack"><div class="row"><h3>收錄 '+included.length+' 個單元</h3><div class="flex">'+swatches.map(j=>btn('color:'+j,'','','swatch '+(j===state.color?'on':''),'aria-label="'+['紫色','綠色','藍色','橘色','莓果色','墨黑色'][j]+'" style="background:'+colors[j]+'"')).join('')+'</div></div><div>'+(list||'<p class="sub">目前沒有單元內容。先填寫個人紀錄，或回總覽查看範例。</p>')+'</div><div class="tip"><b>匯出前檢查</b><br>'+(remain.length?'單元 '+remain.join('、')+' 還在編輯中，已填的部分會照常收錄。<br>':'')+(!hasEnd()?'尚未填寫學期反思，會略過這頁。<br>':'')+(included.some(i=>files(state.units[i])&&good(state.units[i].url)&&!validURL(state.units[i].url))?'有格式錯誤的網址已略過。<br>':'')+'請檢查分工和照片是否適合分享。列印時選擇「另存為 PDF」，紙張設為 A4，邊界選「預設」或「無」，並勾選「背景圖形」。</div></div></div><div class="pages narrow"><div id="book" style="--dark:'+T.dark+';--mid:'+T.mid+';--mark:'+T.mark+';--paper:'+T.paper+';--pale:'+T.pale+'"></div></div>'
}
function render(scroll=true){
 head();main.innerHTML=(demo&&page!=='home'?'<div class="banner row"><span>正在試填虛構範例，離開後不保存變更。</span>'+btn('exit','回到我的草稿','','')+'</div>':'')+({home,profile:basic,end:basic,unit,preview}[page])();live()
 if(page==='preview')buildBook($('#book'),state.order.filter(i=>has(state.units[i])&&state.units[i].show))
 if(page==='profile')$('#coverpic').onchange=e=>coverPic(e.target.files[0])
 if(page==='unit'&&$('#drop')){$('#drop').ondragover=e=>e.preventDefault();$('#drop').ondrop=e=>{e.preventDefault();images(e.dataTransfer.files)};$('#pics').onchange=e=>images(e.target.files)}
 if(scroll)window.scrollTo(0,0)
}
function go(where,j=0){page=where;if(where==='unit')idx=j;if(where==='home')filter=-1;render()}
function pop(title,body){modal.innerHTML='<div class="row"><h2>'+title+'</h2>'+btn('close','','X','','aria-label="關閉"')+'</div><div class="stack">'+body+'</div>';modal.showModal()}
function manage(){pop('資料管理','<p>'+(demo?'目前在範例模式，請先回到自己的草稿再匯入資料。':'圖文只會保存在這個瀏覽器。清除瀏覽資料、使用無痕模式或更換裝置時，草稿可能遺失。請先下載備份，並妥善保管。')+'</p>'+btn('backup','下載'+(demo?'範例':'草稿')+'備份（JSON）','Download','primary')+(demo?btn('exit','回到我的草稿','ArrowLeft'):btn('restore','匯入備份','Upload')+btn('demo','試填虛構範例','BookOpen')+btn('clear','清除這台裝置的草稿','Trash2','ghost'))+'<small>使用公用電腦時，請在離開前備份並清除本機草稿。本站不會替你繳交作業。</small>')}
function backup(){let a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.href=url;a.download='學習歷程-'+(demo?'虛構範例-':'')+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)}
let pending
function parseBackup(x){
 upgrade(x);const b=blank(),jpg=p=>typeof p==='string'&&p.length<6000000&&/^data:image\/jpeg;base64,[a-zA-Z0-9+/]+=*$/i.test(p);function ensure(s){if(!s)throw Error('格式錯誤')}
 function copy(d,s){for(let k in d)if(typeof d[k]==='string'&&k!=='cover'){ensure(typeof s[k]==='string'&&s[k].length<=2000);d[k]=s[k]}}
 ensure(x.version===1&&Array.isArray(x.units)&&x.units.length===6&&Array.isArray(x.order)&&[0,1,2,3,4,5].every(v=>x.order.includes(v))&&x.order.length===6&&Number.isInteger(x.color)&&colors[x.color])
 b.order=x.order;b.color=x.color;copy(b.profile,x.profile);copy(b.end,x.end)
 ensure(x.profile.cover===''||jpg(x.profile.cover));b.profile.cover=x.profile.cover
 ensure(Array.isArray(x.end.skills)&&x.end.skills.length===6&&x.end.skills.every(v=>Array.isArray(v)&&v.length===2&&v.every(n=>Number.isInteger(n)&&n>=0&&n<=5)));b.end.skills=x.end.skills
 b.units.forEach((u,i)=>{let v=x.units[i];copy(u,v);ensure(Number.isInteger(v.mode)&&v.mode>=-1&&v.mode<=5&&typeof v.show==='boolean'&&Array.isArray(v.role)&&v.role.length<=roles.length&&v.role.every(r=>Number.isInteger(r)&&roles[r])&&Array.isArray(v.pics)&&v.pics.length<=4&&v.pics.every(jpg)&&Array.isArray(v.caps)&&v.caps.length<=4&&v.caps.every(c=>c==null||(typeof c==='string'&&c.length<=100)));Object.assign(u,{mode:v.mode,show:v.show,pics:v.pics,caps:Array.from(v.caps,c=>c||''),role:v.role})})
 return b
}
$('#restore').onchange=async e=>{let file=e.target.files[0];e.target.value='';if(!file||demo)return;try{if(file.size>150000000)throw Error();pending=parseBackup(JSON.parse(await file.text()));pop('匯入備份','<p>即將用「'+esc(pending.profile.title||'我的學習歷程')+'」取代目前的草稿。需要保留舊稿時請先下載。</p>'+btn('backup','先下載目前草稿','Download')+btn('replace','確認匯入','Upload','primary'))}catch{toast('無法匯入。請選擇本站下載的 JSON 備份檔。')}}
async function jpeg(f){
  let img=await createImageBitmap(f),canvas=document.createElement('canvas'),scale=Math.min(1,1600/Math.max(img.width,img.height))
  canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale))
  let ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);img.close()
  return canvas.toDataURL('image/jpeg',.83)
}
async function coverPic(f){
 if(!f)return
 if(busy)return toast('圖片處理中，請稍候。')
 let owner=state;busy=1
 try{if(f.size>12*1024**2)throw Error();owner.profile.cover=await jpeg(f)}catch{toast('無法使用這張圖片。請選 12 MB 內的 JPG、PNG 或 WebP。')}finally{busy=0}
 if(owner===state){persist();if(page==='profile')render(false)}
}
async function images(filesList){
 if(busy)return toast('圖片處理中，請稍候。')
 let u=active(),owner=state,filesNow=[...filesList],added=0;busy=1
 try{for(let f of filesNow){
  if(u.pics.length>=4)break
  if(f.size>12*1024**2||!['image/jpeg','image/png','image/webp'].includes(f.type))continue
  try{
   u.pics.push(await jpeg(f));added++
  }catch{}
 }}finally{busy=0;if(owner===state){persist();if(page==='unit'&&u===active()&&$('.thumbs')){$('.thumbs').innerHTML=thumbs(u);$('#pics').value='';live()}toast('已加入 '+added+' 張圖片'+(added<filesNow.length?'，部分檔案格式、大小或數量不符。':''))}}
}
document.addEventListener('input',e=>{let c=e.target.dataset.cap;if(c!=null){let u=active();for(let i=0;i<=c;i++)u.caps[i]??='';u.caps[c]=e.target.value;persist();return}let k=e.target.dataset.k;if(!k)return;let obj=page==='unit'?active():state[page];obj[k]=e.target.value;persist();live()})
document.addEventListener('change',e=>{let s=e.target.dataset.skill;if(s){let [i,j]=s.split(':');state.end.skills[i][j]=Number(e.target.value);persist();return}let j=e.target.dataset.show;if(j!=null){state.units[j].show=e.target.checked;persist();render(false)}})
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-act]');if(!b)return
 let [a,n]=b.dataset.act.split(':'),j=Number(n),u=active()
 if(busy&&a!=='close')return toast('圖片處理中，請稍候。')
 if(['home','end','profile','unit','preview'].includes(a))return go(a,j)
 if(a==='close')return modal.close()
 if(a==='manage')return manage()
 if(a==='backup')return backup()
 if(a==='demo'||a==='exit'){modal.close();demo=a==='demo';sample=example();state=demo?sample:mine;go('home');if(demo)toast('已切換至虛構範例，可試看單元 06 的無檔案紀錄。');return}
 if(a==='clear')return pop('清除本機草稿？','<p>本機的所有文字和圖片都會清除，清除後無法復原。</p>'+btn('backup','先下載備份','Download')+btn('reset','確認清除','Trash2','primary'))
 if(a==='reset'||a==='replace'){mine=state=a==='replace'?pending:blank();pending=null;modal.close();persist();go('home');return}
 if(a==='restore'){modal.close();$('#restore').click();return}
 if(a==='pick')return $('#pics').click()
 if(a==='print'){window.print();return}
 if(a==='filter'){filter=j;render(false);return}
 if(a==='mode')u.mode=j
 if(a==='role'){u.role=u.role.includes(j)?u.role.filter(r=>r!==j):[...u.role,j];b.classList.toggle('on');b.innerHTML=(u.role.includes(j)?I('Check'):'')+roles[j];b.setAttribute('aria-pressed',u.role.includes(j));$('#questions').textContent=questions(u);live();persist();return}
 if(a==='pickcover')return $('#coverpic').click()
 if(a==='uncover')state.profile.cover=''
 if(a==='remove'){u.pics.splice(j,1);u.caps.splice(j,1)}
 if(a==='color')state.color=j
 if(a==='up'||a==='down'){let o=state.order,ar=o.filter(i=>has(state.units[i])),k=ar[ar.indexOf(j)+(a==='up'?-1:1)];if(k===undefined)return;let x=o.indexOf(k),y=o.indexOf(j);[o[x],o[y]]=[o[y],o[x]]}
 persist();render(false)
})
async function boot(){
 try{await new Promise((resolve,reject)=>{let r=indexedDB.open('coursePortfolio115-1-208',1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onerror=reject;r.onsuccess=()=>{db=r.result;let q=db.transaction('p').objectStore('p').get('draft');q.onerror=reject;q.onsuccess=()=>{if(q.result)state=mine=upgrade(q.result);resolve()}}})}catch{failure=true}
 render()
}
boot()


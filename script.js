var bar=document.getElementById('bar');
addEventListener('scroll',function(){var m=document.documentElement.scrollHeight-innerHeight;bar.style.width=(m>0?scrollY/m*100:0)+'%'},{passive:true});
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.remove('pre');io.unobserve(e.target)}})});
document.querySelectorAll('.rv').forEach(function(el){if(el.getBoundingClientRect().top>innerHeight){el.classList.add('pre');io.observe(el)}})}

(function(){
var $=function(s){return document.querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))};
var still=matchMedia('(prefers-reduced-motion: reduce)').matches,root=document.documentElement;
function theme(t){root.setAttribute('data-theme',t);$('#th').textContent=t==='light'?'Dark':'Light'}
try{if(localStorage.getItem('theme')==='light')theme('light')}catch(e){}
$('#th').onclick=function(){var t=root.getAttribute('data-theme')==='light'?'dark':'light';theme(t);try{localStorage.setItem('theme',t)}catch(e){}};
var menu=$('.menu'),mb=$('#mb');
function open(o){menu.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)}
mb.onclick=function(){open(!menu.classList.contains('open'))};
all('.menu a').forEach(function(a){a.addEventListener('click',function(){open(false)})});
var tags={'Safe Route Mapping':'ml','CareerTrust AI':'scam hack','Sovereign Trust Shield':'scam hack','CallGuard AI':'scam hack','24-hour Hackathon':'hack'};
all('.filters button').forEach(function(b){b.onclick=function(){
var f=b.getAttribute('data-f');
all('.filters button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
all('.tl>li').forEach(function(li){li.classList.remove('pre');li.hidden=!!f&&(tags[li.querySelector('h3').textContent]||'').indexOf(f)<0})}});
var up=$('#up');
addEventListener('scroll',function(){up.hidden=scrollY<700},{passive:true});
up.onclick=function(){scrollTo({top:0,behavior:still?'auto':'smooth'})};
$('#cp').onclick=function(){var b=this,m='prabavathiakash0@gmail.com';
function done(t){b.textContent=t;setTimeout(function(){b.textContent='Copy'},1600)}
try{navigator.clipboard.writeText(m).then(function(){done('Copied')},function(){done('Select the email above')})}catch(e){done('Select the email above')}};
all('.stat,.group').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')});
c.addEventListener('pointerleave',function(){c.style.setProperty('--x','-999px')})});
if(still)return;
var words=['Scam detection ideas','Safety-focused projects','Hackathon projects','Problem solving'],i=0;
setInterval(function(){i=(i+1)%words.length;$('#role').textContent=words[i]},2200);
if('IntersectionObserver' in window){var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);
var n=e.target.firstChild,end=parseFloat(n.nodeValue),dec=(n.nodeValue.split('.')[1]||'').length,t0;
requestAnimationFrame(function step(t){t0=t0||t;var k=Math.min(1,(t-t0)/1100);n.nodeValue=(end*(1-Math.pow(1-k,3))).toFixed(dec);if(k<1)requestAnimationFrame(step)})})},{threshold:.6});
all('.num').forEach(function(el){co.observe(el)})}
})();

(function(){
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var links=[].slice.call(document.querySelectorAll('.menu a'));
if('IntersectionObserver' in window){var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});
links.forEach(function(a){var s=document.querySelector(a.getAttribute('href'));if(s)so.observe(s)})}
var pic=document.querySelector('.pic');
if(!still){pic.addEventListener('pointermove',function(e){var r=pic.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;pic.style.transform='perspective(800px) rotateY('+x*10+'deg) rotateX('+-y*10+'deg)'});
pic.addEventListener('pointerleave',function(){pic.style.transform=''})}
document.getElementById('mf').addEventListener('submit',function(e){e.preventDefault();
var n=document.getElementById('fn').value,m=document.getElementById('fm').value,st=document.getElementById('st');
var a=document.createElement('a');a.href='mailto:prabavathiakash0@gmail.com?subject='+encodeURIComponent('Portfolio message from '+n)+'&body='+encodeURIComponent(m+'\n\n'+n);a.target='_blank';document.body.appendChild(a);a.click();a.remove();
st.textContent='Your email app should open. If it does not, email prabavathiakash0@gmail.com.'});
})();

(function(){
var $=function(s){return document.querySelector(s)};
var rd=$('#rd'),cd=$('#cd'),q=$('#q'),items=[].slice.call(document.querySelectorAll('#cl a'));
$('#rb').onclick=function(){rd.showModal()};
function search(){if(cd.open||rd.open)return;q.value='';items.forEach(function(a){a.hidden=false});cd.showModal();q.focus()}
$('#sb').onclick=search;$('#cx').onclick=function(){cd.close()};
addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search()}});
q.oninput=function(){items.forEach(function(a){a.hidden=a.textContent.toLowerCase().indexOf(q.value.toLowerCase())<0})};
q.onkeydown=function(e){if(e.key==='Enter'){var a=items.filter(function(x){return !x.hidden})[0];if(a)a.click()}};
items.forEach(function(a){a.addEventListener('click',function(){cd.close()})});
[rd,cd].forEach(function(d){d.addEventListener('click',function(e){if(e.target===d)d.close()})});
var rules=[[/(registration|processing|training|security|joining)\s*(fee|deposit|charge|amount)|pay\s*(rs\.?|₹|inr)/i,'Asks you to pay money',40],
[/\botp\b|\bpin\b|password|cvv/i,'Asks for an OTP, PIN or password',40],
[/aadhaar|\bpan card\b|bank (account|details)/i,'Asks for ID or bank details',25],
[/@(gmail|yahoo|outlook|hotmail)\.com/i,'Uses a personal email address',20],
[/urgent|immediately|within \d+ ?(hours|hrs|minutes)|last chance|limited (seats|slots)/i,'Pressures you to act fast',15],
[/no interview|without (any )?interview|direct (selection|joining)|you (are|have been) selected/i,'Selects you without a proper interview',20],
[/whatsapp|telegram/i,'Moves you to WhatsApp or Telegram',15],
[/(earn|salary).{0,30}(per day|daily)|work from home.{0,40}(earn|₹|rs)/i,'Promises easy or unrealistic pay',20]];
function check(){var t=$('#dt').value.trim();$('#out').hidden=false;var list=$('#dr');list.innerHTML='';
if(!t){$('#dv').textContent='Paste a message first.';$('#di').style.width='0';return}
var score=0;rules.forEach(function(r){if(r[0].test(t)){score+=r[2];var li=document.createElement('li');li.textContent=r[1];list.appendChild(li)}});
score=Math.min(100,score);
$('#dv').textContent=score>=60?'High risk':score>=25?'Be careful':score>0?'Some warning signs':'No listed warning signs found. Still verify the company.';
$('#di').style.width=score+'%';$('#di').style.background=score>=60?'#d9604f':score>=25?'#d6a447':'#6fae85'}
$('#dc').onclick=check;
$('#ds').onclick=function(){$('#dt').value='Congratulations, you are selected! No interview needed. Pay a registration fee of Rs 999 immediately and send your OTP to hr.jobs@gmail.com';check()};
})();

/* GitHub repositories, loaded live with a safe fallback */
(function(){
var box=document.getElementById('repos');
if(!box)return;
function msg(t){box.innerHTML='';var p=document.createElement('p');p.className='sub';p.textContent=t;box.appendChild(p)}
fetch('https://api.github.com/users/AkashPrabhavathi/repos?sort=updated&per_page=6')
.then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
.then(function(list){
list=list.filter(function(r){return !r.fork});
if(!list.length){msg('No public repositories to show yet.');return}
box.innerHTML='';
list.forEach(function(r){
var a=document.createElement('a');a.className='repo';a.href=r.html_url;a.target='_blank';a.rel='noopener';
var h=document.createElement('h3');h.textContent=r.name;
var p=document.createElement('p');p.textContent=r.description||'No description added yet.';
var m=document.createElement('span');m.className='meta';
m.textContent=[r.language,r.stargazers_count?r.stargazers_count+' stars':'' ,'Updated '+new Date(r.pushed_at).toLocaleDateString('en-IN',{month:'short',year:'numeric'})].filter(Boolean).join('  ·  ');
a.appendChild(h);a.appendChild(p);a.appendChild(m);box.appendChild(a)})})
.catch(function(){msg('Could not load repositories right now. Please open my GitHub profile with the button below.')});
})();

/* Share button */
(function(){
var b=document.getElementById('sh');if(!b)return;
b.addEventListener('click',function(){
var u=location.href,t='Akash S, B.Tech IT student and developer';
function done(x){b.textContent=x;setTimeout(function(){b.textContent='Share'},1600)}
if(navigator.share){navigator.share({title:t,url:u}).catch(function(){})}
else{try{navigator.clipboard.writeText(u).then(function(){done('Link copied')},function(){done('Copy from address bar')})}catch(e){done('Copy from address bar')}}})
})();


const i18n = {
  en:{
    title:"My Website",nav:{home:"Home",about:"About",works:"Works"},darkMode:"Dark Mode",
    welcome:"Welcome to My Website Y2026",built:"Built with macOS + iTerm + HTML + CSS",viewWorks:"View My Works",visit:"This page has been viewed",times:"times",
    msgBoard:"Message Board",placeholder:"Write your message...",send:"Send",
    aboutTitle:"About Me",aboutDesc1:"Hi there! I'm a passionate developer who loves building clean, beautiful, and functional websites.",aboutDesc2:"I specialize in front-end development, UI design, and creating smooth interactive experiences.",aboutDesc3:"When I'm not coding, I enjoy learning new technologies, exploring design trends, and making cool personal projects like this website.",aboutDesc4:"Thanks for visiting, and I hope you enjoy my work!",
    worksTitle:"My Works",work1:"Personal Portfolio Website",work2:"Interactive UI Design Projects",work3:"Fast & Responsive Web Apps",work4:"Smooth Animation & Interaction",workDesc:"More projects coming soon!"
  },
  zh:{
    title:"我的网站",nav:{home:"首页",about:"关于",works:"作品"},darkMode:"暗黑模式",
    welcome:"欢迎来到我的网站 Y2026 test",built:"基于 macOS + iTerm + HTML + CSS 构建",viewWorks:"查看我的作品",visit:"本页面已被访问",times:"次",
    msgBoard:"留言板",placeholder:"写下你的留言...",send:"发送",
    aboutTitle:"关于我",aboutDesc1:"你好！我是一名热爱创作简洁、美观、实用网站的开发者。",aboutDesc2:"我专注于前端开发、UI设计，并打造流畅的交互体验。",aboutDesc3:"不写代码时，我喜欢学习新技术、研究设计趋势，并制作像本站一样的有趣项目。",aboutDesc4:"感谢你的访问，希望你喜欢我的作品！",
    worksTitle:"我的作品",work1:"个人作品集网站",work2:"交互式UI设计项目",work3:"快速响应式网页应用",work4:"流畅动画与交互动效",workDesc:"更多项目即将上线！"
  },
  ja:{
    title:"私のサイト",nav:{home:"ホーム",about:"プロフィール",works:"作品"},darkMode:"ダークモード",
    welcome:"私のサイトへようこそ",built:"macOS + iTerm + HTML + CSS で作成",viewWorks:"作品を見る",visit:"このページは",times:"回表示されました",
    msgBoard:"掲示板",placeholder:"メッセージを入力...",send:"送信",
    aboutTitle:"プロフィール",aboutDesc1:"こんにちは！私はクリーンで美しく機能的なウェブサイトを作るのが大好きな開発者です。",aboutDesc2:"フロントエンド開発、UIデザイン、スムーズなインタラクティブ体験制作を専門としています。",aboutDesc3:"コーディング以外では、新しい技術を学んだり、デザイントレンドを調査したり、このウェブサイトのようなクールなプロジェクトを作ったりするのが好きです。",aboutDesc4:"訪問ありがとうございます！私の作品を気に入っていただけると嬉しいです。",
    worksTitle:"作品",work1:"個人ポートフォリオサイト",work2:"インタラクティブUIデザイン",work3:"高速レスポンシブWebアプリ",work4:"スムーズなアニメーション",workDesc:"その他のプロジェクトは近日公開！"
  },
  ko:{
    title:"내 웹사이트",nav:{home:"홈",about:"소개",works:"작품"},darkMode:"다크 모드",
    welcome:"내 웹사이트에 오신 것을 환영합니다",built:"macOS + iTerm + HTML + CSS 제작",viewWorks:"작품 보기",visit:"이 페이지 방문 횟수",times:"회",
    msgBoard:"방명록",placeholder:"메시지를 입력하세요...",send:"보내기",
    aboutTitle:"소개",aboutDesc1:"안녕하세요! 저는 깔끔하고 아름다우며 기능적인 웹사이트를 만드는 것을 좋아하는 개발자입니다.",aboutDesc2:"저는 프론트엔드 개발, UI 디자인, 부드러운 인터랙티브 경험 제작을 전문으로 합니다.",aboutDesc3:"코딩 외에는 새로운 기술을 배우고, 디자인 트렌드를 탐구하며, 이 웹사이트처럼 멋진 개인 프로젝트를 만드는 것을 좋아합니다.",aboutDesc4:"방문해 주셔서 감사합니다! 제 작품을 마음에 들어하셨으면 합니다.",
    worksTitle:"작품",work1:"개인 포트폴리오 사이트",work2:"인터랙티브 UI 디자인",work3:"고속 반응형 웹앱",work4:"부드러운 애니메이션",workDesc:"다른 프로젝트는 곧 공개!"
  },
  fr:{
    title:"Mon Site",nav:{home:"Accueil",about:"À propos",works:"Projets"},darkMode:"Mode Sombre",
    welcome:"Bienvenue sur mon site",built:"Réalisé avec macOS + iTerm + HTML + CSS",viewWorks:"Voir mes projets",visit:"Cette page a été vue",times:"fois",
    msgBoard:"Livre d'Or",placeholder:"Écrivez votre message...",send:"Envoyer",
    aboutTitle:"À propos de moi",aboutDesc1:"Salut! Je suis un développeur passionné par la création de sites web propres, beaux et fonctionnels.",aboutDesc2:"Je suis spécialisé dans le développement front-end, le design UI et la création d'expériences interactives fluides.",aboutDesc3:"Quand je ne code pas, j'aime apprendre de nouvelles technologies, explorer les tendances du design et réaliser des projets personnels comme ce site.",aboutDesc4:"Merci de votre visite, j'espère que mon travail vous plaît!",
    worksTitle:"Projets",work1:"Site Portfolio Personnel",work2:"Projets de Design UI",work3:"Web Apps Rapides",work4:"Animations & Interactions",workDesc:"D'autres projets arrivent bientôt!"
  }
};

function setLang(lang){
  localStorage.setItem('lang',lang);
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key=el.getAttribute('data-i18n');
    const keys=key.split('.');
    let text=i18n[lang];
    keys.forEach(k=>{if(text&&text[k]!==undefined)text=text[k];else text='';});
    if(text)el.textContent=text;
  });
  document.querySelectorAll('.lang-btn').forEach(b=>{
    b.classList.toggle('active',b.getAttribute('onclick').includes(`'${lang}'`));
  });
}

const savedLang=localStorage.getItem('lang')||'zh';
setLang(savedLang);

if(document.getElementById('toggleDark')){
  document.getElementById('toggleDark').onclick=()=>{
    const btn=document.getElementById('toggleDark');
    btn.classList.add('rotate');
    setTimeout(()=>btn.classList.remove('rotate'),600);
    document.body.classList.toggle('dark');
    localStorage.setItem('dark',document.body.classList.contains('dark'));
  };
  if(localStorage.getItem('dark')==='true')document.body.classList.add('dark');
}

window.addEventListener('load',()=>{
  setTimeout(()=>{
    const loader=document.getElementById('loader');
    if(loader)loader.classList.add('hidden');
  },700);
});

setTimeout(()=>{
  const card=document.getElementById('card');
  if(card)card.classList.add('show');
},200);

function updateClock(){
  const clock=document.getElementById('clock');
  if(!clock)return;
  const now=new Date();
  const h=String(now.getHours()).padStart(2,'0');
  const m=String(now.getMinutes()).padStart(2,'0');
  const s=String(now.getSeconds()).padStart(2,'0');
  clock.innerText=`${h}:${m}:${s}`;
}
setInterval(updateClock,1000);

window.addEventListener('scroll',()=>{
  document.querySelectorAll('.scroll-bounce').forEach(el=>{
    if(el.getBoundingClientRect().top<window.innerHeight-50)el.classList.add('show');
  });
});
window.dispatchEvent(new Event('scroll'));

document.addEventListener('click',e=>{
  const wave=document.createElement('div');
  wave.className='wave-ripple';
  wave.style.left=e.clientX-20+'px';
  wave.style.top=e.clientY-20+'px';
  document.body.appendChild(wave);
  setTimeout(()=>wave.remove(),1200);
});

document.addEventListener('mousemove',e=>{
  const glow=document.getElementById('mouseGlow');
  if(glow)glow.style.transform=`translate(${e.clientX}px, ${e.clientY}px)`;

  if(Math.random()>0.7)return;
  const p=document.createElement('div');
  p.className='particle';
  p.style.left=e.clientX+'px';
  p.style.top=e.clientY+'px';
  document.body.appendChild(p);
  setTimeout(()=>p.remove(),1000);
});

document.querySelectorAll('button, .btn').forEach(btn=>{
  btn.addEventListener('click',e=>{
    const r=document.createElement('span');
    r.className='btnRipple';
    const rect=btn.getBoundingClientRect();
    const size=rect.width;
    r.style.width=r.style.height=size+'px';
    r.style.left=e.clientX-rect.left-size/2+'px';
    r.style.top=e.clientY-rect.top-size/2+'px';
    btn.appendChild(r);
    setTimeout(()=>r.remove(),600);
  });
});

setInterval(()=>{
  const snowContainer=document.getElementById('snow');
  if(!snowContainer)return;
  const snow=document.createElement('div');
  snow.className='snow';
  snow.innerText='❄️';
  snow.style.left=Math.random()*100+'vw';
  snow.style.animationDuration=(Math.random()*3+2)+'s';
  snowContainer.appendChild(snow);
  setTimeout(()=>snow.remove(),5000);
},300);

const canvas=document.getElementById('canvas');
if(canvas){
  const ctx=canvas.getContext('2d');
  let w=canvas.width=window.innerWidth;
  let h=canvas.height=window.innerHeight;
  const points=Array.from({length:50},()=>({
    x:Math.random()*w,y:Math.random()*h,
    vx:(Math.random()-0.5)*0.5,vy:(Math.random()-0.5)*0.5
  }));
  function draw(){
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle='#a855f740';
    points.forEach(p=>{
      p.x+=p.vx;if(p.x<0||p.x>w)p.vx*=-1;
      p.y+=p.vy;if(p.y<0||p.y>h)p.vy*=-1;
      ctx.beginPath();
      ctx.arc(p.x,p.y,2,0,Math.PI*2);
      ctx.fill();
    });
    ctx.strokeStyle='#a855f720';
    for(let i=0;i<points.length;i++){
      for(let j=i+1;j<points.length;j++){
        const dx=points[i].x-points[j].x;
        const dy=points[i].y-points[j].y;
        const d=Math.hypot(dx,dy);
        if(d<120){
          ctx.beginPath();
          ctx.moveTo(points[i].x,points[i].y);
          ctx.lineTo(points[j].x,points[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
  window.addEventListener('resize',()=>{
    w=canvas.width=window.innerWidth;
    h=canvas.height=window.innerHeight;
  });
}

let loadProgress=0;
const loadBar=document.getElementById('loadBar');
function updateLoadBar(){
  if(loadProgress<100){
    loadProgress+=Math.random()*15;
    if(loadProgress>100)loadProgress=100;
    if(loadBar)loadBar.style.width=loadProgress+'%';
  }
}
setInterval(updateLoadBar,100);
window.addEventListener('load',()=>{
  loadProgress=100;
  if(loadBar)loadBar.style.width='100%';
});

const typeElement=document.getElementById('typeTitle');
if(typeElement){
  const text=typeElement.getAttribute('data-i18n');
  const langNow=localStorage.getItem('lang')||'zh';
  const target=i18n[langNow][text]||'';
  typeElement.textContent='';
  let idx=0;
  function type(){
    if(idx<target.length){
      typeElement.textContent+=target[idx];
      idx++;
      setTimeout(type,80);
    }
  }
  setTimeout(type,600);
}

if(document.getElementById('count')){
  let c=localStorage.getItem('visit')||0;
  c++;
  localStorage.setItem('visit',c);
  document.getElementById('count').innerText=c;
}

if(document.getElementById('sendBtn')){
  document.getElementById('sendBtn').onclick=()=>{
    const input=document.getElementById('msgInput');
    const val=input.value.trim();
    if(!val)return;
    const list=document.getElementById('msgList');
    const item=document.createElement('div');
    item.className='msg-item';
    item.textContent=val;
    list.appendChild(item);
    input.value='';
  };
}

const menuToggle=document.querySelector("[data-menu-toggle]");
const nav=document.querySelector("[data-nav]");
const langButtons=document.querySelectorAll("[data-lang]");
let refreshVisualText=null;
const restoreVisibleContent=()=>document.querySelectorAll(".site-header,.hero-copy,.offer-card,.statement p,.steps li,.principles article,.warranty-heading,.warranty-card,.contact-copy,.contact-row").forEach(element=>{element.style.opacity="";element.style.visibility="";element.style.transform=""});
window.addEventListener("error",restoreVisibleContent);
window.addEventListener("unhandledrejection",restoreVisibleContent);
const translations={
vi:{
"nav.package":"Tổng quan","nav.process":"Điểm nổi bật","nav.warranty":"Bảo hành","nav.contact":"Liên hệ","nav.cta":"Khám phá quyền lợi",
"hero.eyebrow":"Google AI Pro · 1 năm","hero.title":"Bớt việc lặp lại.\nThêm thời gian tạo giá trị.","hero.description":"Khi một chatbot là chưa đủ: nghiên cứu sâu hơn, tạo nội dung nhanh hơn, lập trình cùng AI agents và giữ mọi thứ trong hệ sinh thái Google.","hero.primaryCta":"Khám phá quyền lợi","hero.secondaryCta":"Xem gói 1 năm",
"package.label":"Gói hiện có","package.available":"Đang nhận đăng ký","package.price":"280k","package.year":"năm","package.useLabel":"Tư duy","package.useValue":"Gemini 3.5 Flash Pro, Deep Research, NotebookLM","package.flowLabel":"Tạo dựng","package.flowValue":"Flow, Whisk, Veo và Antigravity","package.supportLabel":"Quyền lợi","package.supportValue":"1.000 AI credits/tháng + 5 TB","package.cta":"Xem toàn bộ điểm nổi bật",
"statement.text":"Đừng trả tiền cho AI chỉ để hỏi đáp. Hãy dùng nó để biến tài liệu thành insight, ý tưởng thành video và yêu cầu thành sản phẩm hoạt động được.",
"process.eyebrow":"Một gói, nhiều kết quả","process.title":"Từ vấn đề đến thành phẩm.","process.step1Title":"Ra quyết định với thông tin tốt hơn","process.step1Text":"Gemini 3.5 Flash Pro xử lý bài toán phức tạp, Deep Research tổng hợp nhiều nguồn và NotebookLM biến tài liệu của bạn thành câu trả lời có căn cứ.","process.step2Title":"Biến ý tưởng thành nội dung có thể dùng","process.step2Text":"Tạo hình ảnh, cảnh quay và video với Flow, Veo và Whisk; gói Pro có 1.000 AI credits được làm mới mỗi tháng.","process.step3Title":"Giao việc lập trình cho AI agents","process.step3Text":"Google Antigravity giúp agents tự lập kế hoạch, thực thi và kiểm tra tác vụ phức tạp trên editor, terminal và trình duyệt, với hạn mức cao hơn cho thành viên AI Pro.",
"principles.clearTitle":"AI ngay nơi bạn làm việc","principles.clearText":"Dùng Gemini trong Gmail, Docs, Vids và nhiều ứng dụng Google quen thuộc, không phải liên tục đổi công cụ.","principles.fastTitle":"5 TB lưu trữ","principles.fastText":"Thêm không gian cho Drive, Gmail và Google Photos trong một gói.","principles.supportTitle":"Không chỉ là một chatbot","principles.supportText":"Một bộ công cụ cho học tập, nghiên cứu, nội dung, coding và công việc hằng ngày.",
"warranty.eyebrow":"An tâm sử dụng","warranty.title":"Bảo hành trong 2 tháng.","warranty.lead":"Tài khoản được bàn giao với toàn quyền kiểm soát — bạn có thể tự quản lý, cài đặt và sử dụng Google AI Pro theo nhu cầu.","warranty.coveredTitle":"Trường hợp được bảo hành","warranty.coveredText":"Áp dụng khi Google AI Pro bị thu hồi hàng loạt do thay đổi chính sách hoặc lỗi từ phía hệ thống Google, trong vòng 2 tháng kể từ ngày bàn giao.","warranty.excludedTitle":"Trường hợp không áp dụng","warranty.excludedText":"Tài khoản bị khóa do IP, thiết bị hoặc hành vi sử dụng bị Google đánh dấu bất thường; vi phạm chính sách Google; mất quyền truy cập do mạng, VPN, proxy hoặc bên thứ ba.","warranty.note":"Vui lòng liên hệ ngay khi phát sinh sự cố. Nếu cần hỗ trợ thêm trong quá trình sử dụng, bạn có thể cung cấp thông tin để được xử lý nhanh nhất.",
"contact.eyebrow":"Bước tiếp theo","contact.title":"Sẵn sàng làm nhiều hơn?","contact.text":"Sau khi đã xem đầy đủ quyền lợi, liên hệ để xác nhận điều kiện sử dụng và nhận hướng dẫn đăng ký Google AI Pro 1 năm.","contact.message":"Bắt đầu trò chuyện","footer.disclaimer":"Dịch vụ độc lập, không liên kết với Google."
},
en:{
"nav.package":"Overview","nav.process":"Highlights","nav.warranty":"Warranty","nav.contact":"Contact","nav.cta":"Explore benefits",
"hero.eyebrow":"Google AI Pro · 1 year","hero.title":"Less repetitive work.\nMore time to create value.","hero.description":"When one chatbot is not enough: research deeper, create content faster, code with AI agents, and keep your work inside the Google ecosystem.","hero.primaryCta":"Explore benefits","hero.secondaryCta":"View the 1-year plan",
"package.label":"Available plan","package.available":"Open for registration","package.price":"$10","package.year":"year","package.useLabel":"Think","package.useValue":"Gemini 3.5 Flash Pro, Deep Research, NotebookLM","package.flowLabel":"Create","package.flowValue":"Flow, Whisk, Veo, and Antigravity","package.supportLabel":"Included","package.supportValue":"1,000 AI credits/month + 5 TB","package.cta":"See all highlights",
"statement.text":"Do not pay for AI just to chat. Use it to turn documents into insights, ideas into videos, and requirements into working products.",
"process.eyebrow":"One plan, more outcomes","process.title":"From problem to finished work.","process.step1Title":"Make decisions with better information","process.step1Text":"Gemini 3.5 Flash Pro handles complex problems, Deep Research synthesizes sources, and NotebookLM grounds answers in your own material.","process.step2Title":"Turn ideas into usable content","process.step2Text":"Create images, scenes, and videos with Flow, Veo, and Whisk, backed by 1,000 AI credits refreshed each month.","process.step3Title":"Delegate coding work to AI agents","process.step3Text":"Google Antigravity lets agents plan, execute, and verify complex tasks across your editor, terminal, and browser, with higher limits for AI Pro members.",
"principles.clearTitle":"AI where you already work","principles.clearText":"Use Gemini in Gmail, Docs, Vids, and more familiar Google apps without constantly switching tools.","principles.fastTitle":"5 TB of storage","principles.fastText":"More space for Drive, Gmail, and Google Photos in one plan.","principles.supportTitle":"More than a chatbot","principles.supportText":"A practical toolkit for study, research, content, coding, and everyday work.",
"warranty.eyebrow":"Use with confidence","warranty.title":"2-month warranty.","warranty.lead":"The account is delivered with full control — you can manage, configure, and use Google AI Pro according to your needs.","warranty.coveredTitle":"What is covered","warranty.coveredText":"Coverage applies when Google AI Pro accounts are revoked on a large scale due to policy changes or errors in Google’s systems, within 2 months of delivery.","warranty.excludedTitle":"What is not covered","warranty.excludedText":"The account is locked because Google flags the IP address, device, or usage behavior as unusual; violations of Google policies; or loss of access caused by a network, VPN, proxy, or third party.","warranty.note":"Please contact us as soon as an issue occurs. If you need additional support during use, you may provide the relevant information so the issue can be handled as quickly as possible.",
"contact.eyebrow":"Next step","contact.title":"Ready to do more?","contact.text":"Now that you have seen the benefits, contact us to confirm usage terms and get registration guidance for the 1-year Google AI Pro plan.","contact.message":"Start a conversation","footer.disclaimer":"Independent service, not affiliated with Google."
}};
let currentLanguage=null;
const setLanguage=language=>{
if(currentLanguage===language)return;
currentLanguage=language;
const selected=translations[language]||translations.vi;
document.documentElement.lang=language;
document.querySelectorAll("[data-i18n]").forEach(element=>{const value=selected[element.dataset.i18n];if(value)element.textContent=value});
langButtons.forEach(button=>{const active=button.dataset.lang===language;button.classList.toggle("is-active",active);button.setAttribute("aria-pressed",String(active));button.setAttribute("aria-label",active?`${button.textContent} selected`:`Switch to ${button.textContent}`)});
try{localStorage.setItem("htvg-language",language)}catch{}
if(refreshVisualText)refreshVisualText();
};
let initialLanguage="vi";
try{initialLanguage=localStorage.getItem("htvg-language")==="en"?"en":"vi"}catch{}
langButtons.forEach(button=>button.addEventListener("click",()=>setLanguage(button.dataset.lang)));
setLanguage(initialLanguage);
const year=document.querySelector("[data-year]");if(year)year.textContent=new Date().getFullYear();
const closeNavigation=()=>{
if(!menuToggle||!nav)return;
nav.classList.remove("is-open");
menuToggle.setAttribute("aria-expanded","false");
menuToggle.setAttribute("aria-label","Open menu");
};
if(menuToggle&&nav){
menuToggle.addEventListener("click",()=>{const open=!nav.classList.contains("is-open");nav.classList.toggle("is-open",open);menuToggle.setAttribute("aria-expanded",String(open));menuToggle.setAttribute("aria-label",open?"Close menu":"Open menu")});
nav.addEventListener("click",event=>{if(event.target.closest("a"))closeNavigation()});
document.addEventListener("click",event=>{if(nav.classList.contains("is-open")&&!nav.contains(event.target)&&!menuToggle.contains(event.target))closeNavigation()});
document.addEventListener("keydown",event=>{if(event.key==="Escape"){const wasOpen=nav.classList.contains("is-open");closeNavigation();if(wasOpen)menuToggle.focus()}});
window.addEventListener("resize",()=>{if(window.innerWidth>900)closeNavigation()});
}


document.querySelectorAll("a[href^=\"#\"]").forEach(link=>link.addEventListener("click",event=>{
const hash=link.getAttribute("href");
if(!hash||hash==="#")return;
const target=document.querySelector(hash);
if(!target)return;
event.preventDefault();
const top=Math.max(0,window.scrollY+target.getBoundingClientRect().top-76);
window.scrollTo({top,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
if(history.pushState)history.pushState(null,"",hash);else location.hash=hash;
}));

/* Production-safe GSAP visual system. Never mutates i18n content. */
(()=>{
const root=document.documentElement;
const intro=document.querySelector(".intro");
const revealPage=()=>{intro?.remove();root.classList.add("intro-complete")};
const failSafe=window.setTimeout(revealPage,3000);
const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(reduce||!window.gsap||!window.ScrollTrigger||!window.MotionPathPlugin){window.clearTimeout(failSafe);revealPage();root.classList.remove("motion-enabled");return}

gsap.registerPlugin(ScrollTrigger,MotionPathPlugin);
root.classList.add("visual-ready");
const fine=window.matchMedia("(pointer: fine)").matches;
const q=(selector,scope=document)=>scope.querySelector(selector);
const qa=(selector,scope=document)=>[...scope.querySelectorAll(selector)];

const particleHost=q(".intro-particles");
if(particleHost){
  const colors=["#ffffff","#4285f4","#1a73e8","#35b8e8"];
  for(let index=0;index<48;index++){
    const particle=document.createElement("i");
    particle.className="intro-particle";
    particle.style.setProperty("--particle",colors[index%colors.length]);
    particleHost.appendChild(particle);
    gsap.set(particle,{left:"50%",top:"50%",scale:gsap.utils.random(.5,1.8)});
  }
}

gsap.timeline({onComplete:()=>{window.clearTimeout(failSafe);revealPage();ScrollTrigger.refresh()}})
  .fromTo(".intro-title",{scale:.3,autoAlpha:0},{scale:1,autoAlpha:1,duration:.7,ease:"expo.out"})
  .to(".intro-title",{scale:1.15,autoAlpha:0,duration:.3,ease:"power2.in"},"+=.12")
  .to(".intro-particle",{x:()=>gsap.utils.random(-innerWidth*.45,innerWidth*.45),y:()=>gsap.utils.random(-innerHeight*.45,innerHeight*.45),scale:0,autoAlpha:0,duration:.65,stagger:{each:.003,from:"random"},ease:"power2.out"},"<")
  .to(".intro",{autoAlpha:0,duration:.3},"-=.2");

})();

/* Unified cinematic 3D motion system. */
(()=>{
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
if(reduce||!window.gsap||!window.ScrollTrigger||!window.MotionPathPlugin)return;
const {gsap,ScrollTrigger,MotionPathPlugin}=window;
gsap.registerPlugin(ScrollTrigger,MotionPathPlugin);
gsap.config({force3D:true,nullTargetWarn:false});
const q=(selector,scope=document)=>scope.querySelector(selector);
const qa=(selector,scope=document)=>[...scope.querySelectorAll(selector)];
const fine=matchMedia("(pointer: fine)").matches;

const progress=document.createElement("div");
progress.className="scroll-progress";
document.body.appendChild(progress);
gsap.to(progress,{scaleX:1,ease:"none",scrollTrigger:{trigger:document.documentElement,start:"top top",end:"bottom bottom",scrub:.2}});

const entrance=gsap.timeline({delay:1.05,defaults:{ease:"power4.out"}});
entrance.from(".site-header",{y:-28,autoAlpha:0,duration:.75})
.from(".hero .eyebrow",{y:22,rotationX:-35,autoAlpha:0,duration:.6},"-=.35")
.from(".hero h1",{y:54,rotationX:-16,z:-100,autoAlpha:0,duration:1.05},"-=.4")
.from(".hero-description",{y:28,autoAlpha:0,duration:.7},"-=.65")
.from(".hero-actions > *",{y:22,autoAlpha:0,stagger:.1,duration:.6},"-=.45")
.from(".offer-card",{x:70,y:34,rotationY:-18,rotationX:8,z:-140,autoAlpha:0,duration:1.15},"-=.85");

[[".orb-a","#path-a",8,0],[".orb-b","#path-b",11,.18],[".orb-c","#path-c",15,.36],[".orb-d","#path-d",10,.54]].forEach(([selector,path,duration,start])=>{
const orb=q(selector);if(!orb||!q(path))return;
gsap.to(orb,{duration,repeat:-1,ease:"none",motionPath:{path,align:path,alignOrigin:[.5,.5],start,end:1+start}});
});
gsap.to(".scene-core",{rotation:360,duration:28,repeat:-1,ease:"none"});
gsap.to(".orbit-a,.orbit-c",{rotation:"+=360",duration:52,repeat:-1,ease:"none",transformOrigin:"50% 50%"});
gsap.to(".orbit-b,.orbit-d",{rotation:"-=360",duration:68,repeat:-1,ease:"none",transformOrigin:"50% 50%"});
gsap.to(".scene-core,.orbit-system",{y:-10,duration:4.5,repeat:-1,yoyo:true,ease:"sine.inOut",stagger:.35});

gsap.timeline({scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1.2}})
.to(".hero-copy",{yPercent:18,z:-80,opacity:.35,ease:"none"},0)
.to(".hero-scene",{yPercent:28,scale:.82,rotationZ:8,ease:"none"},0)
.to(".offer-card",{yPercent:12,rotationX:-8,z:-60,ease:"none"},0);

const reveal=(targets,trigger,from)=>{const items=qa(targets);if(!items.length)return;gsap.from(items,{...from,stagger:from.stagger??.1,ease:"power3.out",immediateRender:false,scrollTrigger:{trigger,start:"top 84%",toggleActions:"play none none reverse"}})};
reveal(".statement p",".statement",{y:70,rotationX:-24,z:-150,duration:1.15,transformOrigin:"50% 100%"});
reveal(".steps li",".steps",{x:index=>index%2?-90:90,rotationY:index=>index%2?-14:14,z:-120,duration:.95});
reveal(".principles article",".principles",{y:80,rotationY:index=>[16,0,-16][index],z:-160,duration:1.05});
reveal(".warranty-card",".warranty-details",{y:70,rotationX:-18,z:-120,duration:.95});
reveal(".contact-row",".contact-actions",{x:100,rotationY:-14,z:-100,duration:.9});
qa(".section-intro,.warranty-heading,.contact-copy").forEach(block=>gsap.from(block,{y:45,z:-80,duration:1,ease:"power3.out",immediateRender:false,scrollTrigger:{trigger:block,start:"top 84%",toggleActions:"play none none reverse"}}));

const steps=qa(".steps li");
steps.forEach(step=>ScrollTrigger.create({trigger:step,start:"top 58%",end:"bottom 42%",onToggle:self=>step.classList.toggle("is-active",self.isActive)}));
refreshVisualText=()=>requestAnimationFrame(()=>ScrollTrigger.refresh());

const tilt=(element,{rx=10,ry=12,lift=28,move=0}={})=>{
if(!element||!fine)return;
const toX=gsap.quickTo(element,"rotationX",{duration:.55,ease:"power3.out"}),toY=gsap.quickTo(element,"rotationY",{duration:.55,ease:"power3.out"}),toZ=gsap.quickTo(element,"z",{duration:.55,ease:"power3.out"}),toMoveX=gsap.quickTo(element,"x",{duration:.45,ease:"power3.out"}),toMoveY=gsap.quickTo(element,"y",{duration:.45,ease:"power3.out"});
element.addEventListener("pointermove",event=>{const rect=element.getBoundingClientRect(),nx=(event.clientX-rect.left)/rect.width-.5,ny=(event.clientY-rect.top)/rect.height-.5;toX(-ny*rx);toY(nx*ry);toZ(lift);toMoveX(nx*move);toMoveY(ny*move);element.style.setProperty("--mx",`${(nx+.5)*100}%`);element.style.setProperty("--my",`${(ny+.5)*100}%`)});
element.addEventListener("pointerleave",()=>gsap.to(element,{rotationX:0,rotationY:0,z:0,x:0,y:0,duration:1.05,ease:"elastic.out(1,.55)",overwrite:true}));
};

const hero=q(".hero"),scene=q(".hero-scene");
if(hero&&scene&&fine){const x=gsap.quickTo(scene,"x",{duration:1,ease:"power3.out"}),y=gsap.quickTo(scene,"y",{duration:1,ease:"power3.out"}),rx=gsap.quickTo(scene,"rotationX",{duration:1,ease:"power3.out"}),ry=gsap.quickTo(scene,"rotationY",{duration:1,ease:"power3.out"});hero.addEventListener("pointermove",event=>{const rect=hero.getBoundingClientRect(),nx=(event.clientX-rect.left)/rect.width-.5,ny=(event.clientY-rect.top)/rect.height-.5;x(nx*34);y(ny*24);rx(-ny*16);ry(nx*22)});hero.addEventListener("pointerleave",()=>gsap.to(scene,{x:0,y:0,rotationX:0,rotationY:0,duration:1.2,ease:"elastic.out(1,.6)",overwrite:true}))}

const card=q(".offer-card"),shine=card&&q(".offer-shine",card);
if(card){tilt(card,{rx:9,ry:11,lift:42});card.addEventListener("pointermove",event=>{const rect=card.getBoundingClientRect();card.style.setProperty("--shine-x",`${(event.clientX-rect.left)/rect.width*100}%`);card.style.setProperty("--shine-y",`${(event.clientY-rect.top)/rect.height*100}%`);if(shine)gsap.to(shine,{opacity:1,duration:.25})});card.addEventListener("pointerleave",()=>{if(shine)gsap.to(shine,{opacity:0,duration:.45})});const angle={value:0};gsap.to(angle,{value:360,duration:12,repeat:-1,ease:"none",onUpdate:()=>card.style.setProperty("--card-angle",`${angle.value}deg`)})}
qa(".principles article,.warranty-card,.contact-row").forEach(element=>tilt(element,{rx:7,ry:8,lift:24,move:8}));
qa(".button,.nav-cta,.card-link").forEach(element=>tilt(element,{rx:5,ry:7,lift:18,move:10}));

if(fine){const cursor=q(".custom-cursor"),dot=cursor&&q("span",cursor);if(cursor&&dot){let previousX=0,previousY=0;const cx=gsap.quickTo(cursor,"x",{duration:.24,ease:"power3.out"}),cy=gsap.quickTo(cursor,"y",{duration:.24,ease:"power3.out"}),dx=gsap.quickTo(dot,"x",{duration:.06}),dy=gsap.quickTo(dot,"y",{duration:.06}),stretch=gsap.quickTo(cursor,"scaleX",{duration:.18,ease:"power2.out"}),rotate=gsap.quickTo(cursor,"rotation",{duration:.18,ease:"power2.out"});addEventListener("pointermove",event=>{const vx=event.clientX-previousX,vy=event.clientY-previousY,speed=Math.min(1.8,1+Math.hypot(vx,vy)/55);cx(event.clientX);cy(event.clientY);dx(event.clientX);dy(event.clientY);stretch(speed);rotate(Math.atan2(vy,vx)*180/Math.PI);previousX=event.clientX;previousY=event.clientY;gsap.to(cursor,{opacity:1,duration:.2})},{passive:true});document.addEventListener("pointerover",event=>{const active=event.target.closest("a,button,.interactive");cursor.classList.toggle("is-interactive",!!active);gsap.to(cursor,{scale:active?1.8:1,duration:.25,overwrite:"auto"})});document.addEventListener("pointerdown",()=>gsap.fromTo(cursor,{scale:.65},{scale:1,duration:.5,ease:"back.out(3)"}))}}

qa(".nav a[href^=\"#\"]:not(.nav-cta)").forEach(link=>{const section=q(link.getAttribute("href"));if(section)ScrollTrigger.create({trigger:section,start:"top 50%",end:"bottom 50%",onToggle:self=>link.classList.toggle("is-active",self.isActive)})});
document.addEventListener("visibilitychange",()=>gsap.globalTimeline.paused(document.hidden));
ScrollTrigger.refresh();
})();

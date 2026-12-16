const body=document.body;
const themeToggle=document.getElementById('themeToggle');
if(localStorage.getItem('vyro-theme')==='light')body.classList.add('light');
themeToggle.addEventListener('click',()=>{body.classList.toggle('light');localStorage.setItem('vyro-theme',body.classList.contains('light')?'light':'dark')});
const menuToggle=document.getElementById('menuToggle'),navLinks=document.getElementById('navLinks');
menuToggle.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.textContent=open?'✕':'☰'});
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{navLinks.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='☰'}));
let activeFilter='all';
const cards=[...document.querySelectorAll('.article')],searchInput=document.getElementById('searchInput');
function filterCards(){const q=searchInput.value.toLowerCase().trim();let shown=0;cards.forEach(card=>{const ok=(activeFilter==='all'||card.dataset.category===activeFilter)&&card.textContent.toLowerCase().includes(q);card.hidden=!ok;if(ok)shown++});let empty=document.querySelector('.empty');if(!shown&&!empty){empty=document.createElement('div');empty.className='empty';empty.textContent=currentLanguage==='fa'?'یادداشتی با این جست‌وجو پیدا نشد.':'No notes match that search yet.';document.getElementById('articleGrid').appendChild(empty)}else if(shown&&empty)empty.remove()}
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');activeFilter=btn.dataset.filter;filterCards()}));
searchInput.addEventListener('input',filterCards);
document.getElementById('year').textContent=new Date().getFullYear();

// Scroll progress, reveal animations, gallery lightbox and on-demand video.
const progressEl=document.getElementById('scrollProgress');
const updateProgress=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progressEl.style.width=(max>0?window.scrollY/max*100:0)+'%'};
window.addEventListener('scroll',updateProgress,{passive:true});updateProgress();
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.section-head,.panel,.fact,.article,.project,.now-card,.contact,.visual-feature,.visual-tile').forEach((el,index)=>{el.classList.add('reveal');el.style.transitionDelay=(index%4)*55+'ms';revealObserver.observe(el)});
const mediaModal=document.createElement('div');mediaModal.id='mediaModal';mediaModal.setAttribute('role','dialog');mediaModal.setAttribute('aria-modal','true');mediaModal.setAttribute('aria-label','Image and video viewer');
mediaModal.innerHTML='<div class="media-modal-box"><button class="media-modal-close" aria-label="Close viewer"><i class="fa-solid fa-xmark"></i></button><div class="media-modal-content"></div><div class="media-modal-caption">VYRO / VEXORA VISUAL LAB</div></div>';document.body.appendChild(mediaModal);
const mediaContent=mediaModal.querySelector('.media-modal-content');
function showMedia(html){mediaContent.innerHTML=html;mediaModal.classList.add('open');document.body.style.overflow='hidden';mediaModal.querySelector('.media-modal-close').focus()}
function hideMedia(){mediaModal.classList.remove('open');document.body.style.overflow='';mediaContent.innerHTML=''}
mediaModal.querySelector('.media-modal-close').addEventListener('click',hideMedia);
mediaModal.addEventListener('click',e=>{if(e.target===mediaModal)hideMedia()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideMedia()});
document.querySelectorAll('.visual-tile').forEach(tile=>tile.addEventListener('click',()=>showMedia('<img src="'+tile.dataset.image+'" alt="'+tile.getAttribute('aria-label')+'">')));
document.getElementById('openVideo').addEventListener('click',()=>showMedia('<div style="padding:10px 5px 16px"><div style="font:11px DM Mono,monospace;color:#a9e8e6;letter-spacing:.1em;margin-bottom:10px">FOCUS MODE / EXTERNAL VIDEO</div><h3 style="font-size:25px;letter-spacing:-.05em;margin:0 0 10px;color:#f3f5ff">A little inspiration</h3><p style="color:#aab2cc;font-size:13px;line-height:1.8;margin-bottom:18px">Load the external player only when you are ready.</p><button class="btn primary" id="loadInspirationVideo"><i class="fa-brands fa-youtube"></i> Load video</button><div id="videoSlot" style="margin-top:18px"></div></div>'));
mediaModal.addEventListener('click',e=>{if(e.target.closest('#loadInspirationVideo')){document.getElementById('videoSlot').innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/jfKfPfyJRdk?autoplay=1" title="Focus music video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';e.target.closest('button').remove()}});
const navAnchors=[...document.querySelectorAll('#navLinks a')];
const navObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)navAnchors.forEach(a=>a.classList.toggle('nav-active',a.getAttribute('href')==='#'+entry.target.id))}),{rootMargin:'-35% 0px -55% 0px'});
document.querySelectorAll('main section[id]').forEach(section=>navObserver.observe(section));


/* Visitor badge demo: local-only, no passwords and no remote account. */
const visitorForm=document.getElementById('visitorForm');
const visitorName=document.getElementById('visitorName');
const profileResult=document.getElementById('profileResult');
try{const savedVisitor=localStorage.getItem('vyro-visitor-name');if(savedVisitor){visitorName.value=savedVisitor;profileResult.textContent=currentLanguage==='fa'?'خوش برگشتی، '+savedVisitor+'. نشان بازدیدکننده محلی تو آماده است.':'Welcome back, '+savedVisitor+'. Your local visitor badge is ready.';profileResult.classList.add('show')}}catch(e){}
visitorForm.addEventListener('submit',event=>{event.preventDefault();const name=visitorName.value.trim();if(!name){visitorName.focus();return}try{localStorage.setItem('vyro-visitor-name',name)}catch(e){}profileResult.textContent=currentLanguage==='fa'?'نشان بازدیدکننده برای '+name+'. این پروفایل فقط در همین مرورگر وجود دارد.':'Badge created for '+name+'. This profile exists only in this browser.';profileResult.classList.add('show')});


/* Bilingual interface: Persian by default; technical names remain in English. */
const translations={"ABOUT":"درباره من","WRITING":"یادداشت‌ها","PROJECTS":"پروژه‌ها","ROADMAP":"نقشه راه","RESOURCES":"منابع","VISUALS":"گالری","JOIN":"همراهی","NOW":"اکنون","CONTACT":"ارتباط","VEXORA / INDEPENDENT DEVELOPER":"VEXORA / توسعه‌دهنده مستقل","VEXORA PRESENTS":"ارائه‌ای از VEXORA","I'm Vyro — a student developer focused on backend engineering and building useful software. This is my digital workspace: a place to document what I learn, publish projects, share technical notes, and turn ideas into working products.":"من Vyro هستم؛ دانش‌آموز و توسعه‌دهنده‌ای که بر Backend Development و ساخت نرم‌افزارهای کاربردی تمرکز دارد. اینجا فضای دیجیتال من است؛ جایی برای ثبت آموخته‌ها، انتشار پروژه‌ها، به‌اشتراک‌گذاری نکات فنی و تبدیل ایده‌ها به محصول واقعی.","Explore my work":"مشاهده پروژه‌ها","Read the blog":"خواندن یادداشت‌ها","Curious by nature":"کنجکاو به‌صورت طبیعی","Building every day":"هر روز در حال ساختن","Always a work in progress":"همیشه در مسیر پیشرفت","BASED IN ":"محل فعالیت ","IRAN":"ایران","FOCUS ":"تمرکز ","STATUS ":"وضعیت ","ALWAYS LEARNING":"یادگیری مداوم","01 / A little about me":"۰۱ / کمی درباره من","Curious by default.":"کنجکاوی، نقطه شروع من است.","I care about understanding how things work — not just making them work once.":"برایم مهم است بفهمم چیزها چطور کار می‌کنند؛ نه اینکه فقط یک‌بار آن‌ها را به کار بیندازم.","I'm a developer-in-progress driven by ":"من توسعه‌دهنده‌ای در مسیر یادگیری هستم که انگیزه‌اش را از ","software engineering, problem-solving, and learning through real projects.":"مهندسی نرم‌افزار، حل مسئله و یادگیری از طریق پروژه‌های واقعی می‌گیرد."," My current direction is backend development: designing APIs, modeling relational databases, implementing authentication, and writing maintainable server-side code.":" مسیر فعلی من توسعه بک‌اند است: طراحی API، مدل‌سازی پایگاه داده رابطه‌ای، پیاده‌سازی احراز هویت و نوشتن کد سمت سرورِ قابل نگهداری.","My working principle is simple: understand the fundamentals, build something real, test it, debug it, and improve it. VYRO is the public record of that process.":"اصل کاری من ساده است: مفاهیم پایه را بفهمم، چیزی واقعی بسازم، آن را آزمایش و اشکال‌زدایی کنم و بهترش کنم. VYRO روایت عمومی این مسیر است.","Problem solving":"حل مسئله","Learning in public":"یادگیری در فضای عمومی","Building projects":"ساخت پروژه","Currently learning":"در حال یادگیری","Main language":"زبان اصلی","Also improving":"در حال تقویت","Approach":"روش کار","Learn → Build → Repeat":"یادگیری ← ساختن ← تکرار","TOOLS & TECHNOLOGIES":"ابزارها و فناوری‌ها","02 / The notebook":"۰۲ / دفتر یادداشت","Notes from the process.":"یادداشت‌هایی از مسیر یادگیری","Short, practical writing about code, concepts, and the work behind getting better.":"نوشته‌هایی کوتاه و کاربردی درباره کدنویسی، مفاهیم و تلاش برای پیشرفت.","ALL NOTES":"همه یادداشت‌ها","BACKEND":"بک‌اند","JAVASCRIPT":"جاوااسکریپت","PROCESS":"فرایند","Search notes...":"جست‌وجو در یادداشت‌ها...","BACKEND / FUNDAMENTALS":"بک‌اند / مبانی","What actually happens in a backend":"در بک‌اند واقعاً چه اتفاقی می‌افتد","What actually happens in a backend?":"در بک‌اند واقعاً چه اتفاقی می‌افتد؟","A practical mental model for requests, business logic, databases, and responses — the pieces behind an API.":"نگاهی کاربردی به درخواست‌ها، منطق کسب‌وکار، پایگاه داده و پاسخ‌ها؛ اجزای اصلی یک API.","6 MIN READ · DRAFT NOTE":"۶ دقیقه مطالعه · پیش‌نویس","JAVASCRIPT / LEARNING":"جاوااسکریپت / یادگیری","JavaScript before frameworks":"جاوااسکریپت پیش از Frameworkها","Why variables, functions, arrays, objects, and asynchronous fundamentals matter before adding a framework.":"چرا پیش از استفاده از Framework باید متغیرها، توابع، آرایه‌ها، آبجکت‌ها و مفاهیم asynchronous را یاد گرفت؟","5 MIN READ · DRAFT NOTE":"۵ دقیقه مطالعه · پیش‌نویس","PROCESS / MINDSET":"فرایند / طرز فکر","Tutorials are a starting point":"آموزش‌ها فقط نقطه شروع‌اند","A simple loop for turning passive learning into skill: understand, rebuild from memory, change a requirement, and debug.":"یک چرخه ساده برای تبدیل یادگیری منفعل به مهارت: درک کن، از حافظه دوباره بساز، یک نیازمندی را تغییر بده و اشکال‌زدایی کن.","4 MIN READ · DRAFT NOTE":"۴ دقیقه مطالعه · پیش‌نویس","BACKEND / DATABASES":"بک‌اند / پایگاه داده","Database design is product design":"طراحی پایگاه داده، طراحی محصول است","How clear entities, relationships, constraints, and meaningful names make an application easier to evolve.":"چطور Entityها، ارتباط‌ها، محدودیت‌ها و نام‌گذاری درست، توسعه و تغییر یک برنامه را ساده‌تر می‌کنند؟","7 MIN READ · DRAFT NOTE":"۷ دقیقه مطالعه · پیش‌نویس","JAVASCRIPT / PRACTICE":"جاوااسکریپت / تمرین","Small JavaScript patterns that scale":"الگوهای کوچک و مقیاس‌پذیر JavaScript","Destructuring, spread syntax, array methods, and explicit type conversion in everyday application code.":"کاربرد Destructuring، Spread Syntax، متدهای آرایه و تبدیل صریح نوع داده در کد روزمره برنامه‌ها.","PROCESS / CAREER":"فرایند / مسیر شغلی","Build a portfolio, not a checklist":"Portfolio بساز، نه یک فهرست تیک‌زدنی","Why a few finished projects with clear trade-offs and documentation can teach more than dozens of copied demos.":"چرا چند پروژه کامل همراه با مستندات و توضیح تصمیم‌های فنی، از ده‌ها نمونه کپی‌شده ارزشمندترند؟","03 / Selected work":"۰۳ / پروژه‌های منتخب","Ideas becoming software.":"تبدیل ایده‌ها به نرم‌افزار","A workbench in progress. Each project is a chance to turn concepts into working software.":"این مجموعه در حال توسعه است؛ هر پروژه فرصتی برای تبدیل مفاهیم به نرم‌افزار واقعی است.","IN DEVELOPMENT":"در حال توسعه","LEARNING TRACK":"مسیر یادگیری","LEARNING REPOSITORY":"مخزن آموزشی","A C# Windows Forms desktop application using SQLite, built to practice application structure, data persistence, and reusable code organization.":"یک برنامه دسکتاپ با C# Windows Forms و SQLite برای تمرین ساختار برنامه، ذخیره‌سازی داده و سازمان‌دهی کدهای قابل استفاده مجدد.","A practical backend project built around REST API design, CRUD operations, relational data, validation, and a maintainable server structure.":"پروژه‌ای عملی در حوزه بک‌اند با تمرکز بر طراحی REST API، عملیات CRUD، داده‌های رابطه‌ای، اعتبارسنجی و ساختار قابل نگهداری سرور.","A structured JavaScript learning repository with exercises and practical projects that build toward backend development.":"مخزنی ساختاریافته برای یادگیری JavaScript شامل تمرین‌ها و پروژه‌های عملی در مسیر توسعه بک‌اند.","VIEW REPOSITORY ↗":"مشاهده مخزن ↗","Programming fundamentals":"مبانی برنامه‌نویسی","Project descriptions reflect current learning and development, not claims of production readiness.":"توضیحات پروژه‌ها وضعیت فعلی یادگیری و توسعه را نشان می‌دهند و به معنی آماده‌بودن برای محیط Production نیستند.","04 / The roadmap":"۰۴ / نقشه راه","From learning to building.":"از یادگیری تا ساختن","A practical path: understand the basics, build projects, improve them, and publish what I learn.":"مسیر عملی من: یادگیری مبانی، ساخت پروژه، بهبود آن‌ها و انتشار آموخته‌ها.","PHASE_01 / FOUNDATIONS":"مرحله ۰۱ / مبانی","Learn the core":"یادگیری مفاهیم اصلی","JavaScript fundamentals, clean code, Git, problem solving, and reading technical documentation.":"مبانی JavaScript، کدنویسی تمیز، Git، حل مسئله و مطالعه مستندات فنی.","PHASE_02 / BACKEND":"مرحله ۰۲ / بک‌اند","Work with data":"کار با داده‌ها","HTTP, REST APIs, SQL, validation, error handling, authentication concepts, and authorization.":"HTTP، REST API، زبان SQL، اعتبارسنجی، مدیریت خطا، مفاهیم Authentication و Authorization.","PHASE_03 / BUILD":"مرحله ۰۳ / ساخت","Ship real projects":"ساخت پروژه‌های واقعی","Design features, test edge cases, debug problems, write README files, and improve architecture.":"طراحی قابلیت‌ها، آزمایش حالت‌های خاص، رفع اشکال، نوشتن README و بهبود معماری.","PHASE_04 / PUBLISH":"مرحله ۰۴ / انتشار","Share the work":"انتشار دستاوردها","Deploy projects, collect feedback, document decisions, and build a portfolio that shows progress.":"Deploy کردن پروژه‌ها، دریافت بازخورد، مستندسازی تصمیم‌ها و ساخت Portfolio برای نمایش پیشرفت.","05 / Reference library":"۰۵ / کتابخانه منابع","Useful places to learn.":"منابع مفید برای یادگیری","A small collection of trusted documentation and learning resources I can return to while building.":"مجموعه‌ای از مستندات معتبر و منابع آموزشی که هنگام توسعه پروژه‌ها به آن‌ها مراجعه می‌کنم.","LANGUAGE / DOCS":"زبان / مستندات","JavaScript, browser APIs, HTML, CSS, and detailed examples.":"JavaScript، Browser APIها، HTML، CSS و مثال‌های کاربردی.","Explore JavaScript docs ":"مشاهده مستندات JavaScript ","WORKFLOW / VERSION CONTROL":"گردش کار / کنترل نسخه","Repositories, commits, branches, issues, and publishing projects.":"Repositoryها، Commitها، Branchها، Issueها و انتشار پروژه‌ها.","Explore GitHub docs ":"مشاهده مستندات GitHub ","SERVER / ARCHITECTURE":"سرور / معماری","Learn about the JavaScript runtime, modules, file systems, and HTTP servers.":"با Runtime جاوااسکریپت، Moduleها، سیستم فایل و HTTP Server آشنا شو.","Explore Node.js learning ":"یادگیری Node.js ","06 / Visitor corner":"۰۶ / بخش بازدیدکنندگان","Leave a little footprint.":"رد کوچکی از خودت به‌جا بگذار","A tiny interactive profile card for visitors. This is a front-end demo, not a real account system.":"یک کارت پروفایل تعاملی ساده برای بازدیدکنندگان؛ این فقط یک نمونه Front-end است و سیستم حساب کاربری واقعی نیست.","THE LEARNING COMMUNITY":"جامعه یادگیری","Every developer starts somewhere.":"هر توسعه‌دهنده‌ای از جایی شروع می‌کند.","A small corner for developers who enjoy learning openly, sharing experiments, and building useful things together.":"گوشه‌ای برای توسعه‌دهندگانی که به یادگیری آشکار، اشتراک‌گذاری تجربه‌ها و ساختن چیزهای کاربردی علاقه دارند.","Create a local visitor badge":"ساخت نشان بازدیدکننده محلی","Save your display name on this device":"ذخیره نام نمایشی روی این دستگاه","No password or sensitive details needed":"بدون نیاز به رمز عبور یا اطلاعات حساس","Visitor profile":"پروفایل بازدیدکننده","LOCAL DEMO / NO ACCOUNT CREATED":"دموی محلی / بدون ساخت حساب","Choose a display name":"یک نام نمایشی انتخاب کن","e.g. CodeExplorer":"مثلاً CodeExplorer","Create my visitor badge":"ساخت نشان بازدیدکننده","Your display name is saved only in this browser using local storage. It is not sent to VYRO or shared with other visitors. A real signup with accounts, passwords, and shared profiles requires a backend or authentication service.":"نام نمایشی فقط با استفاده از Local Storage در همین مرورگر ذخیره می‌شود و برای VYRO ارسال یا با بازدیدکنندگان دیگر به‌اشتراک گذاشته نمی‌شود. ساخت سیستم ثبت‌نام واقعی با حساب کاربری و رمز عبور به Backend یا سرویس Authentication نیاز دارد.","07 / Current chapter":"۰۷ / فصل فعلی","What I'm focused on.":"تمرکز فعلی من","The priorities behind the work — practical skills first, steady progress over shortcuts.":"اولویت‌های من در این مسیر؛ مهارت عملی و پیشرفت پیوسته مهم‌تر از میان‌بُرهاست.","Learning backend step by step":"یادگیری مرحله‌به‌مرحله بک‌اند","Building backend applications with Node.js, Express, PostgreSQL, and Prisma while strengthening JavaScript fundamentals.":"ساخت برنامه‌های بک‌اند با Node.js، Express، PostgreSQL و Prisma و هم‌زمان تقویت مبانی JavaScript.","Making projects more real":"واقعی‌تر کردن پروژه‌ها","Designing REST endpoints, working with relational data, validating input, debugging, and documenting projects.":"طراحی REST Endpointها، کار با داده‌های رابطه‌ای، اعتبارسنجی ورودی، اشکال‌زدایی و مستندسازی پروژه‌ها.","Improving English":"تقویت زبان انگلیسی","Improving technical English and communication to work confidently with documentation and developer communities.":"تقویت زبان انگلیسی تخصصی و مهارت ارتباطی برای کار مطمئن‌تر با مستندات و جامعه توسعه‌دهندگان.","08 / Visual playground":"۰۸ / فضای بصری","inspiration.":"الهام.","A visual corner for the tools, spaces, and details that make building software interesting.":"گوشه‌ای تصویری برای ابزارها، فضاها و جزئیاتی که ساخت نرم‌افزار را جذاب می‌کنند.","Open coding inspiration video":"باز کردن ویدئوی الهام‌بخش برنامه‌نویسی","A creative laptop workspace":"فضای کاری خلاقانه با لپ‌تاپ","FOCUS MODE / 01":"حالت تمرکز / ۰۱","Stay curious.":"کنجکاو بمان.","Keep building.":"به ساختن ادامه بده.","Take a breath, find the next small problem, and turn it into something real.":"کمی مکث کن، مسئله کوچک بعدی را پیدا کن و آن را به چیزی واقعی تبدیل کن.","View circuit board image":"نمایش تصویر برد الکترونیکی","Circuit board close-up":"نمای نزدیک برد الکترونیکی","TECH DETAILS":"جزئیات فناوری","View coding image":"نمایش تصویر کدنویسی","Code on a monitor":"کد روی نمایشگر","THE CRAFT":"هنر ساختن","View workspace image":"نمایش تصویر فضای کار","Developer workspace":"فضای کاری توسعه‌دهنده","WORKSPACE":"فضای کار","View study image":"نمایش تصویر مطالعه","Notebook and study materials":"دفتر یادداشت و ابزارهای مطالعه","LEARNING":"یادگیری","EXTERNAL VISUALS · VIDEO PLAYER LOADS ONLY WHEN YOU CHOOSE":"تصاویر خارجی · پخش ویدئو فقط با انتخاب شما بارگذاری می‌شود","09 / Get in touch":"۰۹ / ارتباط با من","Good things start":"اتفاق‌های خوب شروع می‌شوند","with a conversation.":"با یک گفت‌وگو.","Interested in backend engineering, open-source projects, or building something useful? Connect through my developer profiles.":"اگر به مهندسی بک‌اند، پروژه‌های متن‌باز یا ساخت محصولی کاربردی علاقه‌مندی، از طریق پروفایل‌های توسعه‌دهندگی من در ارتباط باش.","Explore GitHub ↗":"مشاهده GitHub ↗","GITHUB / @VEXORA-VYRO":"گیت‌هاب / @VEXORA-VYRO","INSTAGRAM / @VEXORA.VYRO":"اینستاگرام / @VEXORA.VYRO","TELEGRAM / @VEXORAVYRO":"تلگرام / @VEXORAVYRO","THINK. CODE. CREATE.":"فکر کن. کدنویسی کن. خلق کن.","STATIC SITE · HTML / CSS / JS":"وب‌سایت استاتیک · HTML / CSS / JS","BACK TO TOP ↑":"بازگشت به بالا ↑","No notes match that search yet.":"یادداشتی با این جست‌وجو پیدا نشد.","Welcome back, ":"خوش برگشتی، ",". Your local visitor badge is ready.":". نشان بازدیدکننده محلی تو آماده است.","Badge created for ":"نشان بازدیدکننده برای ",". This profile exists only in this browser.":". این پروفایل فقط در همین مرورگر وجود دارد.","Toggle light and dark theme":"تغییر پوسته روشن و تاریک","Toggle theme":"تغییر پوسته","Open menu":"باز کردن منو"};

// Language engine: Persian is the first-visit default; later choices are remembered.
const LANGUAGE_STORAGE_KEY = 'vyro-language-v2';
let currentLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY) || 'fa';
const languageSwitch = document.getElementById('languageSwitch');
const translationEntries = Object.entries(translations)
  .map(([source, target]) => [source.trim(), target.trim()])
  .filter(([source]) => source.length > 0)
  .sort((a, b) => b[0].length - a[0].length);

function translateTextNode(node, language = currentLanguage) {
  if (!node || !node.parentElement) return;
  if (node.parentElement.closest('script,style,code,pre,.brand-wordmark')) return;
  if (node.__vyroOriginalText === undefined) node.__vyroOriginalText = node.nodeValue;
  const original = node.__vyroOriginalText;
  if (!original.trim()) return;
  if (language === 'en') {
    node.nodeValue = original;
    return;
  }
  let translated = original;
  for (const [source, target] of translationEntries) {
    if (translated.includes(source)) translated = translated.split(source).join(target);
  }
  node.nodeValue = translated;
}

function translateAttributes(root, language = currentLanguage) {
  const selector = '[placeholder],[aria-label],[alt],[title]';
  const elements = [];
  if (root.nodeType === Node.ELEMENT_NODE && root.matches(selector)) elements.push(root);
  if (root.querySelectorAll) elements.push(...root.querySelectorAll(selector));
  for (const element of elements) {
    for (const attribute of ['placeholder', 'aria-label', 'alt', 'title']) {
      if (!element.hasAttribute(attribute)) continue;
      const storageKey = 'vyroOriginal' + attribute.replace(/(^|-)([a-z])/g, (_, __, letter) => letter.toUpperCase());
      if (element.dataset[storageKey] === undefined) element.dataset[storageKey] = element.getAttribute(attribute);
      const original = element.dataset[storageKey];
      element.setAttribute(attribute, language === 'fa' ? (translations[original] || original) : original);
    }
  }
}

function translatePage(language = currentLanguage) {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) translateTextNode(node, language);
  translateAttributes(document.body, language);
}

function setLanguage(language) {
  currentLanguage = language === 'en' ? 'en' : 'fa';
  const isPersian = currentLanguage === 'fa';
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = isPersian ? 'rtl' : 'ltr';
  document.body.classList.toggle('rtl', isPersian);
  translatePage(currentLanguage);
  languageSwitch.querySelectorAll('[data-language]').forEach(button => {
    const active = button.dataset.language === currentLanguage;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  document.title = isPersian
    ? 'VYRO — VEXORA | فکر کن. کدنویسی کن. خلق کن.'
    : 'VYRO — VEXORA | Think. Code. Create.';
  localStorage.setItem(LANGUAGE_STORAGE_KEY, currentLanguage);
}

languageSwitch.addEventListener('click', event => {
  const button = event.target.closest('[data-language]');
  if (button) setLanguage(button.dataset.language);
});
setLanguage(currentLanguage);

// Translate content added later by interactive components as well.
const languageObserver = new MutationObserver(records => {
  for (const record of records) {
    for (const addedNode of record.addedNodes) {
      if (addedNode.nodeType === Node.TEXT_NODE) translateTextNode(addedNode);
      else if (addedNode.nodeType === Node.ELEMENT_NODE) {
        const walker = document.createTreeWalker(addedNode, NodeFilter.SHOW_TEXT);
        let child;
        while ((child = walker.nextNode())) translateTextNode(child);
        translateAttributes(addedNode);
      }
    }
  }
});
languageObserver.observe(document.body, { childList: true, subtree: true });

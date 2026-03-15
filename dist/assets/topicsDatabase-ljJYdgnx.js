const n={PENDING:"pending",APPROVED:"approved",REJECTED:"rejected",DRAFT:"draft"},p="devtalk_topics_database",u="devtalk_replies_database",y=()=>{try{const e=localStorage.getItem(p);if(e)return JSON.parse(e);const r=[{id:1001,title:"كيف أبدأ تعلم البرمجة؟",content:`مرحباً، [color:#6366f1]أنا مبتدئ[/color] وأريد أن أبدأ في تعلم البرمجة.

[title]ما هي أفضل لغة برمجة للبدء؟[/title]

[size:18]للمبتدئين، أنصح بـ:[/size]

[color:#10b981]بايثون (Python)[/color] - سهلة التعلم ومطلوبة جداً
[color:#f59e0b]جافاسكريبت (JavaScript)[/color] - مثالية لتطوير الويب
[color:#ef4444]روبي (Ruby)[/color] - بسيطة وممتعة

[subtitle]الموارد التعليمية[/subtitle]

[link:https://freeCodeCamp.org]freeCodeCamp[/link] - مجاني وممتاز
[link:https://Coursera.org]Coursera[/link] - دورات متعددة

أكون لكم شكراً جداً على المساعدة!`,categoryId:1,authorId:2,views:150,likes:12,isPinned:!1,isLocked:!1,status:n.PENDING,createdAt:"2024-03-07T10:30:00Z",updatedAt:"2024-03-07T10:30:00Z",replyCount:3},{id:1002,title:"مشكلة في تثبيت Node.js",content:`[title]أواجه مشكلة عند تثبيت Node.js[/title] على نظام Windows.

[size:16]رسالة الخطأ:[/size]

[code]Error: ENOENT: no such file or directory[/code]

[color:#ef4444]هل هناك حل لهذه المشكلة؟[/color]

[subtitle]الحل المقترح[/subtitle]

[color:#10b981]1.[/color] تأكد من تشغيل cmd كمسؤول
[color:#10b981]2.[/color] امسح الـ cache: [code]npm cache clean --force[/code]
[color:#10b981]3.[/color] أعد تثبيت Node.js

[image:https://nodejs.org/static/images/logo.svg]شعار Node.js[alt:Node.js Logo]

أرجو المساعدة!`,categoryId:2,authorId:3,views:85,likes:5,isPinned:!1,isLocked:!1,status:n.PENDING,createdAt:"2024-03-08T08:15:00Z",updatedAt:"2024-03-08T08:15:00Z",replyCount:1},{id:1003,title:"ما أفضل إطار عمل لتطوير المواقع؟",content:`[title]أنا أعرف HTML و CSS و JavaScript[/title]. أريد أن أتعلم إطار عمل لتطوير المواقع.

[size:20]ما هو الأفضل:[/size]

[color:#61dafb]React[/color] - من فيسبوك، شعبية جداً
[color:#42b883]Vue[/color] - سهل التعلم ومرن
[color:#dd0031]Angular[/color] - من جوجل، قوي ومتكامل

[subtitle]مقارنة سريعة[/subtitle]

[code]React:[/code] [color:#10b981]مرن، مكتبات كبيرة، JSX[/color]
[code]Vue:[/code] [color:#10b981]سهل، توثيق ممتاز، Vuex[/color]
[code]Angular:[/code] [color:#f59e0b]متكامل، TypeScript، DI[/color]

[image:https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1200px-React-icon.svg.png]مثال على مكون React[alt:React Component][desc:مثال لمكون React]

شكراً مقدماً للنصائح!`,categoryId:1,authorId:4,views:200,likes:18,isPinned:!1,isLocked:!1,status:n.PENDING,createdAt:"2024-03-08T11:00:00Z",updatedAt:"2024-03-08T11:00:00Z",replyCount:5}];return localStorage.setItem(p,JSON.stringify(r)),r}catch(e){return console.error("خطأ في تهيئة قاعدة بيانات المواضيع:",e),[]}},l=e=>{try{localStorage.setItem(p,JSON.stringify(e))}catch(r){console.error("خطأ في حفظ المواضيع:",r)}},i=()=>y(),f=()=>i().filter(r=>r.status===n.APPROVED),A=()=>i().filter(r=>r.status===n.PENDING),h=e=>i().find(s=>s.id===parseInt(e))||null,D=(e,r,s=!1)=>{try{const{title:t,content:o,categoryId:c}=e;if(!t||!o||!c)return{success:!1,error:"يرجى ملء جميع الحقول المطلوبة"};const a=i(),d={id:Date.now(),title:t,content:o,categoryId:parseInt(c),authorId:r,views:0,likes:0,isPinned:!1,isLocked:!1,status:s?n.PENDING:n.APPROVED,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),replyCount:0};return a.push(d),l(a),{success:!0,topic:d,message:s?"تم إنشاء موضوعك بنجاح! بانتظار موافقة المدير للنشر":"تم نشر موضوعك بنجاح!"}}catch(t){return console.error("خطأ في إنشاء الموضوع:",t),{success:!1,error:"حدث خطأ أثناء إنشاء الموضوع"}}},m=(e,r,s)=>{try{const t=i(),o=t.findIndex(c=>c.id===e);return o===-1?{success:!1,error:"الموضوع غير موجود"}:Object.values(n).includes(r)?(t[o].status=r,t[o].updatedAt=new Date().toISOString(),t[o].approvedBy=s,t[o].approvedAt=new Date().toISOString(),l(t),{success:!0,message:r===n.APPROVED?"تم اعتماد الموضوع بنجاح":"تم رفض الموضوع"}):{success:!1,error:"حالة غير صالحة"}}catch(t){return console.error("خطأ في تحديث حالة الموضوع:",t),{success:!1,error:"حدث خطأ في تحديث الحالة"}}},k=(e,r)=>{try{const s=i(),t=s.findIndex(o=>o.id===parseInt(e));return t===-1?{success:!1,error:"الموضوع غير موجود"}:(s[t]={...s[t],...r,updatedAt:new Date().toISOString()},l(s),{success:!0,topic:s[t]})}catch(s){return console.error("خطأ في تحديث الموضوع:",s),{success:!1,error:"حدث خطأ في تحديث الموضوع"}}},N=e=>{try{const r=i(),s=r.filter(c=>c.id!==parseInt(e));if(s.length===r.length)return{success:!1,error:"الموضوع غير موجود"};l(s);const o=g().filter(c=>c.topicId!==parseInt(e));return I(o),{success:!0,message:"تم حذف الموضوع بنجاح"}}catch(r){return console.error("خطأ في حذف الموضوع:",r),{success:!1,error:"حدث خطأ في حذف الموضوع"}}},P=(e,r)=>{try{const s=i(),t=s.findIndex(c=>c.id===parseInt(e));if(t===-1)return{success:!1,error:"الموضوع غير موجود"};const o=[...s];return r?o[t]={...o[t],likes:(o[t].likes||0)+1}:o[t]={...o[t],likes:Math.max(0,(o[t].likes||1)-1)},l(o),{success:!0,likes:o[t].likes}}catch(s){return console.error("خطأ في التبديل الإعجاب:",s),{success:!1,error:"حدث خطأ في التبديل الإعجاب"}}},R=e=>f().filter(s=>s.categoryId===parseInt(e)).sort((s,t)=>new Date(t.updatedAt)-new Date(s.updatedAt)),b=(e=10)=>[...f()].sort((s,t)=>new Date(t.updatedAt)-new Date(s.updatedAt)).slice(0,e),w=(e=5)=>[...f()].sort((s,t)=>t.views-s.views).slice(0,e),T=()=>{try{const e=localStorage.getItem(u);return e?JSON.parse(e):(localStorage.setItem(u,JSON.stringify([])),[])}catch(e){return console.error("خطأ في تهيئة قاعدة بيانات الردود:",e),[]}},I=e=>{try{localStorage.setItem(u,JSON.stringify(e))}catch(r){console.error("خطأ في حفظ الردود:",r)}},g=()=>T(),O=e=>g().filter(s=>s.topicId===parseInt(e)),E=(e,r)=>{try{const{content:s,topicId:t}=e;if(!s||!t)return{success:!1,error:"يرجى كتابة محتوى الرد"};const o=g(),c=i(),a=c.findIndex(S=>S.id===parseInt(t));if(a===-1)return{success:!1,error:"الموضوع غير موجود"};const d={id:Date.now(),topicId:parseInt(t),content:s,authorId:r,likes:0,isBestAnswer:!1,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};return o.push(d),I(o),c[a].replyCount=(c[a].replyCount||0)+1,c[a].updatedAt=new Date().toISOString(),l(c),{success:!0,reply:d,message:"تم إضافة ردك بنجاح"}}catch(s){return console.error("خطأ في إضافة الرد:",s),{success:!1,error:"حدث خطأ أثناء إضافة الرد"}}},v=e=>e==="admin"||e==="moderator";export{n as T,w as a,R as b,v as c,D as d,h as e,O as f,b as g,N as h,y as i,E as j,A as k,m as l,P as t,k as u};

const i=[{id:1,name:"تطوير الويب",slug:"web-development",description:"مناقشات حول HTML, CSS, JavaScript, React, Vue, Angular وغيرها من تقنيات الويب",icon:"Globe",color:"#4F46E5",topicsCount:156,postsCount:1243,lastActivity:"2024-03-05T10:30:00Z"},{id:2,name:"تطوير التطبيقات",slug:"app-development",description:"تطوير تطبيقات الهاتف المحمول باستخدام React Native, Flutter, Swift, Kotlin",icon:"Smartphone",color:"#10B981",topicsCount:89,postsCount:567,lastActivity:"2024-03-05T09:15:00Z"},{id:3,name:"الذكاء الاصطناعي",slug:"ai-ml",description:"تعلم الآلة، معالجة اللغة الطبيعية، الشبكات العصبية والذكاء الاصطناعي",icon:"Brain",color:"#F59E0B",topicsCount:67,postsCount:432,lastActivity:"2024-03-04T16:45:00Z"},{id:4,name:"قواعد البيانات",slug:"databases",description:"MySQL, PostgreSQL, MongoDB, Redis وغيرها من أنظمة قواعد البيانات",icon:"Database",color:"#EF4444",topicsCount:45,postsCount:289,lastActivity:"2024-03-04T14:20:00Z"},{id:5,name:"أمن المعلومات",slug:"security",description:"أمان التطبيقات، الاختراق الأخلاقي، تشفير البيانات والحماية",icon:"Shield",color:"#8B5CF6",topicsCount:34,postsCount:198,lastActivity:"2024-03-03T11:00:00Z"},{id:6,name:"المهارات العامة",slug:"general",description:"محادثات عامة، نصائح مهنية، فرص عمل وأخبار تقنية",icon:"MessageCircle",color:"#EC4899",topicsCount:123,postsCount:876,lastActivity:"2024-03-05T08:30:00Z"}],o=[{id:1,name:"أحمد محمد",email:"ahmed@example.com",avatar:"https://api.dicebear.com/7.x/avataaars/svg?seed=ahmed",role:"user",bio:"مطور ويب شغوف بتعلم التقنيات الحديثة",joinedAt:"2024-01-15",topicsCount:12,repliesCount:45,likesReceived:128,isOnline:!0},{id:2,name:"سارة أحمد",email:"sarah@example.com",avatar:"https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",role:"admin",bio:"مديرة المنتدى والمطور الرئيسي",joinedAt:"2023-06-10",topicsCount:25,repliesCount:156,likesReceived:342,isOnline:!0},{id:3,name:"محمد خالد",email:"mohamed@example.com",avatar:"https://api.dicebear.com/7.x/avataaars/svg?seed=mohamed",role:"moderator",bio:"مطور Full Stack مهتم بالـ DevOps",joinedAt:"2023-09-20",topicsCount:18,repliesCount:89,likesReceived:215,isOnline:!1},{id:4,name:"فاطمة علي",email:"fatima@example.com",avatar:"https://api.dicebear.com/7.x/avataaars/svg?seed=fatima",role:"user",bio:"مصممة UI/UX تتحول لتطوير الواجهات",joinedAt:"2024-02-01",topicsCount:8,repliesCount:34,likesReceived:76,isOnline:!0},{id:5,name:"علي حسن",email:"ali@example.com",avatar:"https://api.dicebear.com/7.x/avataaars/svg?seed=ali",role:"user",bio:"مطور تطبيقات React Native",joinedAt:"2024-01-28",topicsCount:5,repliesCount:22,likesReceived:45,isOnline:!1}],s=[{id:1,title:"كيف أبدأ تعلم React في 2024؟",slug:"how-to-learn-react-2024",content:`مرحباً everyone! 👋 

أريد أن أبدأ تعلم React وأود أن أعرف منكم أفضل الموارد والطريقة المثلى للبدء.

ما هي النصائح التي يمكنكم تقديمها لمبتدئ مثلي؟

شكراً مقدماً! 🙏`,categoryId:1,authorId:1,views:1234,likes:45,isPinned:!0,isLocked:!1,createdAt:"2024-03-01T10:00:00Z",updatedAt:"2024-03-05T10:30:00Z",replyCount:12},{id:2,title:"مقارنة بين Next.js و Remix - أيهما تختار؟",slug:"nextjs-vs-remix-comparison",content:`السلام عليكم ورحمة الله,

أفكر في بناء تطبيق ويب جديد وأنا متردد بين Next.js و Remix.

ما هي تجاربكم مع كلا الإطارين؟

ما هي المميزات والعيوب لكل منهما؟`,categoryId:1,authorId:3,views:856,likes:32,isPinned:!1,isLocked:!1,createdAt:"2024-03-03T14:20:00Z",updatedAt:"2024-03-04T16:45:00Z",replyCount:8},{id:3,title:" أفضل مكتبات إدارة الحالة في React",slug:"best-react-state-management",content:`ما هي أفضل مكتبات إدارة الحالة في React برأيكم؟

أنا أستخدم Redux حالياً لكن أسمع كثيراً عن:
- Zustand
- Jotai
- Recoil
- React Query

ما رأيكم؟`,categoryId:1,authorId:4,views:678,likes:28,isPinned:!1,isLocked:!1,createdAt:"2024-03-04T09:15:00Z",updatedAt:"2024-03-04T12:30:00Z",replyCount:6},{id:4,title:"تجربتي مع Flutter - هل يستحق؟",slug:"flutter-experience-worth-it",content:`السلام عليكم,

أنا مطور iOS وأفكر في تعلم Flutter لتطوير تطبيقات متعددة المنصات.

ما هي تجاربكم مع Flutter؟

هل هو جاهز للاستخدام في المشاريع الإنتاجية؟`,categoryId:2,authorId:5,views:432,likes:18,isPinned:!1,isLocked:!1,createdAt:"2024-03-02T11:00:00Z",updatedAt:"2024-03-03T15:20:00Z",replyCount:5},{id:5,title:"مقدمة في ChatGPT API وكيفية استخدامها",slug:"chatgpt-api-introduction",content:`في هذا الموضوع سأشارك معكم تجربتي في استخدام ChatGPT API.

كيف يمكنكم دمج الذكاء الاصطناعي في تطبيقاتكم؟`,categoryId:3,authorId:2,views:1567,likes:67,isPinned:!0,isLocked:!1,createdAt:"2024-02-28T08:00:00Z",updatedAt:"2024-03-05T09:00:00Z",replyCount:15},{id:6,title:"كيف تحمي تطبيقاتك من هجمات XSS؟",slug:"protect-apps-from-xss",content:`السلام عليكم,

أود أن أشارك معكم بعض النصائح لحماية تطبيقات الويب من هجمات XSS.

ما هي أفضل الممارسات التي تتبعونها؟`,categoryId:5,authorId:3,views:345,likes:22,isPinned:!1,isLocked:!1,createdAt:"2024-03-04T16:30:00Z",updatedAt:"2024-03-04T18:00:00Z",replyCount:4},{id:7,title:"هل من المفيد الحصول على شهادات في مجال البرمجة؟",slug:"programming-certifications-worth-it",content:`مرحباً,

أنا أتساءل هل الشهادات في مجال البرمجة تستحق العناء؟

أم أن الخبرة العملية أهم؟

ما رأيكم؟`,categoryId:6,authorId:1,views:789,likes:35,isPinned:!1,isLocked:!1,createdAt:"2024-03-03T10:45:00Z",updatedAt:"2024-03-04T14:20:00Z",replyCount:10},{id:8,title:"أفضل أدوات PostgreSQL لإدارة قواعد البيانات",slug:"best-postgresql-management-tools",content:`ما هي أفضل الأدوات التي تستخدمونها لإدارة قواعد بيانات PostgreSQL؟

أستخدم pgAdmin حالياً pero busco alternativas.

شكراً!`,categoryId:4,authorId:4,views:234,likes:12,isPinned:!1,isLocked:!1,createdAt:"2024-03-05T07:00:00Z",updatedAt:"2024-03-05T08:30:00Z",replyCount:3}],n=t=>i.find(e=>e.id===parseInt(t)),r=t=>s.filter(e=>e.categoryId===parseInt(t)).sort((e,a)=>new Date(a.updatedAt)-new Date(e.updatedAt)),d={totalUsers:1250,totalTopics:514,totalReplies:3605,onlineUsers:45};export{r as a,i as c,d as f,n as g,s as t,o as u};

/**
 * ============================================
 * البيانات الوهمية - Mock Data
 * ============================================
 * هذا الملف يحتوي على بيانات وهمية للاختبار
 * تشمل: الفئات، المستخدمين، المواضيع، والردود
 */

// ============================================
// بيانات الفئات الوهمية
// ============================================
export const categories = [
  {
    id: 1,
    name: 'تطوير الويب',                    // اسم الفئة
    slug: 'web-development',                // الرابط المختصر (slug)
    description: 'مناقشات حول HTML, CSS, JavaScript, React, Vue, Angular وغيرها من تقنيات الويب',
    icon: 'Globe',                          // أيقونة الفئة
    color: '#4F46E5',                       // لون الفئة
    topicsCount: 156,                      // عدد المواضيع
    postsCount: 1243,                      // عدد المساهمات
    lastActivity: '2024-03-05T10:30:00Z'   // آخر نشاط
  },
  {
    id: 2,
    name: 'تطوير التطبيقات',
    slug: 'app-development',
    description: 'تطوير تطبيقات الهاتف المحمول باستخدام React Native, Flutter, Swift, Kotlin',
    icon: 'Smartphone',
    color: '#10B981',
    topicsCount: 89,
    postsCount: 567,
    lastActivity: '2024-03-05T09:15:00Z'
  },
  {
    id: 3,
    name: 'الذكاء الاصطناعي',
    slug: 'ai-ml',
    description: 'تعلم الآلة، معالجة اللغة الطبيعية، الشبكات العصبية والذكاء الاصطناعي',
    icon: 'Brain',
    color: '#F59E0B',
    topicsCount: 67,
    postsCount: 432,
    lastActivity: '2024-03-04T16:45:00Z'
  },
  {
    id: 4,
    name: 'قواعد البيانات',
    slug: 'databases',
    description: 'MySQL, PostgreSQL, MongoDB, Redis وغيرها من أنظمة قواعد البيانات',
    icon: 'Database',
    color: '#EF4444',
    topicsCount: 45,
    postsCount: 289,
    lastActivity: '2024-03-04T14:20:00Z'
  },
  {
    id: 5,
    name: 'أمن المعلومات',
    slug: 'security',
    description: 'أمان التطبيقات، الاختراق الأخلاقي، تشفير البيانات والحماية',
    icon: 'Shield',
    color: '#8B5CF6',
    topicsCount: 34,
    postsCount: 198,
    lastActivity: '2024-03-03T11:00:00Z'
  },
  {
    id: 6,
    name: 'المهارات العامة',
    slug: 'general',
    description: 'محادثات عامة، نصائح مهنية، فرص عمل وأخبار تقنية',
    icon: 'MessageCircle',
    color: '#EC4899',
    topicsCount: 123,
    postsCount: 876,
    lastActivity: '2024-03-05T08:30:00Z'
  }
]

// ============================================
// بيانات المستخدمين الوهمية
// ============================================
export const users = [
  {
    id: 1,
    name: 'أحمد محمد',
    email: 'ahmed@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ahmed',
    role: 'user',                           // دور المستخدم: user, admin, moderator
    bio: 'مطور ويب شغوف بتعلم التقنيات الحديثة',
    joinedAt: '2024-01-15',                // تاريخ التسجيل
    topicsCount: 12,                       // عدد المواضيع المنشأة
    repliesCount: 45,                      // عدد الردود
    likesReceived: 128,                    // عدد الإعجابات المستلمة
    isOnline: true                          // حالة الاتصال
  },
  {
    id: 2,
    name: 'سارة أحمد',
    email: 'sarah@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
    role: 'admin',                          // المدير
    bio: 'مديرة المنتدى والمطور الرئيسي',
    joinedAt: '2023-06-10',
    topicsCount: 25,
    repliesCount: 156,
    likesReceived: 342,
    isOnline: true
  },
  {
    id: 3,
    name: 'محمد خالد',
    email: 'mohamed@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mohamed',
    role: 'moderator',                      // المشرف
    bio: 'مطور Full Stack مهتم بالـ DevOps',
    joinedAt: '2023-09-20',
    topicsCount: 18,
    repliesCount: 89,
    likesReceived: 215,
    isOnline: false
  },
  {
    id: 4,
    name: 'فاطمة علي',
    email: 'fatima@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=fatima',
    role: 'user',
    bio: 'مصممة UI/UX تتحول لتطوير الواجهات',
    joinedAt: '2024-02-01',
    topicsCount: 8,
    repliesCount: 34,
    likesReceived: 76,
    isOnline: true
  },
  {
    id: 5,
    name: 'علي حسن',
    email: 'ali@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ali',
    role: 'user',
    bio: 'مطور تطبيقات React Native',
    joinedAt: '2024-01-28',
    topicsCount: 5,
    repliesCount: 22,
    likesReceived: 45,
    isOnline: false
  }
]

// ============================================
// بيانات المواضيع الوهمية
// ============================================
export const topics = [
  {
    id: 1,
    title: 'كيف أبدأ تعلم React في 2024؟',
    slug: 'how-to-learn-react-2024',
    content: `مرحباً everyone! 👋 

أريد أن أبدأ تعلم React وأود أن أعرف منكم أفضل الموارد والطريقة المثلى للبدء.

ما هي النصائح التي يمكنكم تقديمها لمبتدئ مثلي؟

شكراً مقدماً! 🙏`,
    categoryId: 1,                          // معرف الفئة
    authorId: 1,                            // معرف الكاتب
    views: 1234,                            // عدد المشاهدات
    likes: 45,                              // عدد الإعجابات
    isPinned: true,                         // هل الموضوع مثبت
    isLocked: false,                        // هل الموضوع مقفل
    createdAt: '2024-03-01T10:00:00Z',     // تاريخ الإنشاء
    updatedAt: '2024-03-05T10:30:00Z',     // تاريخ التحديث
    replyCount: 12                          // عدد الردود
  },
  {
    id: 2,
    title: 'مقارنة بين Next.js و Remix - أيهما تختار؟',
    slug: 'nextjs-vs-remix-comparison',
    content: `السلام عليكم ورحمة الله,

أفكر في بناء تطبيق ويب جديد وأنا متردد بين Next.js و Remix.

ما هي تجاربكم مع كلا الإطارين؟

ما هي المميزات والعيوب لكل منهما؟`,
    categoryId: 1,
    authorId: 3,
    views: 856,
    likes: 32,
    isPinned: false,
    isLocked: false,
    createdAt: '2024-03-03T14:20:00Z',
    updatedAt: '2024-03-04T16:45:00Z',
    replyCount: 8
  },
  {
    id: 3,
    title: ' أفضل مكتبات إدارة الحالة في React',
    slug: 'best-react-state-management',
    content: `ما هي أفضل مكتبات إدارة الحالة في React برأيكم؟

أنا أستخدم Redux حالياً لكن أسمع كثيراً عن:
- Zustand
- Jotai
- Recoil
- React Query

ما رأيكم؟`,
    categoryId: 1,
    authorId: 4,
    views: 678,
    likes: 28,
    isPinned: false,
    isLocked: false,
    createdAt: '2024-03-04T09:15:00Z',
    updatedAt: '2024-03-04T12:30:00Z',
    replyCount: 6
  },
  {
    id: 4,
    title: 'تجربتي مع Flutter - هل يستحق؟',
    slug: 'flutter-experience-worth-it',
    content: `السلام عليكم,

أنا مطور iOS وأفكر في تعلم Flutter لتطوير تطبيقات متعددة المنصات.

ما هي تجاربكم مع Flutter؟

هل هو جاهز للاستخدام في المشاريع الإنتاجية؟`,
    categoryId: 2,
    authorId: 5,
    views: 432,
    likes: 18,
    isPinned: false,
    isLocked: false,
    createdAt: '2024-03-02T11:00:00Z',
    updatedAt: '2024-03-03T15:20:00Z',
    replyCount: 5
  },
  {
    id: 5,
    title: 'مقدمة في ChatGPT API وكيفية استخدامها',
    slug: 'chatgpt-api-introduction',
    content: `في هذا الموضوع سأشارك معكم تجربتي في استخدام ChatGPT API.

كيف يمكنكم دمج الذكاء الاصطناعي في تطبيقاتكم؟`,
    categoryId: 3,
    authorId: 2,
    views: 1567,
    likes: 67,
    isPinned: true,
    isLocked: false,
    createdAt: '2024-02-28T08:00:00Z',
    updatedAt: '2024-03-05T09:00:00Z',
    replyCount: 15
  },
  {
    id: 6,
    title: 'كيف تحمي تطبيقاتك من هجمات XSS؟',
    slug: 'protect-apps-from-xss',
    content: `السلام عليكم,

أود أن أشارك معكم بعض النصائح لحماية تطبيقات الويب من هجمات XSS.

ما هي أفضل الممارسات التي تتبعونها؟`,
    categoryId: 5,
    authorId: 3,
    views: 345,
    likes: 22,
    isPinned: false,
    isLocked: false,
    createdAt: '2024-03-04T16:30:00Z',
    updatedAt: '2024-03-04T18:00:00Z',
    replyCount: 4
  },
  {
    id: 7,
    title: 'هل من المفيد الحصول على شهادات في مجال البرمجة؟',
    slug: 'programming-certifications-worth-it',
    content: `مرحباً,

أنا أتساءل هل الشهادات في مجال البرمجة تستحق العناء؟

أم أن الخبرة العملية أهم؟

ما رأيكم؟`,
    categoryId: 6,
    authorId: 1,
    views: 789,
    likes: 35,
    isPinned: false,
    isLocked: false,
    createdAt: '2024-03-03T10:45:00Z',
    updatedAt: '2024-03-04T14:20:00Z',
    replyCount: 10
  },
  {
    id: 8,
    title: 'أفضل أدوات PostgreSQL لإدارة قواعد البيانات',
    slug: 'best-postgresql-management-tools',
    content: `ما هي أفضل الأدوات التي تستخدمونها لإدارة قواعد بيانات PostgreSQL؟

أستخدم pgAdmin حالياً pero busco alternativas.

شكراً!`,
    categoryId: 4,
    authorId: 4,
    views: 234,
    likes: 12,
    isPinned: false,
    isLocked: false,
    createdAt: '2024-03-05T07:00:00Z',
    updatedAt: '2024-03-05T08:30:00Z',
    replyCount: 3
  }
]

// ============================================
// بيانات الردود الوهمية
// ============================================
export const replies = [
  {
    id: 1,
    topicId: 1,                              // معرف الموضوع
    content: `مرحباً أحمد! 👋

أفضل طريقة لتعلم React هي:

1. **ابدأ بأساسيات JavaScript** - React مبنية عليها
2. **官方 문서** - وثائق React الرسمية ممتازة
3. **شاهد دورات مجانية** على YouTube
4. **Практика** - ابنِ مشاريع حقيقية

هذا ما أنصح به! 🚀`,
    authorId: 2,                            // معرف الكاتب
    likes: 15,                              // عدد الإعجابات
    isBestAnswer: true,                     // هل هذا أفضل إجابة
    createdAt: '2024-03-01T11:30:00Z',
    updatedAt: '2024-03-01T11:30:00Z'
  },
  {
    id: 2,
    topicId: 1,
    content: `أوافق سارة، وأنصح أيضاً بمكتبة React.dev Learning

وإذا كنت تريد دورة كاملة أنصح بـ:
- React - The Complete Guide
- Epic React

كلاهما ممتاز!`,
    authorId: 3,
    likes: 8,
    isBestAnswer: false,
    createdAt: '2024-03-01T14:20:00Z',
    updatedAt: '2024-03-01T14:20:00Z'
  },
  {
    id: 3,
    topicId: 1,
    content: `شكراً جزيلاً everyone على النصائح! 🙏

سأبدأ بتعلم JavaScript أولاً كما نصحتم.

هل هناك كتاب أو موقع أنصحون به؟`,
    authorId: 1,
    likes: 3,
    isBestAnswer: false,
    createdAt: '2024-03-02T09:00:00Z',
    updatedAt: '2024-03-02T09:00:00Z'
  },
  {
    id: 4,
    topicId: 5,
    content: `مقال رائع! 👏

هل يمكنك شرح更多 عن كيفية التعامل مع الـ rate limits؟`,
    authorId: 4,
    likes: 5,
    isBestAnswer: false,
    createdAt: '2024-02-28T10:30:00Z',
    updatedAt: '2024-02-28T10:30:00Z'
  },
  {
    id: 5,
    topicId: 5,
    content: `بالنسبة للـ rate limits، يمكن استخدام:

\`\`\`javascript
const rateLimit = require('express-rate-limit');
\`\`\`

أو استخدام مكتبة khusus للـ OpenAI API`,
    authorId: 2,
    likes: 12,
    isBestAnswer: false,
    createdAt: '2024-02-28T12:00:00Z',
    updatedAt: '2024-02-28T12:00:00Z'
  }
]

// ============================================
// دوال مساعدة للبحث والاسترجاع
// ============================================

// الحصول على فئة بواسطة المعرف
export const getCategoryById = (id) => categories.find(c => c.id === parseInt(id))
// الحصول على فئة بواسطة الرابط المختصر
export const getCategoryBySlug = (slug) => categories.find(c => c.slug === slug)
// الحصول على موضوع بواسطة المعرف
export const getTopicById = (id) => topics.find(t => t.id === parseInt(id))
// الحصول على موضوع بواسطة الرابط المختصر
export const getTopicBySlug = (slug) => topics.find(t => t.slug === slug)
// الحصول على مستخدم بواسطة المعرف
export const getUserById = (id) => users.find(u => u.id === parseInt(id))
// الحصول على ردود موضوع معين
export const getRepliesByTopicId = (topicId) => replies.filter(r => r.topicId === parseInt(topicId))

// الحصول على مواضيع فئة معينة (مرتبة حسب التاريخ)
export const getTopicsByCategoryId = (categoryId) => 
  topics.filter(t => t.categoryId === parseInt(categoryId))
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))

// الحصول على أحدث المواضيع
export const getLatestTopics = (limit = 10) => 
  [...topics].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, limit)

// الحصول على المواضيع الأكثر شعبية
export const getPopularTopics = (limit = 5) => 
  [...topics].sort((a, b) => b.views - a.views).slice(0, limit)

// ============================================
// إحصائيات المنتدى
// ============================================
export const forumStats = {
  totalUsers: 1250,        // إجمالي المستخدمين
  totalTopics: 514,        // إجمالي المواضيع
  totalReplies: 3605,      // إجمالي الردود
  onlineUsers: 45          // المستخدمين المتصلين
}

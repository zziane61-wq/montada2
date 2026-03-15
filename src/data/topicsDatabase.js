/**
 * ============================================
 * قاعدة بيانات المواضيع - Topics Database
 * ============================================
 * هذا الملف يحتوي على نظام إدارة المواضيع والردود
 * مع دعم للموافقة من المدير
 */

// ============================================
// الثوابت الأساسية
// ============================================

// حالة الموضوع
export const TOPIC_STATUS = {
  PENDING: 'pending',     // بانتظار الموافقة
  APPROVED: 'approved',   // تمت الموافقة
  REJECTED: 'rejected',  // مرفوض
  DRAFT: 'draft'          // مسودة
}

// ============================================
// مفاتيح التخزين في localStorage
// ============================================

const TOPICS_STORAGE_KEY = 'devtalk_topics_database'
const REPLIES_STORAGE_KEY = 'devtalk_replies_database'

// ============================================
// دوال إدارة المواضيع
// ============================================

/**
 * تهيئة قاعدة بيانات المواضيع
 * يتم إعادة تهيئتها كل مرة لضمان وجود مواضيع معلقة للاختبار
 */
export const initializeTopicsDatabase = () => {
  try {
    // قراءة البيانات من localStorage
    const storedTopics = localStorage.getItem(TOPICS_STORAGE_KEY)
    
    if (storedTopics) {
      // إذا كانت هناك بيانات مخزنة، قم بتحليلها
      return JSON.parse(storedTopics)
    }
    
    // تهيئة بقائمة مع بعض المواضيع النموذجية
    const sampleTopics = [
      {
        id: 1001,
        title: 'كيف أبدأ تعلم البرمجة؟',
        content: `مرحباً، [color:#6366f1]أنا مبتدئ[/color] وأريد أن أبدأ في تعلم البرمجة.

[title]ما هي أفضل لغة برمجة للبدء؟[/title]

[size:18]للمبتدئين، أنصح بـ:[/size]

[color:#10b981]بايثون (Python)[/color] - سهلة التعلم ومطلوبة جداً
[color:#f59e0b]جافاسكريبت (JavaScript)[/color] - مثالية لتطوير الويب
[color:#ef4444]روبي (Ruby)[/color] - بسيطة وممتعة

[subtitle]الموارد التعليمية[/subtitle]

[link:https://freeCodeCamp.org]freeCodeCamp[/link] - مجاني وممتاز
[link:https://Coursera.org]Coursera[/link] - دورات متعددة

أكون لكم شكراً جداً على المساعدة!`,
        categoryId: 1,
        authorId: 2,
        views: 150,
        likes: 12,
        isPinned: false,
        isLocked: false,
        status: TOPIC_STATUS.PENDING,
        createdAt: '2024-03-07T10:30:00Z',
        updatedAt: '2024-03-07T10:30:00Z',
        replyCount: 3
      },
      {
        id: 1002,
        title: 'مشكلة في تثبيت Node.js',
        content: `[title]أواجه مشكلة عند تثبيت Node.js[/title] على نظام Windows.

[size:16]رسالة الخطأ:[/size]

[code]Error: ENOENT: no such file or directory[/code]

[color:#ef4444]هل هناك حل لهذه المشكلة؟[/color]

[subtitle]الحل المقترح[/subtitle]

[color:#10b981]1.[/color] تأكد من تشغيل cmd كمسؤول
[color:#10b981]2.[/color] امسح الـ cache: [code]npm cache clean --force[/code]
[color:#10b981]3.[/color] أعد تثبيت Node.js

[image:https://nodejs.org/static/images/logo.svg]شعار Node.js[alt:Node.js Logo]

أرجو المساعدة!`,
        categoryId: 2,
        authorId: 3,
        views: 85,
        likes: 5,
        isPinned: false,
        isLocked: false,
        status: TOPIC_STATUS.PENDING,
        createdAt: '2024-03-08T08:15:00Z',
        updatedAt: '2024-03-08T08:15:00Z',
        replyCount: 1
      },
      {
        id: 1003,
        title: 'ما أفضل إطار عمل لتطوير المواقع؟',
        content: `[title]أنا أعرف HTML و CSS و JavaScript[/title]. أريد أن أتعلم إطار عمل لتطوير المواقع.

[size:20]ما هو الأفضل:[/size]

[color:#61dafb]React[/color] - من فيسبوك، شعبية جداً
[color:#42b883]Vue[/color] - سهل التعلم ومرن
[color:#dd0031]Angular[/color] - من جوجل، قوي ومتكامل

[subtitle]مقارنة سريعة[/subtitle]

[code]React:[/code] [color:#10b981]مرن، مكتبات كبيرة، JSX[/color]
[code]Vue:[/code] [color:#10b981]سهل، توثيق ممتاز، Vuex[/color]
[code]Angular:[/code] [color:#f59e0b]متكامل، TypeScript، DI[/color]

[image:https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1200px-React-icon.svg.png]مثال على مكون React[alt:React Component][desc:مثال لمكون React]

شكراً مقدماً للنصائح!`,
        categoryId: 1,
        authorId: 4,
        views: 200,
        likes: 18,
        isPinned: false,
        isLocked: false,
        status: TOPIC_STATUS.PENDING,
        createdAt: '2024-03-08T11:00:00Z',
        updatedAt: '2024-03-08T11:00:00Z',
        replyCount: 5
      }
    ]
    
    localStorage.setItem(TOPICS_STORAGE_KEY, JSON.stringify(sampleTopics))
    return sampleTopics
  } catch (error) {
    console.error('خطأ في تهيئة قاعدة بيانات المواضيع:', error)
    return []
  }
}

/**
 * حفظ المواضيع في localStorage
 */
const saveTopics = (topics) => {
  try {
    localStorage.setItem(TOPICS_STORAGE_KEY, JSON.stringify(topics))
  } catch (error) {
    console.error('خطأ في حفظ المواضيع:', error)
  }
}

/**
 * الحصول على جميع المواضيع
 */
export const getAllTopics = () => {
  return initializeTopicsDatabase()
}

/**
 * الحصول على المواضيع المعتمدة فقط
 */
export const getApprovedTopics = () => {
  const topics = getAllTopics()
  return topics.filter(topic => topic.status === TOPIC_STATUS.APPROVED)
}

/**
 * الحصول على المواضيع المعلقة (بانتظار الموافقة)
 */
export const getPendingTopics = () => {
  const topics = getAllTopics()
  return topics.filter(topic => topic.status === TOPIC_STATUS.PENDING)
}

/**
 * البحث عن موضوع بواسطة الـ ID
 */
export const getTopicById = (id) => {
  const topics = getAllTopics()
  return topics.find(topic => topic.id === parseInt(id)) || null
}

/**
 * إنشاء موضوع جديد
 * @param {Object} topicData - بيانات الموضوع الجديد
 * @param {number} authorId - رقم تعريف الكاتب
 * @param {boolean} requireApproval - هل يتطلب موافقة المدير
 * @returns {Object} النتيجة
 */
export const createTopic = (topicData, authorId, requireApproval = false) => {
  try {
    const { title, content, categoryId } = topicData
    
    // التحقق من صحة البيانات
    if (!title || !content || !categoryId) {
      return {
        success: false,
        error: 'يرجى ملء جميع الحقول المطلوبة'
      }
    }

    const topics = getAllTopics()
    
    // إنشاء الموضوع الجديد
    const newTopic = {
      id: Date.now(),
      title,
      content,
      categoryId: parseInt(categoryId),
      authorId,
      views: 0,
      likes: 0,
      isPinned: false,
      isLocked: false,
      // إذا requireApproval true، الحالة تكون pending، وإلا approved
      status: requireApproval ? TOPIC_STATUS.PENDING : TOPIC_STATUS.APPROVED,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      replyCount: 0
    }
    
    // إضافة الموضوع للقائمة
    topics.push(newTopic)
    saveTopics(topics)
    
    return {
      success: true,
      topic: newTopic,
      message: requireApproval 
        ? 'تم إنشاء موضوعك بنجاح! بانتظار موافقة المدير للنشر'
        : 'تم نشر موضوعك بنجاح!'
    }
  } catch (error) {
    console.error('خطأ في إنشاء الموضوع:', error)
    return {
      success: false,
      error: 'حدث خطأ أثناء إنشاء الموضوع'
    }
  }
}

/**
 * تحديث حالة الموضوع (موافقة أو رفض)
 * @param {number} topicId - رقم الموضوع
 * @param {string} newStatus - الحالة الجديدة
 * @param {number} adminId - رقم تعريف المدير
 * @returns {Object} النتيجة
 */
export const updateTopicStatus = (topicId, newStatus, adminId) => {
  try {
    const topics = getAllTopics()
    const topicIndex = topics.findIndex(t => t.id === topicId)
    
    if (topicIndex === -1) {
      return {
        success: false,
        error: 'الموضوع غير موجود'
      }
    }
    
    // التحقق من صحة الحالة
    if (!Object.values(TOPIC_STATUS).includes(newStatus)) {
      return {
        success: false,
        error: 'حالة غير صالحة'
      }
    }
    
    // تحديث الحالة
    topics[topicIndex].status = newStatus
    topics[topicIndex].updatedAt = new Date().toISOString()
    topics[topicIndex].approvedBy = adminId
    topics[topicIndex].approvedAt = new Date().toISOString()
    
    saveTopics(topics)
    
    return {
      success: true,
      message: newStatus === TOPIC_STATUS.APPROVED 
        ? 'تم اعتماد الموضوع بنجاح'
        : 'تم رفض الموضوع'
    }
  } catch (error) {
    console.error('خطأ في تحديث حالة الموضوع:', error)
    return {
      success: false,
      error: 'حدث خطأ في تحديث الحالة'
    }
  }
}

/**
 * تحديث موضوع
 * @param {number} topicId - رقم الموضوع
 * @param {Object} updates - البيانات المحدثة
 * @returns {Object} النتيجة
 */
export const updateTopic = (topicId, updates) => {
  try {
    const topics = getAllTopics()
    const topicIndex = topics.findIndex(t => t.id === parseInt(topicId))
    
    if (topicIndex === -1) {
      return {
        success: false,
        error: 'الموضوع غير موجود'
      }
    }
    
    // تحديث البيانات
    topics[topicIndex] = {
      ...topics[topicIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    }
    
    saveTopics(topics)
    
    return {
      success: true,
      topic: topics[topicIndex]
    }
  } catch (error) {
    console.error('خطأ في تحديث الموضوع:', error)
    return {
      success: false,
      error: 'حدث خطأ في تحديث الموضوع'
    }
  }
}

/**
 * حذف موضوع
 * @param {number} topicId - رقم الموضوع
 * @returns {Object} النتيجة
 */
export const deleteTopic = (topicId) => {
  try {
    const topics = getAllTopics()
    const filteredTopics = topics.filter(t => t.id !== parseInt(topicId))
    
    if (filteredTopics.length === topics.length) {
      return {
        success: false,
        error: 'الموضوع غير موجود'
      }
    }
    
    saveTopics(filteredTopics)
    
    // حذف الردود المتعلقة بالموضوع
    const replies = getAllReplies()
    const filteredReplies = replies.filter(r => r.topicId !== parseInt(topicId))
    saveReplies(filteredReplies)
    
    return {
      success: true,
      message: 'تم حذف الموضوع بنجاح'
    }
  } catch (error) {
    console.error('خطأ في حذف الموضوع:', error)
    return {
      success: false,
      error: 'حدث خطأ في حذف الموضوع'
    }
  }
}

/**
 * التبديل بين الإعجاب وعدم الإعجاب بموضوع
 * @param {number} topicId - رقم تعريف الموضوع
 * @param {boolean} isLike - هل هو إعجاب (true) أو إلغاء إعجاب (false)
 * @returns {Object} النتيجة
 */
export const toggleTopicLike = (topicId, isLike) => {
  try {
    const topics = getAllTopics()
    const topicIndex = topics.findIndex(t => t.id === parseInt(topicId))
    
    if (topicIndex === -1) {
      return {
        success: false,
        error: 'الموضوع غير موجود'
      }
    }
    
    // تحديث عدد الإعجابات
    const updatedTopics = [...topics]
    if (isLike) {
      updatedTopics[topicIndex] = {
        ...updatedTopics[topicIndex],
        likes: (updatedTopics[topicIndex].likes || 0) + 1
      }
    } else {
      updatedTopics[topicIndex] = {
        ...updatedTopics[topicIndex],
        likes: Math.max(0, (updatedTopics[topicIndex].likes || 1) - 1)
      }
    }
    
    saveTopics(updatedTopics)
    
    return {
      success: true,
      likes: updatedTopics[topicIndex].likes
    }
  } catch (error) {
    console.error('خطأ في التبديل الإعجاب:', error)
    return {
      success: false,
      error: 'حدث خطأ في التبديل الإعجاب'
    }
  }
}

/**
 * الحصول على المواضيع حسب القسم
 */
export const getTopicsByCategory = (categoryId) => {
  const topics = getApprovedTopics()
  return topics.filter(t => t.categoryId === parseInt(categoryId))
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
}

/**
 * الحصول على أحدث المواضيع المعتمدة
 */
export const getLatestTopics = (limit = 10) => {
  const topics = getApprovedTopics()
  return [...topics]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, limit)
}

/**
 * الحصول على المواضيع الأكثر شعبية
 */
export const getPopularTopics = (limit = 5) => {
  const topics = getApprovedTopics()
  return [...topics]
    .sort((a, b) => b.views - a.views)
    .slice(0, limit)
}

// ============================================
// دوال إدارة الردود
// ============================================

/**
 * تهيئة قاعدة بيانات الردود
 */
const initializeRepliesDatabase = () => {
  try {
    const storedReplies = localStorage.getItem(REPLIES_STORAGE_KEY)
    
    if (storedReplies) {
      return JSON.parse(storedReplies)
    } else {
      localStorage.setItem(REPLIES_STORAGE_KEY, JSON.stringify([]))
      return []
    }
  } catch (error) {
    console.error('خطأ في تهيئة قاعدة بيانات الردود:', error)
    return []
  }
}

/**
 * حفظ الردود في localStorage
 */
const saveReplies = (replies) => {
  try {
    localStorage.setItem(REPLIES_STORAGE_KEY, JSON.stringify(replies))
  } catch (error) {
    console.error('خطأ في حفظ الردود:', error)
  }
}

/**
 * الحصول على جميع الردود
 */
export const getAllReplies = () => {
  return initializeRepliesDatabase()
}

/**
 * الحصول على ردود موضوع معين
 */
export const getRepliesByTopicId = (topicId) => {
  const replies = getAllReplies()
  return replies.filter(r => r.topicId === parseInt(topicId))
}

/**
 * إضافة رد جديد
 * @param {Object} replyData - بيانات الرد
 * @param {number} authorId - رقم تعريف الكاتب
 * @returns {Object} النتيجة
 */
export const createReply = (replyData, authorId) => {
  try {
    const { content, topicId } = replyData
    
    // التحقق من صحة البيانات
    if (!content || !topicId) {
      return {
        success: false,
        error: 'يرجى كتابة محتوى الرد'
      }
    }

    const replies = getAllReplies()
    const topics = getAllTopics()
    
    // التحقق من وجود الموضوع
    const topicIndex = topics.findIndex(t => t.id === parseInt(topicId))
    if (topicIndex === -1) {
      return {
        success: false,
        error: 'الموضوع غير موجود'
      }
    }
    
    // إنشاء الرد الجديد
    const newReply = {
      id: Date.now(),
      topicId: parseInt(topicId),
      content,
      authorId,
      likes: 0,
      isBestAnswer: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    // إضافة الرد للقائمة
    replies.push(newReply)
    saveReplies(replies)
    
    // تحديث عدد الردود في الموضوع
    topics[topicIndex].replyCount = (topics[topicIndex].replyCount || 0) + 1
    topics[topicIndex].updatedAt = new Date().toISOString()
    saveTopics(topics)
    
    return {
      success: true,
      reply: newReply,
      message: 'تم إضافة ردك بنجاح'
    }
  } catch (error) {
    console.error('خطأ في إضافة الرد:', error)
    return {
      success: false,
      error: 'حدث خطأ أثناء إضافة الرد'
    }
  }
}

/**
 * حذف رد
 * @param {number} replyId - رقم الرد
 * @returns {Object} النتيجة
 */
export const deleteReply = (replyId) => {
  try {
    const replies = getAllReplies()
    const topics = getAllTopics()
    
    const filteredReplies = replies.filter(r => r.id !== replyId)
    
    if (filteredReplies.length === replies.length) {
      return {
        success: false,
        error: 'الرد غير موجود'
      }
    }
    
    // الحصول على الرد المحذوف لتحديث عدد الردود
    const deletedReply = replies.find(r => r.id === replyId)
    
    // تحديث عدد الردود في الموضوع
    if (deletedReply) {
      const topicIndex = topics.findIndex(t => t.id === deletedReply.topicId)
      if (topicIndex !== -1) {
        topics[topicIndex].replyCount = Math.max(0, (topics[topicIndex].replyCount || 1) - 1)
        saveTopics(topics)
      }
    }
    
    saveReplies(filteredReplies)
    
    return {
      success: true,
      message: 'تم حذف الرد بنجاح'
    }
  } catch (error) {
    console.error('خطأ في حذف الرد:', error)
    return {
      success: false,
      error: 'حدث خطأ في حذف الرد'
    }
  }
}

// ============================================
// دوال مساعدة
// ============================================

/**
 * التحقق من إمكانية إنشاء موضوع بدون موافقة
 * @param {string} role - دور المستخدم
 * @returns {boolean} true إذا كان يمكنه النشر مباشرة
 */
export const canPostWithoutApproval = (role) => {
  // المديرون والمشرفون يمكنهم النشر مباشرة
  return role === 'admin' || role === 'moderator'
}

/**
 * التحقق من إمكانية إنشاء موضوع
 * @param {Object} user - المستخدم
 * @returns {Object} النتيجة مع السماح أو الرفض والسبب
 */
export const canCreateTopicCheck = (user) => {
  if (!user) {
    return {
      allowed: false,
      reason: 'يجب تسجيل الدخول أولاً'
    }
  }
  
  // جميع المستخدمين يمكنهم إنشاء موضوع
  // لكن الأعضاء العاديين تتطلب موافقة المدير
  return {
    allowed: true,
    requiresApproval: !canPostWithoutApproval(user.role),
    reason: ''
  }
}

/**
 * جلب إحصائيات المنتدى
 */
export const getForumStats = () => {
  const topics = getAllTopics()
  const replies = getAllReplies()
  const approvedTopics = topics.filter(t => t.status === TOPIC_STATUS.APPROVED)
  const pendingTopics = topics.filter(t => t.status === TOPIC_STATUS.PENDING)
  
  return {
    totalTopics: topics.length,
    approvedTopics: approvedTopics.length,
    pendingTopics: pendingTopics.length,
    totalReplies: replies.length
  }
}

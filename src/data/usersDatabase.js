/**
 * ============================================
 * قاعدة بيانات المستخدمين - Users Database
 * ============================================
 * هذا الملف يحتوي على نظام إدارة المستخدمين
 * مع دعم للأدوار: أعضاء، مشرفين، مدراء
 * 
 * ملاحظة مهمة:
 * - أول مستخدم يسجل في النظام يصبح مديراً تلقائياً
 * - المدير هو الوحيد الذي يمكنه تغيير أدوار المستخدمين الآخرين
 * - الأعضاء العاديون لا يمكنهم إنشاء مواضيع
 * 
 * الأدوار المتاحة:
 * - user: عضو عادي (لا يمكنه إنشاء مواضيع)
 * - moderator: مشرف (يمكنه إنشاء وإدارة المحتوى)
 * - admin: مدير (صلاحيات كاملة)
 */

// ============================================
// الثوابت الأساسية
// ============================================

// تعريف الأدوار المتاحة في النظام
export const USER_ROLES = {
  // دور العضو العادي - لديه صلاحيات محدودة جداً
  USER: 'user',
  // دور المشرف - يمكنه إدارة المحتوى
  MODERATOR: 'moderator',
  // دور المدير - لديه صلاحيات كاملة
  ADMIN: 'admin'
}

// ============================================
// قاعدة البيانات المحلية (localStorage)
// ============================================

// مفتاح التخزين في localStorage
const STORAGE_KEY = 'devtalk_users_database'

// ============================================
// دوال إدارة قاعدة البيانات
// ============================================

/**
 * تهيئة قاعدة البيانات - Initialize Database
 * يتم استدعاء هذا عند بدء التطبيق لتحميل البيانات
 * @returns {Array} مصفوفة المستخدمين
 */
export const initializeDatabase = () => {
  try {
    // قراءة البيانات من localStorage
    const storedUsers = localStorage.getItem(STORAGE_KEY)
    
    if (storedUsers) {
      // إذا كانت هناك بيانات مخزنة، قم بتحليلها
      return JSON.parse(storedUsers)
    } else {
      // لا نقوم بإنشاء مدير افتراضي - let first registered user become admin
      // يتم إنشاء المستخدم الأول كمدير عند التسجيل
      localStorage.setItem(STORAGE_KEY, JSON.stringify([]))
      return []
    }
  } catch (error) {
    // في حالة حدوث خطأ، أرجع مصفوفة فارغة
    console.error('خطأ في تهيئة قاعدة البيانات:', error)
    return []
  }
}

/**
 * حفظ البيانات في localStorage
 * @param {Array} users - مصفوفة المستخدمين
 */
const saveToStorage = (users) => {
  try {
    // تحويل المصفوفة إلى نص وحفظها
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
  } catch (error) {
    console.error('خطأ في حفظ البيانات:', error)
  }
}

/**
 * الحصول على عدد المستخدمين الحاليين
 * @returns {number} عدد المستخدمين
 */
const getUsersCount = () => {
  const users = initializeDatabase()
  return users.length
}

/**
 * الحصول على جميع المستخدمين
 * @returns {Array} مصفوفة المستخدمين
 */
export const getAllUsers = () => {
  return initializeDatabase()
}

/**
 * البحث عن مستخدم بواسطة البريد الإلكتروني
 * @param {string} email - البريد الإلكتروني للبحث
 * @returns {Object|null} المستخدم الم найден أو null
 */
export const findUserByEmail = (email) => {
  // جلب جميع المستخدمين
  const users = getAllUsers()
  // البحث عن المستخدم المطابق للبريد الإلكتروني
  return users.find(user => user.email === email) || null
}

/**
 * البحث عن مستخدم بواسطة رقم التعريف
 * @param {number} id - رقم تعريف المستخدم
 * @returns {Object|null} المستخدم أو null
 */
export const findUserById = (id) => {
  // جلب جميع المستخدمين
  const users = getAllUsers()
  // البحث عن المستخدم المطابق للرقم
  return users.find(user => user.id === id) || null
}

/**
 * التحقق من صحة بيانات تسجيل الدخول
 * @param {string} email - البريد الإلكتروني
 * @param {string} password - كلمة المرور
 * @returns {Object|null} المستخدم إذا كانت صحيحة، null إذا كانت خاطئة
 */
export const validateCredentials = (email, password) => {
  // جلب جميع المستخدمين
  const users = getAllUsers()
  
  // البحث عن المستخدم المطابق
  const user = users.find(
    u => u.email === email && u.password === password
  )
  
  // إرجاع المستخدم إذا وُجد، أو null
  return user || null
}

/**
 * تسجيل مستخدم جديد في قاعدة البيانات
 * ملاحظة مهمة: أول مستخدم يسجل يصبح مديراً تلقائياً!
 * @param {Object} userData - بيانات المستخدم الجديد
 * @returns {Object} النتيجة مع المستخدم الجديد أو رسالة خطأ
 */
export const registerUser = (userData) => {
  try {
    // استخراج البيانات المطلوبة
    const { name, email, password } = userData
    
    // التحقق من صحة البيانات المطلوبة
    if (!name || !email || !password) {
      return {
        success: false,
        error: 'يرجى ملء جميع الحقول المطلوبة'
      }
    }
    
    // التحقق من صحة البريد الإلكتروني
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return {
        success: false,
        error: 'يرجى إدخال بريد إلكتروني صحيح'
      }
    }
    
    // التحقق من طول كلمة المرور
    if (password.length < 6) {
      return {
        success: false,
        error: 'يجب أن تكون كلمة المرور 6 أحرف على الأقل'
      }
    }
    
    // جلب المستخدمين الحاليين
    const users = getAllUsers()
    
    // التحقق من عدم تكرار البريد الإلكتروني
    if (findUserByEmail(email)) {
      return {
        success: false,
        error: 'البريد الإلكتروني مستخدم بالفعل'
      }
    }
    
    // ============================================
    // تحديد دور المستخدم
    // ============================================
    // أول مستخدم يسجل في النظام يصبح مديراً تلقائياً
    // والباقي يصبحون أعضاء عاديين
    const allUsers = getAllUsers()
    const hasAdmin = allUsers.some(u => u.role === USER_ROLES.ADMIN)
    const userRole = !hasAdmin ? USER_ROLES.ADMIN : USER_ROLES.USER
    
    // رسالة ترحيبية خاصة بالمدير الأول
    let welcomeMessage = ''
    if (!hasAdmin) {
      welcomeMessage = '🎉 مبروك! أنت المدير الأول للمنتدى. يمكنك الآن منح صلاحيات المشرفين!'
    }
    
    // إنشاء مستخدم جديد ببيانات فريدة
    const newUser = {
      // إنشاء رقم تعريف فريد
      id: Date.now(),
      // بيانات المستخدم الأساسية
      name,
      email,
      password, // في التطبيق الحقيقي، يجب تشفير هذا
      // تعيين الدور (الأول يصبح مدير، والباقي أعضاء)
      role: userRole,
      // إنشاء صورة رمزية تلقائية
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name.replace(/\s/g, '')}`,
      // معلومات إضافية
      bio: '',
      joinedAt: new Date().toISOString().split('T')[0],
      topicsCount: 0,
      repliesCount: 0,
      likesReceived: 0,
      isOnline: true,
      createdAt: new Date().toISOString()
    }
    
    // إضافة المستخدم الجديد للمصفوفة
    users.push(newUser)
    
    // حفظ المصفوفة المحدثة
    saveToStorage(users)
    
    // إرجاع النجاح مع المستخدم الجديد (بدون كلمة المرور)
    const { password: _, ...userWithoutPassword } = newUser
    return {
      success: true,
      user: userWithoutPassword,
      welcomeMessage
    }
  } catch (error) {
    // في حالة حدوث خطأ
    console.error('خطأ في تسجيل المستخدم:', error)
    return {
      success: false,
      error: 'حدث خطأ أثناء التسجيل'
    }
  }
}

/**
 * تحديث دور مستخدم (只能由管理员执行)
 * يقوم المدير بتغيير دور مستخدم آخر
 * @param {number} targetUserId - رقم تعريف المستخدم المستهدف
 * @param {string} newRole - الدور الجديد
 * @param {number} adminId - رقم تعريف المدير الذي يقوم بالتغيير
 * @returns {Object} النتيجة
 */
export const updateUserRole = (targetUserId, newRole, adminId) => {
  try {
    // جلب المستخدم المدير
    const admin = findUserById(adminId)
    
    // التحقق من أن المدير له صلاحيات
    if (!admin || admin.role !== USER_ROLES.ADMIN) {
      return {
        success: false,
        error: 'ليس لديك صلاحيات لتغيير الأدوار'
      }
    }
    
    // التحقق من صحة الدور الجديد
    if (!Object.values(USER_ROLES).includes(newRole)) {
      return {
        success: false,
        error: 'دور غير صالح'
      }
    }
    
    // جلب المستخدمين
    const users = getAllUsers()
    
    // البحث عن مؤشر المستخدم المستهدف
    const userIndex = users.findIndex(u => u.id === targetUserId)
    
    // التحقق من وجود المستخدم
    if (userIndex === -1) {
      return {
        success: false,
        error: 'المستخدم غير موجود'
      }
    }
    
    // منع المدير من تخفيض نفسه
    if (targetUserId === adminId && newRole !== USER_ROLES.ADMIN) {
      return {
        success: false,
        error: 'لا يمكنك تغيير دور نفسك'
      }
    }
    
    // تحديث دور المستخدم
    users[userIndex].role = newRole
    users[userIndex].updatedAt = new Date().toISOString()
    users[userIndex].updatedBy = adminId
    
    // حفظ التغييرات
    saveToStorage(users)
    
    return {
      success: true,
      message: `تم تغيير دور المستخدم بنجاح إلى: ${getRoleNameArabic(newRole)}`
    }
  } catch (error) {
    console.error('خطأ في تحديث الدور:', error)
    return {
      success: false,
      error: 'حدث خطأ أثناء تحديث الدور'
    }
  }
}

/**
 * تحديث بيانات مستخدم موجود
 * @param {number} id - رقم تعريف المستخدم
 * @param {Object} updates - البيانات الجديدة للتحديث
 * @returns {Object} النتيجة مع المستخدم المحدث أو رسالة خطأ
 */
export const updateUser = (id, updates) => {
  try {
    // جلب المستخدمين الحاليين
    const users = getAllUsers()
    
    // البحث عن مؤشر المستخدم
    const userIndex = users.findIndex(u => u.id === id)
    
    // التحقق من وجود المستخدم
    if (userIndex === -1) {
      return {
        success: false,
        error: 'المستخدم غير موجود'
      }
    }
    
    // لا يمكن تغيير الدور من هنا، يجب استخدام updateUserRole
    if (updates.role) {
      delete updates.role
    }
    
    // تحديث بيانات المستخدم (مع الحفاظ على البيانات القديمة غير المعدلة)
    users[userIndex] = {
      ...users[userIndex],
      ...updates,
      // تحديث تاريخ التعديل
      updatedAt: new Date().toISOString()
    }
    
    // حفظ التغييرات
    saveToStorage(users)
    
    // إرجاع النجاح مع المستخدم المحدث
    const { password: _, ...userWithoutPassword } = users[userIndex]
    return {
      success: true,
      user: userWithoutPassword
    }
  } catch (error) {
    console.error('خطأ في تحديث المستخدم:', error)
    return {
      success: false,
      error: 'حدث خطأ أثناء التحديث'
    }
  }
}

/**
 * حذف مستخدم من قاعدة البيانات
 * @param {number} id - رقم تعريف المستخدم
 * @returns {Object} النتيجة مع التحديث
 */
export const deleteUser = (id) => {
  try {
    // جلب المستخدمين الحاليين
    const users = getAllUsers()
    
    // تصفية المستخدمين لاستبعاد المستخدم المراد حذفه
    const filteredUsers = users.filter(u => u.id !== id)
    
    // التحقق من وجود المستخدم
    if (filteredUsers.length === users.length) {
      return {
        success: false,
        error: 'المستخدم غير موجود'
      }
    }
    
    // حفظ المصفوفة المحدثة
    saveToStorage(filteredUsers)
    
    return {
      success: true,
      message: 'تم حذف المستخدم بنجاح'
    }
  } catch (error) {
    console.error('خطأ في حذف المستخدم:', error)
    return {
      success: false,
      error: 'حدث خطأ أثناء الحذف'
    }
  }
}

/**
 * الحصول على إحصائيات المستخدمين
 * @returns {Object} إحصائيات المستخدمين
 */
export const getUsersStats = () => {
  // جلب المستخدمين
  const users = getAllUsers()
  
  // حساب عدد كل دور
  const admins = users.filter(u => u.role === USER_ROLES.ADMIN).length
  const moderators = users.filter(u => u.role === USER_ROLES.MODERATOR).length
  const members = users.filter(u => u.role === USER_ROLES.USER).length
  
  // إرجاع الإحصائيات
  return {
    total: users.length,
    admins,
    moderators,
    members,
    online: users.filter(u => u.isOnline).length
  }
}

/**
 * التحقق من دور المستخدم
 * @param {string} role - الدور المراد التحقق منه
 * @returns {boolean} صحيح إذا كان الدور صالحاً
 */
export const isValidRole = (role) => {
  // التحقق من وجود الدور في الثوابت
  return Object.values(USER_ROLES).includes(role)
}

/**
 * الحصول على اسم الدور بالعربية
 * @param {string} role - الدور
 * @returns {string} اسم الدور بالعربية
 */
export const getRoleNameArabic = (role) => {
  // تحويل الدور إلى اسم بالعربية
  switch (role) {
    case USER_ROLES.ADMIN:
      return 'مدير'
    case USER_ROLES.MODERATOR:
      return 'مشرف'
    case USER_ROLES.USER:
      return 'عضو'
    default:
      return 'عضو'
  }
}

/**
 * الحصول على لون الدور
 * @param {string} role - الدور
 * @returns {string} لون الدور
 */
export const getRoleColor = (role) => {
  // تحديد لون لكل دور
  switch (role) {
    case USER_ROLES.ADMIN:
      return '#EF4444' // أحمر للمدير
    case USER_ROLES.MODERATOR:
      return '#F59E0B' // برتقالي للمشرف
    case USER_ROLES.USER:
      return '#10B981' // أخضر للعضو
    default:
      return '#6B7280' // رمادي افتراضي
  }
}

/**
 * التحقق من إمكانية إنشاء موضوع
 * @param {Object} user - المستخدم
 * @returns {Object} النتيجة مع السماح أو الرفض والسبب
 */
export const canCreateTopic = (user) => {
  // التحقق من تسجيل الدخول
  if (!user) {
    return {
      allowed: false,
      reason: 'يجب تسجيل الدخول أولاً'
    }
  }
  
  // المديرون والمشرفون يمكنهم إنشاء مواضيع
  if (user.role === USER_ROLES.ADMIN || user.role === USER_ROLES.MODERATOR) {
    return {
      allowed: true,
      reason: ''
    }
  }
  
  // الأعضاء العاديون لا يمكنهم إنشاء مواضيع
  return {
    allowed: false,
    reason: 'يجب أن تكون مشرفاً أو مديراً لإنشاء موضوع جديد'
  }
}

/**
 * التحقق من إمكانية تعديل المحتوى
 * @param {Object} user - المستخدم
 * @param {number} contentOwnerId - رقم تعريف صاحب المحتوى
 * @returns {boolean} صحيح إذا كان مسموحاً
 */
export const canEditContent = (user, contentOwnerId) => {
  // يجب تسجيل الدخول
  if (!user) {
    return false
  }
  
  // المديرون والمشرفون يمكنهم تعديل أي محتوى
  if (user.role === USER_ROLES.ADMIN || user.role === USER_ROLES.MODERATOR) {
    return true
  }
  
  // الأعضاء العاديون يمكنهم تعديل محتوى الخاص فقط
  return user.id === contentOwnerId
}

/**
 * حذف كل البيانات (للاختبار)
 */
export const clearAllData = () => {
  localStorage.removeItem(STORAGE_KEY)
  localStorage.removeItem('user')
  return { success: true, message: 'تم مسح جميع البيانات' }
}

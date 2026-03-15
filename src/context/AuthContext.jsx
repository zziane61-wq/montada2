/**
 * ============================================
 * سياق المصادقة - Authentication Context
 * ============================================
 * هذا الملف يحتوي على إدارة حالة المصادقة
 * وتسجيل الدخول والخروج والتسجيل
 * 
 * الملاحظات:
 * - أول مستخدم يسجل يصبح مديراً تلقائياً
 * - المدير يمكنه تغيير أدوار المستخدمين الآخرين
 */

import { createContext, useContext, useState, useEffect } from 'react'
// استيراد دوال قاعدة بيانات المستخدمين
import {
  validateCredentials,
  registerUser,
  findUserByEmail,
  initializeDatabase,
  USER_ROLES
} from '../data/usersDatabase'

/**
 * إنشاء سياق المصادقة
 * يستخدم لتوفير بيانات المستخدم الحالي عبر التطبيق
 */
const AuthContext = createContext()

/**
 * مزود المصادقة - Auth Provider
 * @param {Object} children - المكونات الفرعية
 */
export function AuthProvider({ children }) {
  // حالة المستخدم الحالي
  const [user, setUser] = useState(() => {
    // محاولة استعادة المستخدم من localStorage
    const savedUser = localStorage.getItem('user')
    return savedUser ? JSON.parse(savedUser) : null
  })
  
  // حالة التحميل
  const [isLoading, setIsLoading] = useState(false)

  /**
   * تهيئة قاعدة البيانات عند بدء التطبيق
   * تحميل جميع المستخدمين من localStorage
   */
  useEffect(() => {
    // تهيئة قاعدة البيانات
    initializeDatabase()
  }, [])

  /**
   * دالة تسجيل الدخول
   * تتحقق من صحة بيانات المستخدم وتسمح له بالدخول
   * @param {string} email - البريد الإلكتروني
   * @param {string} password - كلمة المرور
   * @returns {Object} نتيجة العملية
   */
  const login = async (email, password) => {
    // تفعيل حالة التحميل
    setIsLoading(true)
    
    // محاكاة استدعاء API
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // التحقق من صحة بيانات الاعتماد
    const loggedInUser = validateCredentials(email, password)
    
    if (loggedInUser) {
      // إذا كانت صحيحة، قم بتخزين المستخدم
      setUser(loggedInUser)
      localStorage.setItem('user', JSON.stringify(loggedInUser))
      setIsLoading(false)
      return { success: true }
    }
    
    // إذا كانت خاطئة، أرجع رسالة خطأ
    setIsLoading(false)
    return { success: false, error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' }
  }

  /**
   * دالة تسجيل مستخدم جديد
   * تنشئ حساب جديد في قاعدة البيانات
   * ملاحظة: أول مستخدم يصبح مديراً تلقائياً!
   * @param {string} name - اسم المستخدم
   * @param {string} email - البريد الإلكتروني
   * @param {string} password - كلمة المرور
   * @returns {Object} نتيجة العملية
   */
  const register = async (name, email, password) => {
    // تفعيل حالة التحميل
    setIsLoading(true)
    
    // محاكاة استدعاء API
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // تسجيل المستخدم في قاعدة البيانات
    // ملاحظة: قاعدة البيانات تحدد الدور تلقائياً (الأول يصبح مدير)
    const result = registerUser({ name, email, password })
    
    if (result.success) {
      // إذا نجح التسجيل، قم بتخزين المستخدم
      setUser(result.user)
      localStorage.setItem('user', JSON.stringify(result.user))
      setIsLoading(false)
      // إرجاع النتيجة مع رسالة الترحيب إذا كانت موجودة
      return { 
        success: true, 
        welcomeMessage: result.welcomeMessage || null 
      }
    }
    
    // إذا فشل التسجيل، أرجع رسالة الخطأ
    setIsLoading(false)
    return { success: false, error: result.error }
  }

  /**
   * دالة تسجيل الخروج
   * تزيل بيانات المستخدم من الحالة والتخزين المحلي
   */
  const logout = () => {
    // مسح بيانات المستخدم
    setUser(null)
    localStorage.removeItem('user')
  }

  /**
   * دالة تحديث الملف الشخصي
   * @param {Object} updates - البيانات الجديدة للتحديث
   * @returns {Object} نتيجة العملية
   */
  const updateProfile = async (updates) => {
    // تفعيل حالة التحميل
    setIsLoading(true)
    
    // محاكاة استدعاء API
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // تحديث بيانات المستخدم
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    localStorage.setItem('user', JSON.stringify(updatedUser))
    setIsLoading(false)
    return { success: true }
  }

  /**
   * التحقق مما إذا كان المستخدم مديراً
   * @returns {boolean} صحيح إذا كان المستخدم مديراً
   */
  const isAdmin = user?.role === USER_ROLES.ADMIN

  /**
   * التحقق مما إذا كان المستخدم مشرفاً
   * @returns {boolean} صحيح إذا كان المستخدم مشرفاً
   */
  const isModerator = user?.role === USER_ROLES.MODERATOR

  /**
   * التحقق مما إذا كان المستخدم لديه صلاحيات المشرف
   * يشمل المديرين والمشرفين
   * @returns {boolean} صحيح إذا كان المستخدم مشرفاً أو مديراً
   */
  const isStaff = isAdmin || isModerator

  /**
   * التحقق مما إذا كان يمكن للمستخدم إنشاء موضوع
   * جميع المستخدمين يمكنهم الإنشاء، لكن الأعضاء العاديين تتطلب موافقة
   * @returns {boolean} صحيح إذا كان يمكنه الإنشاء
   */
  const canCreateTopic = !!user

  /**
   * التحقق مما إذا كان يمكن للمستخدم تعديل محتوى
   * @param {number} ownerId - رقم تعريف صاحب المحتوى
   * @returns {boolean} صحيح إذا كان يمكنه التعديل
   */
  const canEditContent = (ownerId) => {
    if (isStaff) return true
    return user?.id === ownerId
  }

  /**
   * التحقق مما إذا كان يمكن للمستخدم حذف محتوى
   * @param {number} ownerId - رقم تعريف صاحب المحتوى
   * @returns {boolean} صحيح إذا كان يمكنه الحذف
   */
  const canDeleteContent = (ownerId) => {
    if (isStaff) return true
    return user?.id === ownerId
  }

  /**
   * قيمة السياق المتاحة للتطبيق
   * تشمل دوال الإدارة والصلاحيات
   */
  const value = {
    // بيانات المستخدم
    user,
    // حالة المصادقة
    isAuthenticated: !!user,
    // صلاحيات المستخدم
    isAdmin,
    isModerator,
    isStaff,
    canCreateTopic,
    canEditContent,
    canDeleteContent,
    // حالة التحميل
    isLoading,
    // دوال المصادقة
    login,
    register,
    logout,
    updateProfile,
    // دور المستخدم
    userRole: user?.role || null,
    // ثابت الأدوار
    USER_ROLES
  }

  /**
   * توفير السياق للمكونات الفرعية
   */
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

/**
 * hook استخدام سياق المصادقة
 * @returns {Object} سياق المصادقة
 * @throwsError إذا تم استخدامه خارج AuthProvider
 */
export function useAuth() {
  // استخدام سياق React
  const context = useContext(AuthContext)
  
  // التحقق من وجود السياق
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  
  // إرجاع السياق
  return context
}

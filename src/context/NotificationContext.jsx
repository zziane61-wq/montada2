// استيراد أدوات React اللازمة
// createContext: لإنشاء سياق React
// useContext: لاستخدام السياق في المكونات
// useState: لإدارة الحالة
// useCallback: لتحسين الأداء ومنع إعادة إنشاء الدوال
// useEffect: لتنفيذ آثار جانبية
import { createContext, useContext, useState, useCallback, useEffect } from 'react'
// استيراد سياق المصادقة للتحقق من المستخدم الحالي
import { useAuth } from './AuthContext'

// إنشاء سياق الإشعارات
const NotificationContext = createContext()

// بيانات إشعارات وهمية للاختبار
// ستتم تصفيتها حسب معرف المستخدم
const mockNotifications = [
  {
    id: 1,
    userId: 1,
    type: 'reply',           // نوع الإشعار: رد
    title: 'رد جديد على موضوعك',
    message: 'سارة أحمد رد على "كيف أبدأ تعلم React؟"',
    isRead: false,           // هل تم قراءة الإشعار
    createdAt: '2024-03-05T10:30:00Z'  // تاريخ الإنشاء
  },
  {
    id: 2,
    userId: 1,
    type: 'like',           // نوع الإشعار: إعجاب
    title: 'إعجاب جديد',
    message: 'أحمد محمد أعجب بموضوعك',
    isRead: false,
    createdAt: '2024-03-05T09:15:00Z'
  },
  {
    id: 3,
    userId: 1,
    type: 'mention',        // نوع الإشعار: إشارة
    title: 'إشارة إليك',
    message: 'محمد عليك الإشارة في رد',
    isRead: true,
    createdAt: '2024-03-04T16:45:00Z'
  },
  {
    id: 4,
    userId: 2,
    type: 'reply',
    title: 'رد جديد على موضوعك',
    message: 'أحمد رد على موضوعك',
    isRead: false,
    createdAt: '2024-03-05T10:30:00Z'
  },
  {
    id: 5,
    userId: 2,
    type: 'like',
    title: 'إعجاب جديد',
    message: 'سارة أعجبت بموضوعك',
    isRead: false,
    createdAt: '2024-03-05T09:15:00Z'
  }
]

/**
 * مزود الإشعارات - Notification Provider
 * يوفر إدارة الإشعارات عبر التطبيق
 * @param {Object} children - المكونات الفرعية
 */
export function NotificationProvider({ children }) {
  // الحصول على المستخدم الحالي من سياق المصادقة
  const { user } = useAuth()
  
  // حالة قائمة الإشعارات
  const [notifications, setNotifications] = useState(mockNotifications)
  
  // حالة إظهار الإشعار المنبثق (Toast)
  const [showToast, setShowToast] = useState(false)
  // رسالة الإشعار المنبثق
  const [toastMessage, setToastMessage] = useState('')
  // نوع الإشعار المنبثق (success, error, info)
  const [toastType, setToastType] = useState('success')

  // تصفية الإشعارات حسب معرف المستخدم الحالي
  const userNotifications = user ? notifications.filter(n => n.userId === user.id) : []
  // حساب عدد الإشعارات غير المقروءة
  const unreadCount = userNotifications.filter(n => !n.isRead).length

  /**
   * إضافة إشعار جديد
   * @param {Object} notification - بيانات الإشعار الجديد
   */
  const addNotification = useCallback((notification) => {
    // إذا لم يكن هناك مستخدم، لا تقم بإضافة الإشعار
    if (!user) return
    
    // إنشاء الإشعار الجديد
    const newNotification = {
      id: Date.now(),        // إنشاء معرف فريد من الوقت الحالي
      userId: user.id,       // ربط الإشعار بالمستخدم الحالي
      ...notification,       // نسخ بيانات الإشعار
      isRead: false,          // وضع الإشعار كغير مقروء
      createdAt: new Date().toISOString()  // تعيين وقت الإنشاء
    }
    // إضافة الإشعار الجديد لقائمة الإشعارات
    setNotifications(prev => [newNotification, ...prev])
    
    // إظهار إشعار منبثق
    setToastMessage(notification.message)
    // تحديد نوع الإشعار المنبقق (إعجاب = نجاح، غيره = معلومة)
    setToastType(notification.type === 'like' ? 'success' : 'info')
    setShowToast(true)
    // إخفاء الإشعار المنبثق بعد 3 ثوانٍ
    setTimeout(() => setShowToast(false), 3000)
  }, [user])

  /**
   * وضع علامة مقروء على إشعار واحد
   * @param {number} id - معرف الإشعار
   */
  const markAsRead = useCallback((id) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, isRead: true } : n)
    )
  }, [])

  /**
   * وضع علامة مقروء على جميع الإشعارات
   */
  const markAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })))
  }, [])

  /**
   * حذف إشعار واحد
   * @param {number} id - معرف الإشعار
   */
  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }, [])

  /**
   * مسح جميع الإشعارات
   */
  const clearAll = useCallback(() => {
    setNotifications([])
  }, [])

  // قيمة السياق المتوفرة للمكونات
  const value = {
    notifications: userNotifications,    // إشعارات المستخدم الحالي
    unreadCount,                         // عدد الإشعارات غير المقروءة
    addNotification,                     // إضافة إشعار جديد
    markAsRead,                           // تحديد كمقروء
    markAllAsRead,                        // تحديد الكل كمقروء
    removeNotification,                  // حذف إشعار
    clearAll,                            // مسح الكل
    showToast,                           // إظهار الإشعار المنبثق
    toastMessage,                        // رسالة الإشعار المنبثق
    toastType,                           // نوع الإشعار المنبثق
    setShowToast                         // دالة للتحكم بإظهار الإشعار
  }

  /**
   * توفير السياق للمكونات الفرعية
   */
  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  )
}

/**
 * hook استخدام سياق الإشعارات
 * @returns {Object} سياق الإشعارات
 * @throwsError إذا تم استخدامه خارج NotificationProvider
 */
export function useNotification() {
  const context = useContext(NotificationContext)
  // التحقق من وجود السياق
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider')
  }
  return context
}

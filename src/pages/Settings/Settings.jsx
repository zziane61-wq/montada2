/**
 * ============================================
 * صفحة الإعدادات - Settings Page
 * ============================================
 * صفحة إعدادات المستخدم وتغيير كلمة المرور
 */

import { useState } from 'react'
// استيراد أدوات التوجيه
import { Navigate, Link } from 'react-router-dom'
// استيراد مكتبة الرسوم المتحركة
import { motion } from 'framer-motion'
// استيراد مكتبة SEO
import { Helmet } from 'react-helmet-async'
// استيراد سياق المصادقة
import { useAuth } from '../../context/AuthContext'
// استيراد سياق الثيم
import { useTheme } from '../../context/ThemeContext'
// استيراد أيقونات lucide
import { 
  User, Lock, Bell, Palette, Shield, Trash2, 
  Save, AlertTriangle, CheckCircle, MessageSquare, Moon
} from 'lucide-react'

/**
 * المكون الرئيسي لصفحة الإعدادات
 */
export default function Settings() {
  // سياق المصادقة
  const { user, isAuthenticated, updateProfile } = useAuth()
  // سياق الثيم
  const { isDark, toggleTheme } = useTheme()
  
  // التحقق من تسجيل الدخول
  if (!isAuthenticated) {
    return <Navigate to="/login" />
  }

  // حالة نموذج البيانات
  const [formData, setFormData] = useState({
    // الاسم
    name: user?.name || '',
    // البريد الإلكتروني
    email: user?.email || '',
    // كلمة المرور القديمة
    oldPassword: '',
    // كلمة المرور الجديدة
    newPassword: '',
    // تأكيد كلمة المرور
    confirmPassword: ''
  })
  
  // حالة الإشعارات
  const [notifications, setNotifications] = useState({
    // إشعارات الردود
    replies: true,
    // إشعارات الإعجابات
    likes: true,
    // إشعاراتMention
    mentions: true,
    // النشرة البريدية
    newsletter: false
  })
  
  // حالة التحميل
  const [isLoading, setIsLoading] = useState(false)
  // رسالة النجاح/الخطأ
  const [message, setMessage] = useState(null)
  // التبويب النشط
  const [activeTab, setActiveTab] = useState('profile')

  /**
   * تحديث حقل النموذج
   * @param {string} field - اسم الحقل
   * @param {any} value - القيمة الجديدة
   */
  const updateField = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  /**
   * حفظ التغييرات
   */
  const handleSave = async () => {
    setIsLoading(true)
    
    // محاكاة الحفظ
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // تحديث الملف الشخصي
    await updateProfile({
      name: formData.name
    })
    
    setIsLoading(false)
    setMessage({ type: 'success', text: 'تم حفظ التغييرات بنجاح' })
    
    // إخفاء الرسالة بعد 3 ثوانٍ
    setTimeout(() => setMessage(null), 3000)
  }

  /**
   * حفظ إعدادات الإشعارات
   */
  const handleNotificationsSave = async () => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 500))
    setIsLoading(false)
    setMessage({ type: 'success', text: 'تم حفظ إعدادات الإشعارات' })
    setTimeout(() => setMessage(null), 3000)
  }

  /**
   * تغيير كلمة المرور
   */
  const handlePasswordChange = async () => {
    // التحقق من كلمة المرور
    if (formData.newPassword !== formData.confirmPassword) {
      setMessage({ type: 'error', text: 'كلمتا المرور غير متطابقتين' })
      return
    }
    
    if (formData.newPassword.length < 6) {
      setMessage({ type: 'error', text: 'يجب أن تكون كلمة المرور 6 أحرف على الأقل' })
      return
    }
    
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsLoading(false)
    
    setMessage({ type: 'success', text: 'تم تغيير كلمة المرور بنجاح' })
    setFormData({
      ...formData,
      oldPassword: '',
      newPassword: '',
      confirmPassword: ''
    })
    setTimeout(() => setMessage(null), 3000)
  }

  return (
    <>
      {/* تعريف العنوان للـ SEO */}
      <Helmet>
        <title>الإعدادات - DevTalk</title>
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* العنوان */}
          <div className="mb-8">
            <h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">
              الإعدادات
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              قم بإدارة حسابك وإعداداتك
            </p>
          </div>

          {/* عرض الرسائل */}
          {message && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mb-4 p-3 rounded-lg flex items-center gap-2 ${
                message.type === 'success' 
                  ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 border border-green-200 dark:border-green-800'
                  : 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800'
              }`}
            >
              {message.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
              {message.text}
            </motion.div>
          )}

          <div className="flex flex-col md:flex-row gap-6">
            {/* قائمة التبويبات - شريط أفقي على الجوال */}
            <div className="md:w-64 flex-shrink-0">
              <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-right transition-colors ${
                    activeTab === 'profile'
                      ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <User className="w-5 h-5" />
                  الملف الشخصي
                </button>
                <button
                  onClick={() => setActiveTab('security')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-right transition-colors ${
                    activeTab === 'security'
                      ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <Lock className="w-5 h-5" />
                  الأمان
                </button>
                <button
                  onClick={() => setActiveTab('notifications')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-right transition-colors ${
                    activeTab === 'notifications'
                      ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <Bell className="w-5 h-5" />
                  الإشعارات
                </button>
                <button
                  onClick={() => setActiveTab('appearance')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-right transition-colors ${
                    activeTab === 'appearance'
                      ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <Palette className="w-5 h-5" />
                  المظهر
                </button>
              </nav>
            </div>

            {/* محتوى التبويبات */}
            <div className="flex-1">
              {/* تبويب الملف الشخصي */}
              {activeTab === 'profile' && (
                <div className="card">
                  <h2 className="font-heading font-semibold text-gray-900 dark:text-white mb-6">
                    الملف الشخصي
                  </h2>
                  
                  {/* صورة الملف الشخصي */}
                  <div className="flex items-center gap-4 mb-6">
                    <img
                      src={user?.avatar}
                      alt={user?.name}
                      className="w-20 h-20 rounded-full"
                    />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{user?.name}</p>
                      <p className="text-sm text-gray-500">{user?.email}</p>
                    </div>
                  </div>

                  {/* نموذج البيانات */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        الاسم
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        البريد الإلكتروني
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        disabled
                        className="input-field bg-gray-100 dark:bg-gray-800 cursor-not-allowed"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                       نبذة عنك
                      </label>
                      <textarea
                        value={user?.bio || ''}
                        rows={3}
                        className="input-field"
                        placeholder="اكتب نبذة عن نفسك..."
                      />
                    </div>
                  </div>

                  {/* زر الحفظ */}
                  <button
                    onClick={handleSave}
                    disabled={isLoading}
                    className="btn-primary mt-6 flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    {isLoading ? 'جاري الحفظ...' : 'حفظ التغييرات'}
                  </button>
                </div>
              )}

              {/* تبويب الأمان */}
              {activeTab === 'security' && (
                <div className="card">
                  <h2 className="font-heading font-semibold text-gray-900 dark:text-white mb-6">
                    الأمان
                  </h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        كلمة المرور الحالية
                      </label>
                      <input
                        type="password"
                        value={formData.oldPassword}
                        onChange={(e) => updateField('oldPassword', e.target.value)}
                        className="input-field"
                        placeholder="أدخل كلمة المرور الحالية"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        كلمة المرور الجديدة
                      </label>
                      <input
                        type="password"
                        value={formData.newPassword}
                        onChange={(e) => updateField('newPassword', e.target.value)}
                        className="input-field"
                        placeholder="أدخل كلمة المرور الجديدة"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        تأكيد كلمة المرور
                      </label>
                      <input
                        type="password"
                        value={formData.confirmPassword}
                        onChange={(e) => updateField('confirmPassword', e.target.value)}
                        className="input-field"
                        placeholder="أعد إدخال كلمة المرور"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handlePasswordChange}
                    disabled={isLoading || !formData.oldPassword || !formData.newPassword}
                    className="btn-primary mt-6 flex items-center gap-2"
                  >
                    <Lock className="w-4 h-4" />
                    {isLoading ? 'جاري التغيير...' : 'تغيير كلمة المرور'}
                  </button>
                </div>
              )}

              {/* تبويب الإشعارات */}
              {activeTab === 'notifications' && (
                <div className="card">
                  <h2 className="font-heading font-semibold text-gray-900 dark:text-white mb-6">
                    إعدادات الإشعارات
                  </h2>
                  
                  <div className="space-y-4">
                    <label className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer">
                      <div className="flex items-center gap-3">
                        <MessageSquare className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">إشعارات الردود</p>
                          <p className="text-sm text-gray-500"> Receive notifications when someone replies to your topics</p>
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifications.replies}
                        onChange={(e) => setNotifications({ ...notifications, replies: e.target.checked })}
                        className="w-5 h-5 rounded text-primary-600"
                      />
                    </label>
                    
                    <label className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer">
                      <div className="flex items-center gap-3">
                        <Bell className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">إشعارات الإعجابات</p>
                          <p className="text-sm text-gray-500"> Receive notifications when someone likes your posts</p>
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifications.likes}
                        onChange={(e) => setNotifications({ ...notifications, likes: e.target.checked })}
                        className="w-5 h-5 rounded text-primary-600"
                      />
                    </label>
                    
                    <label className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer">
                      <div className="flex items-center gap-3">
                        <User className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">إشعاراتMention</p>
                          <p className="text-sm text-gray-500"> Receive notifications when someone mentions you</p>
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifications.mentions}
                        onChange={(e) => setNotifications({ ...notifications, mentions: e.target.checked })}
                        className="w-5 h-5 rounded text-primary-600"
                      />
                    </label>
                  </div>

                  <button
                    onClick={handleNotificationsSave}
                    disabled={isLoading}
                    className="btn-primary mt-6 flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    {isLoading ? 'جاري الحفظ...' : 'حفظ الإعدادات'}
                  </button>
                </div>
              )}

              {/* تبويب المظهر */}
              {activeTab === 'appearance' && (
                <div className="card">
                  <h2 className="font-heading font-semibold text-gray-900 dark:text-white mb-6">
                    إعدادات المظهر
                  </h2>
                  
                  <div className="space-y-4">
                    <label className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer border border-gray-200 dark:border-gray-700">
                      <div className="flex items-center gap-3">
                        {isDark ? (
                          <Moon className="w-5 h-5 text-gray-400" />
                        ) : (
                          <Palette className="w-5 h-5 text-gray-400" />
                        )}
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">الوضع الداكن</p>
                          <p className="text-sm text-gray-500">
                            {isDark ? 'currently using dark mode' : 'currently using light mode'}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={toggleTheme}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          isDark ? 'bg-primary-600' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            isDark ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </label>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

/**
 * ============================================
 * صفحة إنشاء حساب جديد - Register Page
 * ============================================
 * تسمح للمستخدمين الجدد بالتسجيل في المنصة
 * 
 * ملاحظة مهمة:
 * - أول مستخدم يسجل يصبح مديراً تلقائياً
 * - المستخدمين التاليين يصبحون أعضاء عاديين
 * - فقط المدير يمكنه منح صلاحيات المشرفين
 */

import { useState } from 'react'
// استيراد أدوات التوجيه
import { Link, useNavigate } from 'react-router-dom'
// استيراد مكتبة الرسوم المتحركة
import { motion } from 'framer-motion'
// استيراد مكتبة SEO
import { Helmet } from 'react-helmet-async'
// استيراد سياق المصادقة
import { useAuth } from '../../context/AuthContext'
// استيراد أيقونات lucide
import { Eye, EyeOff, MessageSquare, Github, Mail, Lock, User, AlertCircle, Crown } from 'lucide-react'

/**
 * المكون الرئيسي لصفحة التسجيل
 */
export default function Register() {
  // كائن التنقل
  const navigate = useNavigate()
  // سياق المصادقة
  const { register, isLoading } = useAuth()
  
  // حالة بيانات النموذج
  const [formData, setFormData] = useState({
    // اسم المستخدم
    name: '',
    // البريد الإلكتروني
    email: '',
    // كلمة المرور
    password: '',
    // تأكيد كلمة المرور
    confirmPassword: '',
    // الموافقة على الشروط
    agreeTerms: false
  })
  
  // حالة إظهار كلمة المرور
  const [showPassword, setShowPassword] = useState(false)
  // حالة رسالة الخطأ
  const [error, setError] = useState('')
  // حالة رسالة النجاح
  const [successMessage, setSuccessMessage] = useState('')

  /**
   * دالة معالجة تقديم النموذج
   * تتحقق من صحة البيانات وترسلها للتسجيل
   * @param {Object} e - حدث النموذج
   */
  const handleSubmit = async (e) => {
    // منع التحديث الافتراضي للصفحة
    e.preventDefault()
    // مسح رسائل الخطأ السابقة
    setError('')
    setSuccessMessage('')
    
    // التحقق من تعبئة جميع الحقول المطلوبة
    if (!formData.name || !formData.email || !formData.password) {
      setError('يرجى ملء جميع الحقول المطلوبة')
      return
    }

    // التحقق من تطابق كلمات المرور
    if (formData.password !== formData.confirmPassword) {
      setError('كلمتا المرور غير متطابقتين')
      return
    }

    // التحقق من طول كلمة المرور
    if (formData.password.length < 6) {
      setError('يجب أن تكون كلمة المرور 6 أحرف على الأقل')
      return
    }

    // التحقق من الموافقة على الشروط
    if (!formData.agreeTerms) {
      setError('يجب الموافقة على الشروط والأحكام')
      return
    }

    // استدعاء دالة التسجيل من السياق
    const result = await register(
      formData.name, 
      formData.email, 
      formData.password
    )
    
    // التحقق من نجاح التسجيل
    if (result.success) {
      // إذا كان هناك رسالة ترحيبية (أول مستخدم)، اعرضها
      if (result.welcomeMessage) {
        setSuccessMessage(result.welcomeMessage)
        // انتظر قليلاً قبل الانتقال
        setTimeout(() => {
          navigate('/')
        }, 3000)
      } else {
        // الانتقال للصفحة الرئيسية
        navigate('/')
      }
    } else {
      // عرض رسالة الخطأ
      setError(result.error)
    }
  }

  return (
    <>
      {/* تعريف العنوان للـ SEO */}
      <Helmet>
        <title>إنشاء حساب - DevTalk</title>
        <meta name="description" content="أنشئ حسابك في منتدى DevTalk" />
      </Helmet>

      {/* الحاوية الرئيسية */}
      <div className="min-h-screen flex">
        {/* الجانب الأيسر - نموذج التسجيل */}
        <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
          <motion.div
            // تأثير ظهور تدريجي
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md"
          >
            {/* الشعار */}
            <Link to="/" className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center shadow-lg shadow-primary-500/30">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading text-xl font-bold text-gradient">DevTalk</span>
            </Link>

            {/* عنوان الصفحة */}
            <h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white mb-2">
              إنشاء حساب جديد
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              انضم لمجتمع المطورين العرب
            </p>

            {/* عرض رسالة النجاح */}
            {successMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 p-3 mb-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-green-600 dark:text-green-400"
              >
                <Crown className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">{successMessage}</span>
              </motion.div>
            )}

            {/* عرض رسالة الخطأ */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 p-3 mb-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-600 dark:text-red-400"
              >
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">{error}</span>
              </motion.div>
            )}

            {/* نموذج التسجيل */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* حقل الاسم */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  الاسم الكامل
                </label>
                <div className="relative">
                  <User className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="أدخل اسمك الكامل"
                    className="input-field pr-10"
                  />
                </div>
              </div>

              {/* حقل البريد الإلكتروني */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  البريد الإلكتروني
                </label>
                <div className="relative">
                  <Mail className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="أدخل بريدك الإلكتروني"
                    className="input-field pr-10"
                  />
                </div>
              </div>

              {/* حقل كلمة المرور */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  كلمة المرور
                </label>
                <div className="relative">
                  <Lock className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="أدخل كلمة المرور"
                    className="input-field pr-10 pl-10"
                  />
                  {/* زر إظهار/إخفاء كلمة المرور */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* حقل تأكيد كلمة المرور */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  تأكيد كلمة المرور
                </label>
                <div className="relative">
                  <Lock className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    placeholder="أعد إدخال كلمة المرور"
                    className="input-field pr-10"
                  />
                </div>
              </div>

              {/* معلومات حول النظام */}
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <p className="text-xs text-blue-600 dark:text-blue-400">
                  <strong>ملاحظة:</strong> أول مستخدم يسجل في المنتدى يصبح مديراً تلقائياً!
                  يمكنك بعد ذلك تسجيل الدخول وإضافة مشرفين آخرين من لوحة التحكم.
                </p>
              </div>

              {/* الموافقة على الشروط */}
              <div>
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.agreeTerms}
                    onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                    className="w-4 h-4 mt-0.5 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    أوافق على{' '}
                    <Link to="/terms" className="text-primary-600 dark:text-primary-400 hover:underline">الشروط والأحكام</Link>
                    {' '}و{' '}
                    <Link to="/privacy" className="text-primary-600 dark:text-primary-400 hover:underline">سياسة الخصوصية</Link>
                  </span>
                </label>
              </div>

              {/* زر التسجيل */}
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary w-full py-3"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    {/* أيقونة التحميل */}
                    <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    جاري إنشاء الحساب...
                  </span>
                ) : (
                  'إنشاء حساب'
                )}
              </button>
            </form>

            {/* خط فاصل */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400">أو</span>
              </div>
            </div>

            {/* تسجيل الدخول عبر الشبكات الاجتماعية */}
            <div className="grid grid-cols-2 gap-3">
              <button className="btn-secondary flex items-center justify-center gap-2">
                {/* أيقونة Google */}
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </button>
              <button className="btn-secondary flex items-center justify-center gap-2">
                <Github className="w-5 h-5" />
                GitHub
              </button>
            </div>

            {/* رابط تسجيل الدخول */}
            <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-8">
              لديك حساب بالفعل؟{' '}
              <Link to="/login" className="text-primary-600 dark:text-primary-400 hover:underline font-medium">
                سجل دخول
              </Link>
            </p>
          </motion.div>
        </div>

        {/* الجانب الأيمن - صورة توضيحية */}
        <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary-600 to-primary-400 items-center justify-center p-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center text-white max-w-md"
          >
            <div className="w-24 h-24 mx-auto mb-8 bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-sm">
              <MessageSquare className="w-12 h-12" />
            </div>
            <h2 className="text-3xl font-heading font-bold mb-4">
              ابدأ رحلتك معنا
            </h2>
            <p className="text-primary-100 text-lg">
              thousands of developers are waiting for you to join the conversation
            </p>
          </motion.div>
        </div>
      </div>
    </>
  )
}

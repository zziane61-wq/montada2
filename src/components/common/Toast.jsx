// استيراد مكتبات الحركة (Animation) من framer-motion
import { motion, AnimatePresence } from 'framer-motion'
// استيراد سياق الإشعارات للحصول على حالة الإشعارات
import { useNotification } from '../../context/NotificationContext'
// استيراد أيقونات lucide
import { CheckCircle, XCircle, Info, X } from 'lucide-react'

/**
 * مكون الإشعار المنبثق - Toast Notification
 * يعرض إشعارات قصيرة في أسفل الشاشة
 */

// تصدير المكون الافتراضي
export default function Toast() {
  // الحصول على بيانات الإشعار من السياق
  const { showToast, toastMessage, toastType, setShowToast } = useNotification()

  // كائن الأيقونات حسب نوع الإشعار
  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-500" />,    // نجاح - علامة خضراء
    error: <XCircle className="w-5 h-5 text-red-500" />,           // خطأ - علامة حمراء
    info: <Info className="w-5 h-5 text-blue-500" />               // معلومات - علامة زرقاء
  }

  // كائن ألوان الخلفية حسب نوع الإشعار
  const bgColors = {
    success: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800',
    error: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800',
    info: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
  }

  return (
    // AnimatePresence يتيح تأثير الخروج للعنصر
    <AnimatePresence>
      {/* عرض الإشعار فقط عند تفعيله */}
      {showToast && (
        //motion.div يضيف تأثيرات الحركة
        <motion.div
          // حالة البداية - مخفي
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          // حالة النهائية - مرئي
          animate={{ opacity: 1, y: 0, scale: 1 }}
          // حالة الخروج - مخفي
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          // مدة الانتقال
          transition={{ duration: 0.2 }}
          //_position: ثابت في أسفل الشاشة ومنتصف العرض
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
        >
          {/* حاوية الإشعار */}
          <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg ${bgColors[toastType]}`}>
            {/* أيقونة نوع الإشعار */}
            {icons[toastType]}
            {/* نص الإشعار */}
            <p className="text-sm font-medium text-gray-900 dark:text-white">{toastMessage}</p>
            {/* زر إغلاق الإشعار */}
            <button
              onClick={() => setShowToast(false)}
              className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

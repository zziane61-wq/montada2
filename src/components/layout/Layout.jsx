// استيراد Outlet من react-router-dom لعرض المحتوى الفرعي
import { Outlet } from 'react-router-dom'
// استيراد مكتبات الحركة
import { motion, AnimatePresence } from 'framer-motion'
// استيراد المكونات
import Header from './Header'      // رأس الصفحة
import Footer from './Footer'      // ذيل الصفحة
import Toast from '../common/Toast'  // الإشعارات المنبثقة

/**
 * ============================================
 * مكون التخطيط الرئيسي - Layout Component
 * ============================================
 * يوفر الهيكل العام للصفحات:
 * - الرأس (Header) مع التنقل والإشعارات
 * - المحتوى الرئيسي (Main)
 * - الذيل (Footer)
 * - الإشعارات المنبثقة (Toast)
 */

// تصدير المكون الافتراضي
export default function Layout() {
  return (
    // حاوية التطبيق الكاملة
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
      {/* رأس الصفحة - ثابت في الأعلى */}
      <Header />
      
      {/* المحتوى الرئيسي - يتوسع لملء المساحة المتبقية */}
      <main className="flex-1 pt-16">
        {/* AnimatePresence مع mode="wait" يتيح انتقالات بين الصفحات */}
        <AnimatePresence mode="wait">
          {/*motion.div يضيف تأثير حركي للت transitions
            initial: حالة البداية - شفاف ومتحرك قليلاً للأسفل
            animate: الحالة النهائية - مرئي وموضع طبيعي
            exit: حالة الخروج - مخفي ومتحرك للأعلى */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {/* Outlet يستبدل بالمكون الفرعي بناءً على المسار */}
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      
      {/* ذيل الصفحة */}
      <Footer />
      {/* مكون الإشعارات المنبثقة */}
      <Toast />
    </div>
  )
}

// استيراد Link للتنقل الداخلي
import { Link } from 'react-router-dom'
// استيراد الأيقونات من lucide-react
import { MessageSquare, Github, Twitter, Linkedin, Heart } from 'lucide-react'

/**
 * ============================================
 * مكون ذيل الصفحة - Footer Component
 * ============================================
 * يعرض:
 * - معلومات المنتدى والروابط الاجتماعية
 * - روابط سريعة
 * - موارد المساعدة
 * - حقوق الملكية
 */

/**
 * دالة تصدير المكون الافتراضي
 */
export default function Footer() {
  return (
    // حاوية ذيل الصفحة
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      {/* الحاوية الرئيسية */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* محتوى الذيل الرئيسي - شبكة من 4 أعمدة */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* العمود الأول والثاني: العلامة التجارية */}
          <div className="col-span-1 md:col-span-2">
            {/* شعار المنتدى */}
            <Link to="/" className="flex items-center gap-2">
              {/* أيقونة الشعار */}
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center shadow-lg shadow-primary-500/30">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              {/* اسم المنتدى */}
              <span className="font-heading text-xl font-bold text-gradient">DevTalk</span>
            </Link>
            {/* وصف المنتدى */}
            <p className="mt-4 text-gray-600 dark:text-gray-400 text-sm leading-relaxed max-w-md">
              منتدى المطورين العرب - مجتمع للمطورين العرب لتبادل الخبرات والمعرفة. 
              انضم إلينا وشارك معرفتك مع آلاف المطورين.
            </p>
            {/* روابط وسائل التواصل الاجتماعي */}
            <div className="flex items-center gap-4 mt-6">
              <SocialLink href="https://github.com" icon={<Github className="w-5 h-5" />} label="GitHub" />
              <SocialLink href="https://twitter.com" icon={<Twitter className="w-5 h-5" />} label="Twitter" />
              <SocialLink href="https://linkedin.com" icon={<Linkedin className="w-5 h-5" />} label="LinkedIn" />
            </div>
          </div>

          {/* العمود الثالث: الروابط السريعة */}
          <div>
            <h3 className="font-heading font-semibold text-gray-900 dark:text-white mb-4">
              روابط سريعة
            </h3>
            <ul className="space-y-3">
              <FooterLink to="/">الرئيسية</FooterLink>
              <FooterLink to="/category/1">تطوير الويب</FooterLink>
              <FooterLink to="/category/2">تطوير التطبيقات</FooterLink>
              <FooterLink to="/category/3">الذكاء الاصطناعي</FooterLink>
              <FooterLink to="/search">البحث</FooterLink>
            </ul>
          </div>

          {/* العمود الرابع: الموارد */}
          <div>
            <h3 className="font-heading font-semibold text-gray-900 dark:text-white mb-4">
              الموارد
            </h3>
            <ul className="space-y-3">
              <FooterLink to="/help">المساعدة</FooterLink>
              <FooterLink to="/rules">قواعد المنتدى</FooterLink>
              <FooterLink to="/privacy">سياسة الخصوصية</FooterLink>
              <FooterLink to="/contact">اتصل بنا</FooterLink>
            </ul>
          </div>
        </div>

        {/* الشريط السفلي - الحقوق */}
        <div className="py-6 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* نص الحقوق */}
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © 2024 DevTalk. جميع الحقوق محفوظة.
          </p>
          {/* نص المصنوع بـ */}
          <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
            صنع بـ <Heart className="w-4 h-4 text-red-500 fill-current" /> للمطورين
          </p>
        </div>
      </div>
    </footer>
  )
}

/**
 * مكون رابط التواصل الاجتماعي
 * @param {string} href - رابط الموقع الخارجي
 * @param {JSX} icon - أيقونة الموقع
 * @param {string} label - نص التسمية
 */
function SocialLink({ href, icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 rounded-lg bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
      aria-label={label}
    >
      {icon}
    </a>
  )
}

/**
 * مكون رابط الذيل
 * @param {string} to - مسار الرابط الداخلي
 * @param {ReactNode} children - محتوى الرابط
 */
function FooterLink({ to, children }) {
  return (
    <li>
      <Link
        to={to}
        className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
      >
        {children}
      </Link>
    </li>
  )
}

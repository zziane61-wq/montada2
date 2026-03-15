// استيراد Link للتنقل
import { Link } from 'react-router-dom'
// استيراد الحركة
import { motion } from 'framer-motion'
// استيراد دوال البيانات
import { getCategoryById } from '../../data/mockData'
import { findUserById } from '../../data/usersDatabase'
// استيراد الأيقونات
import { MessageSquare, Eye, Heart, Clock, Pin } from 'lucide-react'

/**
 * ============================================
 * مكون بطاقة الموضوع - TopicCard Component
 * ============================================
 * يعرض موضوع واحد بشكل بطاقة تفاعلية
 * تتضمن: العنوان، المعاينة، الكاتب، الفئة، الإحصائيات
 */

/**
 * دالة إزالة وسم التنسيق للمعاينة
 * تزيل علامات التنسيق مثل [color:#fff] و [/color]
 * @param {string} content - المحتوى الأصلي
 * @returns {string} المحتوى بدون تنسيق
 */
const stripFormattingTags = (content) => {
  if (!content) return ''
  return content
    .replace(/\[\/\w+\]/g, '') // إزالة وسم الإغلاق مثل [/color]
    .replace(/\[\w+(?::[^\]]+)?\]/g, '') // إزالة وسم الفتح مثل [color:#fff]
}

/**
 * مكون بطاقة الموضوع
 * @param {Object} topic - بيانات الموضوع
 */
export default function TopicCard({ topic }) {
  // جلب بيانات الفئة
  const category = getCategoryById(topic.categoryId)
  // استخدام قاعدة بيانات المستخدمين الحقيقية
  const author = findUserById(topic.authorId)

  /**
   * تنسيق التاريخ
   * يحول التاريخ لنص "منذ X دقيقة/ساعة/يوم"
   */
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diff = Math.floor((now - date) / 1000)
    
    if (diff < 60) return 'الآن'
    if (diff < 3600) return `منذ ${Math.floor(diff / 60)} دقيقة`
    if (diff < 86400) return `منذ ${Math.floor(diff / 3600)} ساعة`
    if (diff < 604800) return `منذ ${Math.floor(diff / 86400)} أيام`
    return date.toLocaleDateString('ar-SA')
  }

  return (
    // motion.div يضيف تأثير حركة عند التحويل
    <motion.div
      whileHover={{ scale: 1.01 }}  // تكبير طفيف عند التحويل
      transition={{ duration: 0.2 }}
    >
      {/* رابط前往 صفحة الموضوع */}
      <Link
        to={`/topic/${topic.id}`}
        className="block card group"
      >
        {/* الحاوية الرئيسية */}
        <div className="flex items-start gap-4">
          {/* صورة الكاتب الرمزية */}
          <img
            src={author?.avatar}
            alt={author?.name}
            className="w-10 h-10 rounded-full ring-2 ring-gray-100 dark:ring-gray-800 flex-shrink-0"
          />

          {/* المحتوى */}
          <div className="flex-1 min-w-0">
            {/* الصف العلوي */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                {/* العنوان المثبت والفئة */}
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  {/* إذا كان الموضوع مثبتاً */}
                  {topic.isPinned && (
                    <span className="inline-flex items-center gap-1 text-xs text-primary-600 dark:text-primary-400">
                      <Pin className="w-3 h-3" />
                      مثبت
                    </span>
                  )}
                  {/* إذا كانت الفئة موجودة */}
                  {category && (
                    <span 
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ 
                        backgroundColor: `${category.color}15`, 
                        color: category.color 
                      }}
                    >
                      {category.name}
                    </span>
                  )}
                </div>

                {/* عنوان الموضوع */}
                <h3 className="font-heading font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
                  {topic.title}
                </h3>

                {/* معاينة المحتوى */}
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                  {stripFormattingTags(topic.content).substring(0, 150)}...
                </p>
              </div>
            </div>

            {/* ذيل البطاقة - المعلومات والإحصائيات */}
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100 dark:border-gray-800">
              {/* معلومات الكاتب والتاريخ */}
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {author?.name}
                </span>
                <span className="text-xs text-gray-400 dark:text-gray-500">
                  {formatDate(topic.createdAt)}
                </span>
              </div>
              
              {/* الإحصائيات */}
              <div className="flex items-center gap-4 text-xs text-gray-400">
                {/* عدد الردود */}
                <span className="flex items-center gap-1">
                  <MessageSquare className="w-4 h-4" />
                  {topic.replyCount}
                </span>
                {/* عدد المشاهدات */}
                <span className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {topic.views}
                </span>
                {/* عدد الإعجابات */}
                <span className="flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  {topic.likes}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

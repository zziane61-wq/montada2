/**
 * مكون مؤشر التحميل - Loading Spinner
 * يعرض مؤشر تحttier أثناء تحميل البيانات
 */

// تصدير المكون الافتراضي
export default function LoadingSpinner() {
  return (
    // حاوية كاملة الارتفاع مع توسيط المحتوى
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        {/* دوامة التحميل - تدور تلقائياً بفضل animate-spin */}
        <div className="w-12 h-12 border-4 border-primary-200 dark:border-primary-800 border-t-primary-600 dark:border-t-primary-400 rounded-full animate-spin"></div>
        {/* نص التحميل */}
        <p className="text-gray-500 dark:text-gray-400">جاري التحميل...</p>
      </div>
    </div>
  )
}

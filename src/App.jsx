// استيراد المكتبات اللازمة من React
// استخدام Suspense و lazy لتحميل الصفحات عند الحاجة (تحميل كسول)
import { Suspense, lazy } from 'react'
// استيراد نظام التوجيه من react-router-dom
import { Routes, Route } from 'react-router-dom'
// استيراد مكون التخطيط الرئيسي
import Layout from './components/layout/Layout'
// استيراد مكون مؤشر التحميل
import LoadingSpinner from './components/common/LoadingSpinner'

// تحميل الصفحات بشكل كسول (Lazy Loading) لتحسين الأداء
// يتم تحميل كل صفحة فقط عند الوصول إليها
const Home = lazy(() => import('./pages/Home/Home'))              // الصفحة الرئيسية
const Category = lazy(() => import('./pages/Category/Category'))    // صفحة الفئات
const Topic = lazy(() => import('./pages/Topic/Topic'))             // صفحة الموضوع
const EditTopic = lazy(() => import('./pages/Topic/EditTopic'))     // صفحة تعديل الموضوع
const Login = lazy(() => import('./pages/Auth/Login'))              // صفحة تسجيل الدخول
const Register = lazy(() => import('./pages/Auth/Register'))        // صفحة التسجيل
const Profile = lazy(() => import('./pages/Profile/Profile'))       // صفحة الملف الشخصي
const Admin = lazy(() => import('./pages/Admin/Admin'))             // صفحة الإدارة
const Search = lazy(() => import('./pages/Search/Search'))          // صفحة البحث
const Settings = lazy(() => import('./pages/Settings/Settings'))    // صفحة الإعدادات

// المكون الرئيسي للتطبيق
function App() {
  return (
    // Suspense يعرض مؤشر التحميل أثناء تحميل الصفحات الكسولة
    <Suspense fallback={<LoadingSpinner />}>
      {/* نظام التوجيه - يحدد أي مكون يتم عرضه بناءً على المسار */}
      <Routes>
        {/* الصفحات المصادقة - بدون تخطيط (Layout) */}
        <Route path="/login" element={<Login />} />           // صفحة تسجيل الدخول
        <Route path="/register" element={<Register />} />     // صفحة التسجيل
        
        {/* الصفحات الرئيسية - مع التخطيط (Header و Footer) */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />                                // الصفحة الرئيسية
          <Route path="/category/:id" element={<Category />} />                // صفحة الفئة (مع معرف)
          <Route path="/topic/:id" element={<Topic />} />                      // صفحة الموضوع (مع معرف)
          <Route path="/topic/:id/edit" element={<EditTopic />} />             // تعديل الموضوع
          <Route path="/profile/:id?" element={<Profile />} />                 // الملف الشخصي (المعرف اختياري)
          <Route path="/search" element={<Search />} />                        // صفحة البحث
          <Route path="/admin" element={<Admin />} />                          // صفحة الإدارة
          <Route path="/settings" element={<Settings />} />                    // صفحة الإعدادات
        </Route>
        
        {/* صفحة 404 - عند عدم العثور على المسار */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}

// مكون صفحة 404 - الصفحة غير موجودة
function NotFound() {
  return (
    // حاوية كاملة الارتفاع مع توسيط المحتوى
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        {/* عنوان الخطأ 404 */}
        <h1 className="text-6xl font-heading font-bold text-primary-600 dark:text-primary-400">404</h1>
        {/* رسالة الخطأ */}
        <p className="text-xl text-gray-600 dark:text-gray-400 mt-4">الصفحة غير موجودة</p>
        {/* رابط العودة للصفحة الرئيسية */}
        <a href="/" className="btn-primary mt-6 inline-block">
          العودة للرئيسية
        </a>
      </div>
    </div>
  )
}

// تصدير المكون الافتراضي لاستخدامه في main.jsx
export default App

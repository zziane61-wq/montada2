// استيراد مكتبة React الأساسية
import React from 'react'
// استيراد ReactDOM للتعامل مع DOM (Document Object Model)
// يُستخدم لتحويل مكونات React إلى عناصر HTML حقيقية
import ReactDOM from 'react-dom/client'
// استيراد BrowserRouter لتمكين التوجيه في المتصفح
// يتيح التنقل بين الصفحات بدون إعادة تحميل الصفحة
import { BrowserRouter } from 'react-router-dom'
// استيراد HelmetProvider لإدارة عنوان الصفحة ومحرك البحث (SEO)
import { HelmetProvider } from 'react-helmet-async'
// استيراد المكون الرئيسي App
import App from './App'
// استيراد مزود السمة (Theme Provider) لإدارة الوضع الداكن/الفاتح
import { ThemeProvider } from './context/ThemeContext'
// استيراد مزود المصادقة (Auth Provider) لإدارة حالة تسجيل الدخول
import { AuthProvider } from './context/AuthContext'
// استيراد مزود الإشعارات (Notification Provider) لإدارة الإشعارات
import { NotificationProvider } from './context/NotificationContext'
// استيراد ملف الأنماط CSS الرئيسي
import './index.css'

// إنشاء جذر التطبيق في عنصر DOM الذي يحمل id="root"
// هذا هو العنصر الذي سيتم تحميل التطبيق فيه
ReactDOM.createRoot(document.getElementById('root')).render(
  // React.StrictMode يقوم بتشغيل فحوصات إضافية في وضع التطوير
  // يساعد في اكتشاف المشاكل المحتملة في الكود
  <React.StrictMode>
    {/* HelmetProvider يتيح استخدام مكون Helmet لإدارة عنوان الصفحة */}
    <HelmetProvider>
      {/* BrowserRouter يحيط بالتطبيق لتمكين نظام التوجيه */}
      <BrowserRouter>
        {/* ThemeProvider يوفر سياق السمة (الداكن/الفاتح) لجميع المكونات */}
        <ThemeProvider>
          {/* AuthProvider يوفر سياق المصادقة (تسجيل الدخول) لجميع المكونات */}
          <AuthProvider>
            {/* NotificationProvider يوفر سياق الإشعارات لجميع المكونات */}
            <NotificationProvider>
              {/* المكون الرئيسي App */}
              <App />
            </NotificationProvider>
          </AuthProvider>
        </ThemeProvider>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>,
)

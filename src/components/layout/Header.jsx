// استيراد useState لإدارة الحالة
import { useState } from 'react'
// استيراد أدوات التوجيه
import { Link, useNavigate } from 'react-router-dom'
// استيراد مكتبات الحركة
import { motion, AnimatePresence } from 'framer-motion'
// استيراد سياقات الحالة
import { useTheme } from '../../context/ThemeContext'        // سياق السمة
import { useAuth } from '../../context/AuthContext'          // سياق المصادقة
import { useNotification } from '../../context/NotificationContext'  // سياق الإشعارات
// استيراد الأيقونات
import { Search, Bell, Sun, Moon, Menu, X, User, LogOut, Settings, Plus, MessageSquare } from 'lucide-react'

/**
 * ============================================
 * مكون رأس الصفحة - Header Component
 * ============================================
 * يعرض:
 * - الشعار والعلامة التجارية
 * - التنقل الرئيسي (سطح المكتب)
 * - شريط البحث
 * - تبديل السمة (فاتح/داكن)
 * - الإشعارات
 * - قائمة المستخدم
 * - قائمة الجوال
 */

/**
 * دالة تصدير المكون الافتراضي
 */
export default function Header() {
  // استيراد دوال السمة
  const { theme, toggleTheme, isDark } = useTheme()
  // استيراد دوال المصادقة
  const { user, isAuthenticated, logout } = useAuth()
  // استيراد دوال الإشعارات
  const { notifications, unreadCount, markAsRead } = useNotification()
  // استيراد أداة التنقل
  const navigate = useNavigate()
  
  // حالات التحكم في القوائم المنبثقة
  const [isMenuOpen, setIsMenuOpen] = useState(false)           // قائمة الجوال
  const [isSearchOpen, setIsSearchOpen] = useState(false)       // شريط البحث
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)  // قائمة الإشعارات
  const [isProfileOpen, setIsProfileOpen] = useState(false)     // قائمة الملف الشخصي
  const [searchQuery, setSearchQuery] = useState('')            // نص البحث

  /**
   * معالجة البحث
   * تنقل المستخدم لصفحة البحث مع الاستعلام
   */
  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`)
      setIsSearchOpen(false)
      setSearchQuery('')
    }
  }

  /**
   * تنسيق الوقت منذ الإشعار
   * يحول التاريخ لنص مثل "منذ 5 دقائق"
   */
  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diff = Math.floor((now - date) / 1000)
    
    if (diff < 60) return 'الآن'
    if (diff < 3600) return `${Math.floor(diff / 60)} دقيقة`
    if (diff < 86400) return `${Math.floor(diff / 3600)} ساعة`
    return `${Math.floor(diff / 86400)} يوم`
  }

  return (
    // رأس الصفحة الثابت
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-gray-200/50 dark:border-gray-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* الصف الرئيسي */}
        <div className="flex items-center justify-between h-16">
          {/* الشعار */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center shadow-lg shadow-primary-500/30 group-hover:scale-105 transition-transform">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <span className="font-heading text-xl font-bold text-gradient">DevTalk</span>
          </Link>

          {/* التنقل (يخفي في الجوال) */}
          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/">الرئيسية</NavLink>
            <NavLink to="/category/1">تطوير الويب</NavLink>
            <NavLink to="/category/2">التطبيقات</NavLink>
            <NavLink to="/category/3">الذكاء الاصطناعي</NavLink>
          </nav>

          {/* القسم الأيمن - أدوات المستخدم */}
          <div className="flex items-center gap-2">
            {/* البحث (يخفي في شاشات XS) */}
            <div className="relative hidden xs:block sm:block">
              <AnimatePresence>
                {/* إذا كان البحث مفتوحاً، اعرض حقل الإدخال */}
                {isSearchOpen ? (
                  <motion.form
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 280, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleSearch}
                    className="flex items-center"
                  >
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="ابحث في المنتدى..."
                      className="input-field pl-10 pr-4 py-2 w-full text-sm"
                      autoFocus
                    />
                    <Search className="w-4 h-4 text-gray-400 absolute right-3" />
                  </motion.form>
                ) : (
                  // زر فتح البحث
                  <button
                    onClick={() => setIsSearchOpen(true)}
                    className="btn-ghost p-2"
                    aria-label="بحث"
                  >
                    <Search className="w-5 h-5" />
                  </button>
                )}
              </AnimatePresence>
            </div>

            {/* تبديل السمة (فاتح/داكن) */}
            <button
              onClick={toggleTheme}
              className="btn-ghost p-2 rounded-lg"
              aria-label={isDark ? 'الوضع الفاتح' : 'الوضع الداكن'}
            >
              <AnimatePresence mode="wait">
                {/* عرض الشمس في الوضع الداكن */}
                {isDark ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun className="w-5 h-5 text-amber-500" />
                  </motion.div>
                ) : (
                  // عرض القمر في الوضع الفاتح
                  <motion.div
                    key="moon"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon className="w-5 h-5 text-gray-600" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

            {/* الإشعارات (يظهر فقط للمستخدمين المسجلين) */}
            {isAuthenticated && (
              <div className="relative">
                <button
                  onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                  className="btn-ghost p-2 rounded-lg relative"
                  aria-label="الإشعارات"
                >
                  <Bell className="w-5 h-5" />
                  {/* عداد الإشعارات غير المقروءة */}
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {/* قائمة الإشعارات المنبثقة */}
                <AnimatePresence>
                  {isNotificationsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 mt-2 w-80 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
                    >
                      <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                        <h3 className="font-heading font-semibold">الإشعارات</h3>
                        <button className="text-sm text-primary-600 dark:text-primary-400 hover:underline">
                          تعليم الكل كمقروء
                        </button>
                      </div>
                      <div className="max-h-80 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="p-4 text-center text-gray-500">
                            لا توجد إشعارات
                          </div>
                        ) : (
                          notifications.slice(0, 5).map((notification) => (
                            <div
                              key={notification.id}
                              onClick={() => markAsRead(notification.id)}
                              className={`p-4 border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer ${
                                !notification.isRead ? 'bg-primary-50/50 dark:bg-primary-900/10' : ''
                              }`}
                            >
                              <p className="text-sm font-medium">{notification.title}</p>
                              <p className="text-xs text-gray-500 mt-1">{notification.message}</p>
                              <p className="text-xs text-gray-400 mt-1">{formatTimeAgo(notification.createdAt)}</p>
                            </div>
                          ))
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* قائمة المستخدم (يظهر فقط للمستخدمين المسجلين) */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2 btn-ghost p-1 rounded-lg"
                >
                  <img
                    src={user?.avatar}
                    alt={user?.name}
                    className="w-8 h-8 rounded-full ring-2 ring-primary-500/30"
                  />
                  <span className="hidden lg:block text-sm font-medium">{user?.name}</span>
                </button>

                {/* قائمة الملف الشخصي المنبثقة */}
                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 mt-2 w-56 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
                    >
                      {/* معلومات المستخدم */}
                      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                        <p className="font-medium">{user?.name}</p>
                        <p className="text-sm text-gray-500">{user?.email}</p>
                      </div>
                      {/* خيارات المستخدم */}
                      <div className="p-2">
                        <Link
                          to={`/profile/${user?.id}`}
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                        >
                          <User className="w-4 h-4" />
                          <span className="text-sm">ملفي الشخصي</span>
                        </Link>
                        <Link
                          to="/settings"
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                        >
                          <Settings className="w-4 h-4" />
                          <span className="text-sm">الإعدادات</span>
                        </Link>
                        {/* رابط لوحة التحكم للمدير */}
                        {user?.role === 'admin' && (
                          <Link
                            to="/admin"
                            onClick={() => setIsProfileOpen(false)}
                            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-primary-600 dark:text-primary-400"
                          >
                            <Settings className="w-4 h-4" />
                            <span className="text-sm">لوحة التحكم</span>
                          </Link>
                        )}
                        <button
                          onClick={() => {
                            logout()
                            setIsProfileOpen(false)
                            navigate('/')
                          }}
                          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 w-full text-red-600 dark:text-red-400"
                        >
                          <LogOut className="w-4 h-4" />
                          <span className="text-sm">تسجيل الخروج</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              // أزرار تسجيل الدخول والتسجيل للزوار
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-ghost text-sm hidden sm:block">
                  تسجيل دخول
                </Link>
                <Link to="/register" className="btn-primary text-sm">
                  حساب جديد
                </Link>
              </div>
            )}

            {/* زر قائمة الجوال (يظهر فقط في الشاشات الصغيرة) */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="btn-ghost p-2 rounded-lg md:hidden"
              aria-label="القائمة"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* قائمة الجوال (تظهر عند تفعيلها) */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden py-4 border-t border-gray-200 dark:border-gray-700"
            >
              <nav className="flex flex-col gap-1">
                <MobileNavLink to="/" onClick={() => setIsMenuOpen(false)}>الرئيسية</MobileNavLink>
                <MobileNavLink to="/category/1" onClick={() => setIsMenuOpen(false)}>تطوير الويب</MobileNavLink>
                <MobileNavLink to="/category/2" onClick={() => setIsMenuOpen(false)}>التطبيقات</MobileNavLink>
                <MobileNavLink to="/category/3" onClick={() => setIsMenuOpen(false)}>الذكاء الاصطناعي</MobileNavLink>
              </nav>
              
              {/* بحث الجوال */}
              <form onSubmit={handleSearch} className="mt-4">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="ابحث في المنتدى..."
                    className="input-field pl-10"
                  />
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}

/**
 * مكون رابط التنقل (للشاشات الكبيرة)
 * @param {string} to - مسار الرابط
 * @param {ReactNode} children - محتوى الرابط
 */
function NavLink({ to, children }) {
  return (
    <Link
      to={to}
      className="px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
    >
      {children}
    </Link>
  )
}

/**
 * مكون رابط التنقل (للجوال)
 * @param {string} to - مسار الرابط
 * @param {Function} onClick - دالة النقر
 * @param {ReactNode} children - محتوى الرابط
 */
function MobileNavLink({ to, onClick, children }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="px-4 py-3 text-base font-medium text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
    >
      {children}
    </Link>
  )
}

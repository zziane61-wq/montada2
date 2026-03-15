/**
 * ============================================
 * صفحة لوحة تحكم المدير - Admin Dashboard
 * ============================================
 * هذه الصفحة تسمح للمدير بإدارة المستخدمين
 * وإعطاء صلاحيات المشرفين للآخرين
 */

import { useState, useEffect } from 'react'
// استيراد أدوات التوجيه
import { Link, Navigate } from 'react-router-dom'
// استيراد مكتبة الرسوم المتحركة
import { motion } from 'framer-motion'
// استيراد مكتبة SEO
import { Helmet } from 'react-helmet-async'
// استيراد سياق المصادقة
import { useAuth } from '../../context/AuthContext'
// استيراد دوال قاعدة البيانات
import {
  getAllUsers,
  getUsersStats,
  updateUserRole,
  deleteUser,
  getRoleNameArabic,
  getRoleColor,
  USER_ROLES,
  findUserById
} from '../../data/usersDatabase'
// استيراد البيانات الوهمية
import { topics, categories } from '../../data/mockData'
// استيراد دوال إدارة المواضيع
import { 
  getPendingTopics,
  updateTopicStatus,
  deleteTopic,
  initializeTopicsDatabase,
  getForumStats,
  TOPIC_STATUS
} from '../../data/topicsDatabase'
// استيراد أيقونات lucide
import { 
  Users, FileText, MessageSquare, Shield, TrendingUp,
  Settings, Search, Trash2, Edit, AlertTriangle,
  Crown, UserCircle, CheckCircle, XCircle, RefreshCw, Eye
} from 'lucide-react'

// دالة لإزالة وسم التنسيق للمعاينة
const stripFormattingTags = (content) => {
  if (!content) return ''
  return content
    .replace(/\[\/\w+\]/g, '') // إزالة وسم الإغلاق
    .replace(/\[\w+(?::[^\]]+)?\]/g, '') // إزالة وسم الفتح
}

/**
 * المكون الرئيسي للوحة التحكم
 */
export default function Admin() {
  // سياق المصادقة
  const { isAdmin, user } = useAuth()
  // التبويب النشط
  const [activeTab, setActiveTab] = useState('dashboard')
  // المستخدمون
  const [usersList, setUsersList] = useState([])
  // الإحصائيات
  const [stats, setStats] = useState({ total: 0, admins: 0, moderators: 0, members: 0 })
  // حالة التحميل
  const [isLoading, setIsLoading] = useState(false)
  // رسالة النجاح/الخطأ
  const [message, setMessage] = useState(null)
  // المستخدم المحدد للتعديل
  const [selectedUser, setSelectedUser] = useState(null)
  // البحث
  const [searchQuery, setSearchQuery] = useState('')
  // المواضيع المعلقة
  const [pendingTopics, setPendingTopics] = useState([])

  // التحقق من صلاحية المدير
  if (!isAdmin) {
    return <Navigate to="/" />
  }

  /**
   * تحميل بيانات المستخدمين
   */
  const loadUsers = () => {
    setIsLoading(true)
    const users = getAllUsers()
    const usersStats = getUsersStats()
    setUsersList(users)
    setStats(usersStats)
    // تحميل المواضيع المعلقة
    initializeTopicsDatabase()
    const pending = getPendingTopics()
    setPendingTopics(pending)
    setIsLoading(false)
  }

  // تحميل البيانات عند بدء المكون
  useEffect(() => {
    loadUsers()
  }, [])

  /**
   * اعتماد موضوع
   * @param {number} topicId - رقم الموضوع
   */
  const handleApproveTopic = async (topicId) => {
    const result = updateTopicStatus(topicId, TOPIC_STATUS.APPROVED, user.id)
    
    if (result.success) {
      setMessage({ type: 'success', text: result.message })
      loadUsers()
    } else {
      setMessage({ type: 'error', text: result.error })
    }
    
    setTimeout(() => setMessage(null), 3000)
  }

  /**
   * رفض موضوع
   * @param {number} topicId - رقم الموضوع
   */
  const handleRejectTopic = async (topicId) => {
    if (!window.confirm('هل أنت متأكد من رفض هذا الموضوع؟')) return
    
    const result = updateTopicStatus(topicId, TOPIC_STATUS.REJECTED, user.id)
    
    if (result.success) {
      setMessage({ type: 'success', text: result.message })
      loadUsers()
    } else {
      setMessage({ type: 'error', text: result.error })
    }
    
    setTimeout(() => setMessage(null), 3000)
  }

  /**
   * حذف موضوع
   * @param {number} topicId - رقم الموضوع
   */
  const handleDeleteTopic = async (topicId) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا الموضوع؟')) return
    
    const result = deleteTopic(topicId)
    
    if (result.success) {
      setMessage({ type: 'success', text: result.message })
      loadUsers()
    } else {
      setMessage({ type: 'error', text: result.error })
    }
    
    setTimeout(() => setMessage(null), 3000)
  }

  /**
   * تغيير دور مستخدم
   * @param {number} targetUserId - رقم تعريف المستخدم المستهدف
   * @param {string} newRole - الدور الجديد
   */
  const handleRoleChange = async (targetUserId, newRole) => {
    if (!user) return
    
    const result = await updateUserRole(targetUserId, newRole, user.id)
    
    if (result.success) {
      setMessage({ type: 'success', text: result.message })
      loadUsers() // إعادة تحميل البيانات
    } else {
      setMessage({ type: 'error', text: result.error })
    }
    
    // إخفاء الرسالة بعد 3 ثوانٍ
    setTimeout(() => setMessage(null), 3000)
  }

  /**
   * حذف مستخدم
   * @param {number} userId - رقم تعريف المستخدم
   */
  const handleDeleteUser = async (userId) => {
    // التحقق إذا كان المستخدم يحذف نفسه
    const isSelf = userId === user?.id
    
    // رسالة التأكيد
    const confirmMessage = isSelf 
      ? 'هل أنت متأكد من حذف حسابك؟ سيتم تسجيل خروجك تلقائياً.'
      : 'هل أنت متأكد من حذف هذا المستخدم؟'
    
    // تأكيد الحذف
    if (!window.confirm(confirmMessage)) return
    
    const result = await deleteUser(userId)
    
    if (result.success) {
      setMessage({ type: 'success', text: result.message })
      
      // إذا كان المستخدم يحذف نفسه، يتم تسجيل الخروج
      if (isSelf) {
        setTimeout(() => {
          window.location.href = '/login'
        }, 1500)
      } else {
        loadUsers()
      }
    } else {
      setMessage({ type: 'error', text: result.error })
    }
    
    setTimeout(() => setMessage(null), 3000)
  }

  // تصفية المستخدمين حسب البحث
  const filteredUsers = usersList.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  /**
   * الحصول على أيقونة الدور
   */
  const getRoleIcon = (role) => {
    switch (role) {
      case USER_ROLES.ADMIN:
        return <Crown className="w-4 h-4" />
      case USER_ROLES.MODERATOR:
        return <Shield className="w-4 h-4" />
      default:
        return <UserCircle className="w-4 h-4" />
    }
  }

  return (
    <>
      {/* تعريف العنوان للـ SEO */}
      <Helmet>
        <title>لوحة التحكم - DevTalk</title>
      </Helmet>

      {/* الحاوية الرئيسية */}
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* العنوان */}
          <div className="mb-8">
            <h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">
              لوحة التحكم - المدير
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              مرحباً بك، {user?.name} 👑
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
              {message.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
              {message.text}
            </motion.div>
          )}

          {/* شبكة الإحصائيات */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard 
              icon={<Users className="w-6 h-6" />}
              label="إجمالي المستخدمين"
              value={stats.total}
              color="primary"
            />
            <StatCard 
              icon={<Crown className="w-6 h-6" />}
              label="المدراء"
              value={stats.admins}
              color="red"
            />
            <StatCard 
              icon={<Shield className="w-6 h-6" />}
              label="المشرفون"
              value={stats.moderators}
              color="amber"
            />
            <StatCard 
              icon={<UserCircle className="w-6 h-6" />}
              label="الأعضاء"
              value={stats.members}
              color="green"
            />
          </div>

          {/* أزرار التبويب */}
          <div className="flex items-center gap-2 mb-6 border-b border-gray-200 dark:border-gray-800 overflow-x-auto">
            <AdminTab 
              active={activeTab === 'dashboard'} 
              onClick={() => setActiveTab('dashboard')}
              icon={<TrendingUp className="w-4 h-4" />}
              label="لوحة التحكم"
            />
            <AdminTab 
              active={activeTab === 'users'} 
              onClick={() => setActiveTab('users')}
              icon={<Users className="w-4 h-4" />}
              label="المستخدمين"
            />
            <AdminTab 
              active={activeTab === 'topics'} 
              onClick={() => setActiveTab('topics')}
              icon={<FileText className="w-4 h-4" />}
              label="المواضيع"
            />
            {pendingTopics.length > 0 && (
              <AdminTab 
                active={activeTab === 'pending'} 
                onClick={() => setActiveTab('pending')}
                icon={<AlertTriangle className="w-4 h-4" />}
                label={`الموافقة (${pendingTopics.length})`}
              />
            )}
            <AdminTab 
              active={activeTab === 'reports'} 
              onClick={() => setActiveTab('reports')}
              icon={<AlertTriangle className="w-4 h-4" />}
              label="التقارير"
            />
          </div>

          {/* محتوى التبويبات */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* لوحة التحكم الرئيسية */}
            {activeTab === 'dashboard' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* أحدث المستخدمين */}
                <div className="card">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-heading font-semibold text-gray-900 dark:text-white">
                      أحدث المستخدمين
                    </h2>
                    <button 
                      onClick={() => { loadUsers(); setActiveTab('users'); }}
                      className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
                    >
                      <RefreshCw className="w-3 h-3" />
                      تحديث
                    </button>
                  </div>
                  <div className="space-y-4">
                    {filteredUsers.slice(0, 5).map(u => (
                      <div key={u.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
                        <img src={u.avatar} alt={u.name} className="w-10 h-10 rounded-full" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 dark:text-white truncate">{u.name}</p>
                          <p className="text-xs text-gray-500">{u.email}</p>
                        </div>
                        <span 
                          className="badge"
                          style={{ 
                            backgroundColor: getRoleColor(u.role) + '20',
                            color: getRoleColor(u.role)
                          }}
                        >
                          {getRoleIcon(u.role)}
                          <span className="mr-1">{getRoleNameArabic(u.role)}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* أحدث المواضيع */}
                <div className="card">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-heading font-semibold text-gray-900 dark:text-white">
                      أحدث المواضيع
                    </h2>
                  </div>
                  <div className="space-y-4">
                    {topics.slice(0, 5).map(t => (
                      <Link 
                        key={t.id} 
                        to={`/topic/${t.id}`}
                        className="block p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
                      >
                        <p className="font-medium text-gray-900 dark:text-white truncate">{t.title}</p>
                        <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                          <span>{t.replyCount} رد</span>
                          <span>{t.views} مشاهدة</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* إدارة المستخدمين */}
            {activeTab === 'users' && (
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-heading font-semibold text-gray-900 dark:text-white">
                    إدارة المستخدمين
                  </h2>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={loadUsers}
                      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
                    >
                      <RefreshCw className={`w-4 h-4 text-gray-500 ${isLoading ? 'animate-spin' : ''}`} />
                    </button>
                    <div className="relative">
                      <Search className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
                      <input 
                        type="text" 
                        placeholder="بحث..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="input-field pr-8 py-2 text-sm w-64"
                      />
                    </div>
                  </div>
                </div>

                {/* معلومات للمستخدمين الجدد */}
                {stats.total === 0 && (
                  <div className="p-4 mb-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <p className="text-sm text-blue-600 dark:text-blue-400">
                      <strong>مرحباً بك!</strong> أنت المدير الأول للمنتدى.
                      عندما يسجل مستخدمون جدد، ستتمكن من منحهم صلاحيات المشرف من هنا.
                    </p>
                  </div>
                )}

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-800">
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">المستخدم</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">الدور</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">تاريخ الانضمام</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">الحالة</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">إجراءات</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map(u => (
                        <tr key={u.id} className="border-b border-gray-100 dark:border-gray-800">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full" />
                              <div>
                                <p className="font-medium text-gray-900 dark:text-white">{u.name}</p>
                                <p className="text-xs text-gray-500">{u.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <span 
                                className="badge flex items-center gap-1"
                                style={{ 
                                  backgroundColor: getRoleColor(u.role) + '20',
                                  color: getRoleColor(u.role)
                                }}
                              >
                                {getRoleIcon(u.role)}
                                <span className="mr-1">{getRoleNameArabic(u.role)}</span>
                              </span>
                              
                              {/* إذا كان المستخدم الحالي مديراً */}
                              {user?.role === USER_ROLES.ADMIN && u.id !== user.id && (
                                <select
                                  value={u.role}
                                  onChange={(e) => handleRoleChange(u.id, e.target.value)}
                                  className="text-xs bg-transparent border border-gray-300 dark:border-gray-600 rounded px-2 py-1"
                                >
                                  <option value={USER_ROLES.USER}>عضو</option>
                                  <option value={USER_ROLES.MODERATOR}>مشرف</option>
                                  <option value={USER_ROLES.ADMIN}>مدير</option>
                                </select>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                            {u.joinedAt}
                          </td>
                          <td className="py-3 px-4">
                            <span className="flex items-center gap-1 text-sm text-green-600 dark:text-green-400">
                              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                              نشط
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-1">
                              {/* Allow deleting any user including yourself */}
                              <button 
                                onClick={() => handleDeleteUser(u.id)}
                                className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                                title={u.id === user?.id ? 'حذف حسابي' : 'حذف المستخدم'}
                              >
                                <Trash2 className="w-4 h-4 text-red-500" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  
                  {filteredUsers.length === 0 && (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                      لا يوجد مستخدمين بعد
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* إدارة المواضيع */}
            {activeTab === 'topics' && (
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-heading font-semibold text-gray-900 dark:text-white">
                    إدارة المواضيع
                  </h2>
                </div>
                <div className="space-y-4">
                  {topics.map(t => (
                    <div key={t.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-xl">
                      <div>
                        <Link to={`/topic/${t.id}`} className="font-medium text-gray-900 dark:text-white hover:text-primary-600">
                          {t.title}
                        </Link>
                        <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                          <span>{t.replyCount} رد</span>
                          <span>{t.views} مشاهدة</span>
                          <span>{t.likes} إعجاب</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
                          <Edit className="w-4 h-4 text-gray-500" />
                        </button>
                        <button className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg">
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* المواضيع المعلقة - تنتظر الموافقة */}
            {activeTab === 'pending' && (
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-heading font-semibold text-gray-900 dark:text-white">
                    المواضيع المعلقة
                  </h2>
                  <span className="badge bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                    {pendingTopics.length} موضوع ينتظر الموافقة
                  </span>
                </div>
                
                {pendingTopics.length === 0 ? (
                  <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                    لا توجد مواضيع معلقة
                  </div>
                ) : (
                  <div className="space-y-4">
                    {pendingTopics.map(topic => {
                      const author = findUserById(topic.authorId)
                      return (
                        <div key={topic.id} className="p-4 border border-amber-200 dark:border-amber-800 rounded-xl bg-amber-50 dark:bg-amber-900/10">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h3 className="font-medium text-gray-900 dark:text-white mb-2">
                                {topic.title}
                              </h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                                {stripFormattingTags(topic.content)}
                              </p>
                              <div className="flex items-center gap-3 text-xs text-gray-500">
                                <span className="flex items-center gap-1">
                                  <UserCircle className="w-3 h-3" />
                                  {author ? author.name : 'غير معروف'}
                                </span>
                                <span>تاريخ الإنشاء: {new Date(topic.createdAt).toLocaleDateString('ar-SA')}</span>
                                <span>القسم: {topic.categoryId}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 mt-4">
                            <button 
                              onClick={() => handleApproveTopic(topic.id)}
                              className="flex items-center gap-1 px-3 py-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm"
                            >
                              <CheckCircle className="w-4 h-4" />
                              قبول
                            </button>
                            <button 
                              onClick={() => handleRejectTopic(topic.id)}
                              className="flex items-center gap-1 px-3 py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
                            >
                              <XCircle className="w-4 h-4" />
                              رفض
                            </button>
                            <Link 
                              to={`/topic/${topic.id}`}
                              className="flex items-center gap-1 px-3 py-1.5 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 text-sm"
                            >
                              <Eye className="w-4 h-4" />
                              عرض
                            </Link>
                          </div>
                        </div>
                      )}
                    )}
                  </div>
                )}
              </div>
            )}

            {/* التقارير */}
            {activeTab === 'reports' && (
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-heading font-semibold text-gray-900 dark:text-white">
                    التقارير
                  </h2>
                </div>
                <div className="text-center py-12">
                  <AlertTriangle className="w-12 h-12 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                  <p className="text-gray-500 dark:text-gray-400">لا توجد تقارير حالياً</p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </>
  )
}

/**
 * مكون تبويب الأدمن
 */
function AdminTab({ active, onClick, icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors whitespace-nowrap ${
        active
          ? 'border-primary-600 dark:border-primary-400 text-primary-600 dark:text-primary-400'
          : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
      }`}
    >
      {icon}
      {label}
    </button>
  )
}

/**
 * مكون بطاقة الإحصائية
 */
function StatCard({ icon, label, value, color }) {
  const colorClasses = {
    primary: 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400',
    red: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400',
    amber: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400',
    green: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClasses[color]}`}>
        {icon}
      </div>
      <p className="text-2xl font-bold text-gray-900 dark:text-white mt-4">{value}</p>
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
    </motion.div>
  )
}

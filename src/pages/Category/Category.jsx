import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import RichTextEditor from '../../components/common/RichTextEditor'
import { getCategoryById, getTopicsByCategoryId, getUserById } from '../../data/mockData'
import TopicCard from '../../components/features/TopicCard'
import { useAuth } from '../../context/AuthContext'
import { useNotification } from '../../context/NotificationContext'
import { Plus, Filter, Clock, TrendingUp, MessageCircle, Eye, Heart, X } from 'lucide-react'
import { 
  createTopic,
  initializeTopicsDatabase,
  canPostWithoutApproval,
  getTopicsByCategory,
  getLatestTopics,
  TOPIC_STATUS
} from '../../data/topicsDatabase'

export default function Category() {
  const { id } = useParams()
  const category = getCategoryById(id)
  const topics = getTopicsByCategoryId(id)
  const { isAuthenticated, canCreateTopic, user } = useAuth()
  const { addNotification } = useNotification()
  const navigate = useNavigate()
  
  const [sortBy, setSortBy] = useState('latest')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newTopic, setNewTopic] = useState({ title: '', content: '' })
  const [topicsList, setTopicsList] = useState(topics)

  // تحميل المواضيع من قاعدة البيانات
  useEffect(() => {
    initializeTopicsDatabase()
    const updatedTopics = getTopicsByCategory(parseInt(id))
    setTopicsList(updatedTopics)
  }, [id])

  const sortedTopics = [...topicsList].sort((a, b) => {
    if (sortBy === 'latest') {
      return new Date(b.updatedAt) - new Date(a.updatedAt)
    }
    if (sortBy === 'popular') {
      return b.views - a.views
    }
    if (sortBy === 'likes') {
      return b.likes - a.likes
    }
    return 0
  })

  const handleCreateTopic = (e) => {
    e.preventDefault()
    
    if (!isAuthenticated) {
      addNotification({
        type: 'info',
        title: 'تسجيل مطلوب',
        message: 'يجب تسجيل الدخول لإنشاء موضوع'
      })
      return
    }
    
    if (newTopic.title && newTopic.content) {
      // التحقق مما إذا كان الموضوع يتطلب موافقة
      const requireApproval = !canPostWithoutApproval(user.role)
      
      const result = createTopic({
        title: newTopic.title,
        content: newTopic.content,
        categoryId: id
      }, user.id, requireApproval)
      
      if (result.success) {
        addNotification({
          type: 'success',
          title: requireApproval ? 'موضوع في انتظار الموافقة' : 'تم إنشاء الموضوع',
          message: result.message
        })
        
        setNewTopic({ title: '', content: '' })
        setShowCreateModal(false)
        
        // تحديث قائمة المواضيع
        const updatedTopics = getTopicsByCategory(parseInt(id))
        setTopicsList(updatedTopics)
        
        // إذا كان يتطلب موافقة، نوجهه للصفحة الرئيسية
        if (requireApproval) {
          navigate('/')
        }
      } else {
        addNotification({
          type: 'error',
          title: 'خطأ في إنشاء الموضوع',
          message: result.error
        })
      }
    }
  }

  if (!category) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">القسم غير موجود</h2>
        <Link to="/" className="btn-primary mt-4 inline-block">العودة للرئيسية</Link>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>{category.name} - DevTalk</title>
        <meta name="description" content={category.description} />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-6">
          <Link to="/" className="hover:text-primary-600 dark:hover:text-primary-400">الرئيسية</Link>
          <span>/</span>
          <span className="text-gray-900 dark:text-white">{category.name}</span>
        </nav>

        {/* Category Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card mb-8"
        >
          <div className="flex items-start gap-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${category.color}15` }}
            >
              <CategoryIcon name={category.icon} color={category.color} />
            </div>
            <div className="flex-1">
              <h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">
                {category.name}
              </h1>
              <p className="text-gray-600 dark:text-gray-300 mt-1">
                {category.description}
              </p>
              <div className="flex items-center gap-6 mt-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <MessageCircle className="w-4 h-4" />
                  {category.topicsCount} موضوع
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {category.postsCount} مشاركة
                </span>
              </div>
            </div>
            {isAuthenticated && (
              <button
                onClick={() => setShowCreateModal(true)}
                className="btn-primary flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                موضوع جديد
              </button>
            )}
          </div>
        </motion.div>

        {/* Filters */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-500 dark:text-gray-400">ترتيب:</span>
          </div>
          <div className="flex items-center gap-2">
            <SortButton 
              active={sortBy === 'latest'} 
              onClick={() => setSortBy('latest')}
              icon={<Clock className="w-4 h-4" />}
              label="الأحدث"
            />
            <SortButton 
              active={sortBy === 'popular'} 
              onClick={() => setSortBy('popular')}
              icon={<TrendingUp className="w-4 h-4" />}
              label="الأكثر مشاهدة"
            />
            <SortButton 
              active={sortBy === 'likes'} 
              onClick={() => setSortBy('likes')}
              icon={<Heart className="w-4 h-4" />}
              label="الأكثر إعجاباً"
            />
          </div>
        </div>

        {/* Topics List */}
        <div className="space-y-4">
          {sortedTopics.length === 0 ? (
            <div className="card text-center py-12">
              <MessageCircle className="w-12 h-12 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                لا توجد مواضيع بعد
              </h3>
              <p className="text-gray-500 dark:text-gray-400 mb-4">
                كن أول من يبدأ نقاشاً في هذا القسم
              </p>
              {canCreateTopic ? (
                <button 
                  onClick={() => setShowCreateModal(true)}
                  className="btn-primary"
                >
                  إنشاء موضوع جديد
                </button>
              ) : (
                <Link to="/login" className="btn-primary">
                  سجل دخول للبدء
                </Link>
              )}
            </div>
          ) : (
            sortedTopics.map((topic, index) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <TopicCard topic={topic} />
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Modal إنشاء موضوع جديد */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowCreateModal(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                إنشاء موضوع جديد
              </h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            
            <form onSubmit={handleCreateTopic} className="p-4">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  عنوان الموضوع
                </label>
                <input
                  type="text"
                  value={newTopic.title}
                  onChange={(e) => setNewTopic({ ...newTopic, title: e.target.value })}
                  placeholder="اكتب عنوان الموضوع..."
                  className="input-field"
                  required
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  محتوى الموضوع
                </label>
                <RichTextEditor
                  value={newTopic.content}
                  onChange={(content) => setNewTopic({ ...newTopic, content })}
                  placeholder="اكتب محتوى الموضوع..."
                />
              </div>
              
              {!canPostWithoutApproval(user?.role) && (
                <div className="mb-4 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
                  <p className="text-sm text-amber-700 dark:text-amber-300">
                    📝 سيتم مراجعة موضوعك من قبل المدير قبل النشر.
                  </p>
                </div>
              )}
              
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="btn-outline"
                >
                  إلغاء
                </button>
                <button type="submit" className="btn-primary">
                  {canPostWithoutApproval(user?.role) ? 'نشر الموضوع' : 'إرسال للموافقة'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </>
  )
}

function SortButton({ active, onClick, icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors ${
        active
          ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
      }`}
    >
      {icon}
      {label}
    </button>
  )
}

function CategoryIcon({ name, color }) {
  const icons = {
    Globe: () => (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke={color}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    Smartphone: () => (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke={color}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    Brain: () => (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke={color}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    Database: () => (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke={color}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
    Shield: () => (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke={color}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    MessageCircle: () => (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke={color}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    )
  }
  
  const Icon = icons[name] || icons.Globe
  return <Icon />
}

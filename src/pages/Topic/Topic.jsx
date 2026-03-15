import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import RichContent from '../../components/common/RichContent'
import { getCategoryById } from '../../data/mockData'
import { findUserById } from '../../data/usersDatabase'
import { getTopicById, getRepliesByTopicId as getTopicReplies, createReply, initializeTopicsDatabase, toggleTopicLike, deleteTopic } from '../../data/topicsDatabase'
import { useAuth } from '../../context/AuthContext'
import { useNotification } from '../../context/NotificationContext'
import { 
  MessageSquare, Eye, Heart, Clock, Pin, Share2, 
  MoreHorizontal, Reply, Flag, Edit, Trash2, CheckCircle
} from 'lucide-react'

export default function Topic() {
  const { id } = useParams()
  const navigate = useNavigate()
  const topic = getTopicById(id)
  const category = topic ? getCategoryById(topic.categoryId) : null
  // استخدام قاعدة بيانات المستخدمين الحقيقية
  const author = topic ? findUserById(topic.authorId) : null
  
  const { user, isAuthenticated } = useAuth()
  const { addNotification } = useNotification()
  
  const [replyContent, setReplyContent] = useState('')
  const [liked, setLiked] = useState(false)
  const [likesCount, setLikesCount] = useState(topic?.likes || 0)
  const [repliesList, setRepliesList] = useState([])
  const [currentTopic, setCurrentTopic] = useState(topic)
  const [showOptions, setShowOptions] = useState(false)
  
  // التحقق مما إذا كان المستخدم هو صاحب الموضوع
  const isAuthor = user && currentTopic && user.id === currentTopic.authorId
  const isAdmin = user && user.role === 'admin'

  // تهيئة قاعدة البيانات وتحميل الردود
  useEffect(() => {
    initializeTopicsDatabase()
    // إعادة تحميل الموضوع بعد أي تحديث
    const updatedTopic = getTopicById(id)
    setCurrentTopic(updatedTopic)
    if (updatedTopic) {
      setLikesCount(updatedTopic.likes || 0)
      const replies = getTopicReplies(id)
      setRepliesList(replies)
    }
  }, [id])

  // تحديث بيانات الموضوع عند تغيير الإعجابات
  useEffect(() => {
    const updatedTopic = getTopicById(id)
    setCurrentTopic(updatedTopic)
  }, [likesCount, id])

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleLike = async () => {
    if (!isAuthenticated) {
      addNotification({
        type: 'info',
        title: 'تسجيل مطلوب',
        message: 'يجب تسجيل الدخول للإعجاب'
      })
      return
    }
    
    try {
      // تحديث الإعجاب في قاعدة البيانات
      const result = toggleTopicLike(id, !liked)
      if (result.success) {
        setLiked(!liked)
        setLikesCount(result.likes)
        addNotification({
          type: 'success',
          title: 'تم',
          message: liked ? 'تم إلغاء الإعجاب' : 'تم الإعجاب بالموضوع'
        })
      } else {
        addNotification({
          type: 'error',
          title: 'خطأ',
          message: result.error || 'حدث خطأ في الإعجاب'
        })
      }
    } catch (error) {
      console.error('Error liking topic:', error)
      addNotification({
        type: 'error',
        title: 'خطأ',
        message: 'حدث خطأ غير متوقع'
      })
    }
  }

  const handleDelete = () => {
    if (!isAuthenticated) {
      addNotification({
        type: 'info',
        title: 'تسجيل مطلوب',
        message: 'يجب تسجيل الدخول لحذف الموضوع'
      })
      return
    }
    
    if (!isAuthor && !isAdmin) {
      addNotification({
        type: 'error',
        title: 'غير مصرح',
        message: 'لا يمكنك حذف هذا الموضوع'
      })
      return
    }
    
    if (window.confirm('هل أنت متأكد من حذف هذا الموضوع؟')) {
      const result = deleteTopic(id)
      if (result.success) {
        addNotification({
          type: 'success',
          title: 'تم',
          message: 'تم حذف الموضوع بنجاح'
        })
        navigate('/')
      } else {
        addNotification({
          type: 'error',
          title: 'خطأ',
          message: result.error || 'حدث خطأ في الحذف'
        })
      }
    }
    setShowOptions(false)
  }

  const handleReply = (e) => {
    e.preventDefault()
    if (!isAuthenticated) {
      addNotification({
        type: 'info',
        title: 'تسجيل مطلوب',
        message: 'يجب تسجيل الدخول لإضافة رد'
      })
      return
    }
    
    if (replyContent.trim()) {
      // استخدام قاعدة البيانات الجديدة
      const result = createReply({
        content: replyContent,
        topicId: id
      }, user.id)
      
      if (result.success) {
        // تحديث قائمة الردود
        const updatedReplies = getTopicReplies(id)
        setRepliesList(updatedReplies)
        setReplyContent('')
        addNotification({
          type: 'success',
          title: 'تم إضافة الرد',
          message: result.message || 'تم نشر ردك بنجاح'
        })
      } else {
        addNotification({
          type: 'error',
          title: 'خطأ في إضافة الرد',
          message: result.error
        })
      }
    }
  }

  if (!topic) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">الموضوع غير موجود</h2>
        <Link to="/" className="btn-primary mt-4 inline-block">العودة للرئيسية</Link>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>{topic.title} - DevTalk</title>
        <meta name="description" content={topic.content.substring(0, 160)} />
      </Helmet>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-6 flex-wrap">
          <Link to="/" className="hover:text-primary-600 dark:hover:text-primary-400">الرئيسية</Link>
          <span>/</span>
          {category && (
            <>
              <Link 
                to={`/category/${category.id}`} 
                className="hover:text-primary-600 dark:hover:text-primary-400"
              >
                {category.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-gray-900 dark:text-white truncate max-w-xs">{topic.title}</span>
        </nav>

        {/* Topic Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card mb-6"
        >
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-start gap-3">
              {topic.isPinned && (
                <span className="inline-flex items-center gap-1 text-xs text-primary-600 dark:text-primary-400 bg-primary-100 dark:bg-primary-900/30 px-2 py-1 rounded-lg">
                  <Pin className="w-3 h-3" />
                  مثبت
                </span>
              )}
              {category && (
                <span 
                  className="text-xs px-2 py-1 rounded-lg"
                  style={{ 
                    backgroundColor: `${category.color}15`, 
                    color: category.color 
                  }}
                >
                  {category.name}
                </span>
              )}
            </div>
            
            <button className="btn-ghost p-2 rounded-lg">
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          <h1 className="font-heading text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            {topic.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <img
                src={author?.avatar}
                alt={author?.name}
                className="w-8 h-8 rounded-full"
              />
              <Link 
                to={`/profile/${author?.id}`}
                className="font-medium text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400"
              >
                {author?.name}
              </Link>
            </div>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {formatDate(topic.createdAt)}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              {topic.views} مشاهد
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare className="w-4 h-4" />
              {repliesList.length} رد
            </span>
          </div>
        </motion.div>

        {/* Original Post */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card mb-6"
        >
          <div className="flex items-start gap-4">
            <Link to={`/profile/${author?.id}`} className="flex-shrink-0">
              <img
                src={author?.avatar}
                alt={author?.name}
                className="w-12 h-12 rounded-full ring-2 ring-gray-100 dark:ring-gray-800"
              />
            </Link>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <Link 
                    to={`/profile/${author?.id}`}
                    className="font-medium text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400"
                  >
                    {author?.name}
                  </Link>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {formatDate(topic.createdAt)}
                  </p>
                </div>
                {(isAuthor || isAdmin) && (
                  <div className="relative">
                    <button 
                      onClick={() => setShowOptions(!showOptions)}
                      className="btn-ghost p-2 rounded-lg"
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                    {showOptions && (
                      <div className="absolute left-0 mt-1 w-40 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-10">
                        <Link
                          to={`/topic/${id}/edit`}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-t-lg"
                          onClick={() => setShowOptions(false)}
                        >
                          <Edit className="w-4 h-4" />
                          تعديل
                        </Link>
                        <button
                          onClick={handleDelete}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-b-lg w-full"
                        >
                          <Trash2 className="w-4 h-4" />
                          حذف
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              <RichContent content={topic.content} className="text-gray-700 dark:text-gray-300" />

              <div className="flex items-center gap-4 mt-6 pt-4 border-t border-gray-100 dark:border-gray-800">
                <button
                  onClick={handleLike}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors ${
                    liked 
                      ? 'text-red-500 bg-red-50 dark:bg-red-900/20' 
                      : 'text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                  <span className="text-sm">{likesCount}</span>
                </button>
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-gray-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors">
                  <Reply className="w-4 h-4" />
                  <span className="text-sm">رد</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Replies Section */}
        <div className="mb-8">
          <h2 className="font-heading text-xl font-semibold text-gray-900 dark:text-white mb-6">
            الردود ({repliesList.length})
          </h2>

          <div className="space-y-4">
            {repliesList.map((reply, index) => {
              const replyAuthor = findUserById(reply.authorId)
              return (
                <motion.div
                  key={reply.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className={`card ${reply.isBestAnswer ? 'border-2 border-green-500/30' : ''}`}
                >
                  <div className="flex items-start gap-4">
                    <Link to={`/profile/${replyAuthor?.id}`} className="flex-shrink-0">
                      <img
                        src={replyAuthor?.avatar}
                        alt={replyAuthor?.name}
                        className="w-10 h-10 rounded-full"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Link 
                            to={`/profile/${replyAuthor?.id}`}
                            className="font-medium text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400"
                          >
                            {replyAuthor?.name}
                          </Link>
                          {reply.isBestAnswer && (
                            <span className="inline-flex items-center gap-1 text-xs text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-lg">
                              <CheckCircle className="w-3 h-3" />
                              أفضل إجابة
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {formatDate(reply.createdAt)}
                        </span>
                      </div>
                      
                      <RichContent content={reply.content} className="text-gray-700 dark:text-gray-300" />

                      <div className="flex items-center gap-4 mt-4">
                        <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-red-500 transition-colors">
                          <Heart className="w-4 h-4" />
                          {reply.likes}
                        </button>
                        <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600 transition-colors">
                          <Reply className="w-4 h-4" />
                          رد
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Reply Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <h3 className="font-heading text-lg font-semibold text-gray-900 dark:text-white mb-4">
            أضف رداً
          </h3>
          
          {isAuthenticated ? (
            <form onSubmit={handleReply}>
              <textarea
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder="اكتب ردك هنا..."
                rows={5}
                className="input-field mb-4 resize-none"
              />
              <div className="flex justify-end">
                <button type="submit" className="btn-primary">
                  نشر الرد
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 dark:text-gray-400 mb-4">
                يجب تسجيل الدخول لإضافة رد
              </p>
              <div className="flex items-center justify-center gap-3">
                <Link to="/login" className="btn-primary">تسجيل دخول</Link>
                <Link to="/register" className="btn-outline">حساب جديد</Link>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </>
  )
}

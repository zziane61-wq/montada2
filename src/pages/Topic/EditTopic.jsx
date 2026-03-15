import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import RichTextEditor from '../../components/common/RichTextEditor'
import RichContent from '../../components/common/RichContent'
import { getCategoryById, categories } from '../../data/mockData'
import { findUserById } from '../../data/usersDatabase'
import { getTopicById, updateTopic, initializeTopicsDatabase } from '../../data/topicsDatabase'
import { useAuth } from '../../context/AuthContext'
import { useNotification } from '../../context/NotificationContext'
import { ArrowLeft, Save, Eye, EyeOff } from 'lucide-react'

export default function EditTopic() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()
  const { addNotification } = useNotification()
  
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [categoryId, setCategoryId] = useState(1)
  const [isPreview, setIsPreview] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  
  useEffect(() => {
    initializeTopicsDatabase()
    
    if (!isAuthenticated) {
      addNotification({
        type: 'info',
        title: 'تسجيل مطلوب',
        message: 'يجب تسجيل الدخول لتعديل الموضوع'
      })
      navigate('/login')
      return
    }
    
    const topic = getTopicById(id)
    
    if (!topic) {
      addNotification({
        type: 'error',
        title: 'خطأ',
        message: 'الموضوع غير موجود'
      })
      navigate('/')
      return
    }
    
    // التحقق من أن المستخدم هو صاحب الموضوع أو مدير
    if (topic.authorId !== user.id && user.role !== 'admin') {
      addNotification({
        type: 'error',
        title: 'غير مصرح',
        message: 'لا يمكنك تعديل هذا الموضوع'
      })
      navigate(`/topic/${id}`)
      return
    }
    
    setTitle(topic.title)
    setContent(topic.content)
    setCategoryId(topic.categoryId)
    setIsLoading(false)
  }, [id, isAuthenticated, user])
  
  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!title.trim()) {
      addNotification({
        type: 'error',
        title: 'خطأ',
        message: 'يرجى إدخال عنوان الموضوع'
      })
      return
    }
    
    if (!content.trim()) {
      addNotification({
        type: 'error',
        title: 'خطأ',
        message: 'يرجى إدخال محتوى الموضوع'
      })
      return
    }
    
    const result = updateTopic(id, {
      title: title.trim(),
      content: content.trim(),
      categoryId: parseInt(categoryId)
    })
    
    if (result.success) {
      addNotification({
        type: 'success',
        title: 'تم',
        message: 'تم تحديث الموضوع بنجاح'
      })
      navigate(`/topic/${id}`)
    } else {
      addNotification({
        type: 'error',
        title: 'خطأ',
        message: result.error || 'حدث خطأ في التحديث'
      })
    }
  }
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }
  
  return (
    <>
      <Helmet>
        <title>تعديل الموضوع - DevTalk</title>
      </Helmet>
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          {/* العنوان والعودة */}
          <div className="flex items-center justify-between mb-6">
            <Link 
              to={`/topic/${id}`}
              className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>العودة للموضوع</span>
            </Link>
            <h1 className="font-heading text-xl font-bold text-gray-900 dark:text-white">
              تعديل الموضوع
            </h1>
            <div className="w-20"></div>
          </div>
          
          <form onSubmit={handleSubmit}>
            {/* عنوان الموضوع */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                عنوان الموضوع
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="أدخل عنوان الموضوع..."
              />
            </div>
            
            {/* القسم */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                القسم
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            
            {/* المحتوى */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  محتوى الموضوع
                </label>
                <button
                  type="button"
                  onClick={() => setIsPreview(!isPreview)}
                  className="flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600"
                >
                  {isPreview ? (
                    <>
                      <EyeOff className="w-4 h-4" />
                      <span>إغلاق المعاينة</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4" />
                      <span>معاينة</span>
                    </>
                  )}
                </button>
              </div>
              
              {isPreview ? (
                <div className="min-h-[300px] p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-900">
                  <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white mb-4">
                    {title}
                  </h2>
                  <RichContent content={content} className="text-gray-700 dark:text-gray-300" />
                </div>
              ) : (
                <RichTextEditor
                  value={content}
                  onChange={setContent}
                  placeholder="أدخل محتوى الموضوع... (يدعم التنسيق المتقدم)"
                />
              )}
            </div>
            
            {/* أزرار الحفظ */}
            <div className="flex items-center justify-end gap-4">
              <Link
                to={`/topic/${id}`}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              >
                إلغاء
              </Link>
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                <Save className="w-4 h-4" />
                حفظ التغييرات
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </>
  )
}

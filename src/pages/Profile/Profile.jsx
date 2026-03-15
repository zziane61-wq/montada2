import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { users, getTopicsByCategoryId, topics } from '../../data/mockData'
import { useAuth } from '../../context/AuthContext'
import { useNotification } from '../../context/NotificationContext'
import TopicCard from '../../components/features/TopicCard'
import { 
  MessageSquare, Calendar, MapPin, Link as LinkIcon, 
  Edit, Camera, Settings, Heart, FileText, MessageCircle
} from 'lucide-react'

export default function Profile() {
  const { id } = useParams()
  const { user: currentUser } = useAuth()
  const { addNotification } = useNotification()
  
  // If viewing own profile or no ID provided, show current user
  const user = currentUser && (!id || parseInt(id) === currentUser.id) 
    ? currentUser 
    : users.find(u => u.id === parseInt(id)) || currentUser

  const [activeTab, setActiveTab] = useState('topics')
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({
    name: user?.name || '',
    bio: user?.bio || ''
  })

  // Get user's topics
  const userTopics = topics.filter(t => t.authorId === user?.id)
  const userReplies = 45 // Mock

  const isOwnProfile = currentUser?.id === user?.id

  const handleSaveProfile = () => {
    addNotification({
      type: 'success',
      title: 'تم التحديث',
      message: 'تم تحديث الملف الشخصي بنجاح'
    })
    setIsEditing(false)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long'
    })
  }

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">المستخدم غير موجود</h2>
        <Link to="/" className="btn-primary mt-4 inline-block">العودة للرئيسية</Link>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>{user.name} - DevTalk</title>
        <meta name="description" content={user.bio} />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card mb-8"
        >
          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar */}
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-32 h-32 rounded-2xl ring-4 ring-gray-100 dark:ring-gray-800"
              />
              {isOwnProfile && (
                <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-primary-600 text-white rounded-xl flex items-center justify-center shadow-lg hover:bg-primary-700 transition-colors">
                  <Camera className="w-5 h-5" />
                </button>
              )}
              {user.isOnline && (
                <span className="absolute bottom-2 -right-2 w-4 h-4 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full"></span>
              )}
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between gap-4">
                <div>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.name}
                      onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                      className="input-field text-2xl font-heading font-bold mb-2"
                    />
                  ) : (
                    <h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">
                      {user.name}
                    </h1>
                  )}
                  <p className="text-gray-500 dark:text-gray-400">{user.email}</p>
                </div>

                {isOwnProfile && (
                  isEditing ? (
                    <div className="flex gap-2">
                      <button 
                        onClick={() => setIsEditing(false)}
                        className="btn-secondary"
                      >
                        إلغاء
                      </button>
                      <button 
                        onClick={handleSaveProfile}
                        className="btn-primary"
                      >
                        حفظ
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => setIsEditing(true)}
                      className="btn-outline flex items-center gap-2"
                    >
                      <Edit className="w-4 h-4" />
                      تعديل
                    </button>
                  )
                )}
              </div>

              {isEditing ? (
                <textarea
                  value={editData.bio}
                  onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                  placeholder="اكتب نبذة عن نفسك..."
                  rows={3}
                  className="input-field mt-4 resize-none"
                />
              ) : (
                <p className="text-gray-600 dark:text-gray-300 mt-3">
                  {user.bio}
                </p>
              )}

              <div className="flex items-center gap-4 mt-4 text-sm text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  انضم في {formatDate(user.joinedAt)}
                </span>
                {user.role !== 'user' && (
                  <span className={`badge ${
                    user.role === 'admin' ? 'badge-primary' : 'badge-warning'
                  }`}>
                    {user.role === 'admin' ? 'مدير' : 'مشرف'}
                  </span>
                )}
              </div>

              {/* Stats */}
              <div className="flex items-center gap-6 mt-6 pt-6 border-t border-gray-100 dark:border-gray-800">
                <StatCard 
                  icon={<FileText className="w-5 h-5" />}
                  value={userTopics.length}
                  label="مواضيع"
                />
                <StatCard 
                  icon={<MessageCircle className="w-5 h-5" />}
                  value={user.repliesCount || userReplies}
                  label="ردود"
                />
                <StatCard 
                  icon={<Heart className="w-5 h-5" />}
                  value={user.likesReceived}
                  label="إعجابات"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6 border-b border-gray-200 dark:border-gray-800 overflow-x-auto">
          <TabButton 
            active={activeTab === 'topics'} 
            onClick={() => setActiveTab('topics')}
            icon={<FileText className="w-4 h-4" />}
            label="مواضيعي"
          />
          <TabButton 
            active={activeTab === 'replies'} 
            onClick={() => setActiveTab('replies')}
            icon={<MessageCircle className="w-4 h-4" />}
            label="ردودي"
          />
          <TabButton 
            active={activeTab === 'liked'} 
            onClick={() => setActiveTab('liked')}
            icon={<Heart className="w-4 h-4" />}
            label="المعجب بها"
          />
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'topics' && (
            <div className="space-y-4">
              {userTopics.length === 0 ? (
                <EmptyState message="لم ينشر أي مواضيع بعد" />
              ) : (
                userTopics.map(topic => (
                  <TopicCard key={topic.id} topic={topic} />
                ))
              )}
            </div>
          )}

          {activeTab === 'replies' && (
            <div className="space-y-4">
              <EmptyState message="لم يرد على أي مواضيع بعد" />
            </div>
          )}

          {activeTab === 'liked' && (
            <div className="space-y-4">
              <EmptyState message="لم يعجب بأي مواضيع بعد" />
            </div>
          )}
        </motion.div>
      </div>
    </>
  )
}

function StatCard({ icon, value, label }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-primary-600 dark:text-primary-400">
        {icon}
      </div>
      <div>
        <p className="text-xl font-bold text-gray-900 dark:text-white">{value}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
      </div>
    </div>
  )
}

function TabButton({ active, onClick, icon, label }) {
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

function EmptyState({ message }) {
  return (
    <div className="card text-center py-12">
      <MessageSquare className="w-12 h-12 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
      <p className="text-gray-500 dark:text-gray-400">{message}</p>
    </div>
  )
}

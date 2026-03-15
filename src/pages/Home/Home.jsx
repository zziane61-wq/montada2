import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { useTheme } from '../../context/ThemeContext'
import { useAuth } from '../../context/AuthContext'
import { categories, forumStats } from '../../data/mockData'
import TopicCard from '../../components/features/TopicCard'
import { Search, Users, MessageSquare, FileText, TrendingUp, ArrowLeft, ArrowRight } from 'lucide-react'
import { getLatestTopics, getPopularTopics, initializeTopicsDatabase } from '../../data/topicsDatabase'
import { useEffect, useState } from 'react'

// Icon mapping
const iconMap = {
  Globe: 'Globe',
  Smartphone: 'Smartphone',
  Brain: 'Brain',
  Database: 'Database',
  Shield: 'Shield',
  MessageCircle: 'MessageCircle'
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

export default function Home() {
  const { isDark } = useTheme()
  const { user } = useAuth()
  
  // تحميل المواضيع من قاعدة البيانات
  const [latestTopics, setLatestTopics] = useState([])
  const [popularTopics, setPopularTopics] = useState([])
  
  useEffect(() => {
    initializeTopicsDatabase()
    setLatestTopics(getLatestTopics(8))
    setPopularTopics(getPopularTopics(5))
  }, [])

  const stats = [
    { icon: Users, label: 'المستخدمين', value: forumStats.totalUsers.toLocaleString() },
    { icon: FileText, label: 'المواضيع', value: forumStats.totalTopics.toLocaleString() },
    { icon: MessageSquare, label: 'المشاركات', value: forumStats.totalReplies.toLocaleString() },
    { icon: TrendingUp, label: 'متصل الآن', value: forumStats.onlineUsers }
  ]

  return (
    <>
      <Helmet>
        <title>DevTalk - منتدى المطورين العرب</title>
        <meta name="description" content="منتدى المطورين العرب - مجتمع للمطورين العرب لتبادل الخبرات والمعرفة في مجال البرمجة وتطوير الويب والتطبيقات." />
        <meta property="og:title" content="DevTalk - منتدى المطورين العرب" />
        <meta property="og:description" content="انضم إلى مجتمع المطورين العرب وشارك معرفتك." />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          {/* Background Pattern */}
          <div className={`absolute inset-0 ${isDark ? 'bg-gray-950' : 'bg-gradient-to-b from-primary-50 to-white'}`}>
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-0 -left-4 w-72 h-72 bg-primary-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
              <div className="absolute top-0 -right-4 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
              <div className="absolute -bottom-8 left-20 w-72 h-72 bg-amber-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>
          </div>

          <div className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-12 md:py-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                مرحباً بك في{' '}
                <span className="text-gradient">DevTalk</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
                مجتمع المطورين العرب - حيث تلتقي الخبرات وتُبنى المعرفة
              </p>

              {/* Search Box */}
              <div className="max-w-xl mx-auto">
                <Link
                  to="/search"
                  className="flex items-center gap-3 px-6 py-4 bg-white dark:bg-gray-800 rounded-2xl shadow-lg shadow-gray-200/50 dark:shadow-black/30 border border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-shadow"
                >
                  <Search className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-500 dark:text-gray-400">ابحث في المنتدى...</span>
                  <span className="mr-auto text-sm text-gray-400 hidden sm:inline">Ctrl+K</span>
                </Link>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto"
            >
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="glass-card p-4 text-center"
                >
                  <stat.icon className="w-6 h-6 mx-auto mb-2 text-primary-600 dark:text-primary-400" />
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-between mb-8"
            >
              <div>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                  الأقسام
                </h2>
                <p className="text-gray-500 dark:text-gray-400 mt-1">اختر القسم المناسب لك</p>
              </div>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </motion.div>
          </div>
        </section>

        {/* Latest Topics Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-between mb-8"
            >
              <div>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                  أحدث المواضيع
                </h2>
                <p className="text-gray-500 dark:text-gray-400 mt-1">اطلع على أحدث النقاشات</p>
              </div>
              <Link
                to="/search"
                className="flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:underline"
              >
                عرض الكل
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
              {latestTopics.map((topic) => (
                <TopicCard key={topic.id} topic={topic} />
              ))}
            </motion.div>
          </div>
        </section>

        {/* Popular Topics Section */}
        <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-between mb-8"
            >
              <div>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                  المواضيع trending
                </h2>
                <p className="text-gray-500 dark:text-gray-400 mt-1">الأكثر شعبية هذا الأسبوع</p>
              </div>
              <TrendingUp className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {popularTopics.map((topic, index) => (
                <PopularTopicCard key={topic.id} topic={topic} rank={index + 1} />
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* قسم الانضمام للمجتمع - يظهر فقط للمستخدمين غير المسجلين */}
            {!user && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass-card p-8 md:p-12 text-center relative overflow-hidden"
              >
                <div className="relative z-10">
                  <h2 className="font-heading text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    انضم إلى مجتمعنا
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto mb-6">
                    شارك معرفتك، تعلم من الآخرين، وكن جزءاً من مجتمع المطورين العرب
                  </p>
                  <Link
                    to="/register"
                    className="btn-primary inline-flex items-center gap-2 px-6 py-3"
                  >
                    إنشاء حساب مجاني
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-purple-500/10"></div>
              </motion.div>
            )}
          </div>
        </section>
      </div>
    </>
  )
}

function CategoryCard({ category }) {
  return (
    <motion.div variants={itemVariants}>
      <Link
        to={`/category/${category.id}`}
        className="block card group hover:border-primary-300 dark:hover:border-primary-700"
      >
        <div className="flex items-start gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: `${category.color}20` }}
          >
            <CategoryIcon name={category.icon} color={category.color} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-heading font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              {category.name}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
              {category.description}
            </p>
            <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
              <span>{category.topicsCount} موضوع</span>
              <span>{category.postsCount} مشاركة</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

function CategoryIcon({ name, color }) {
  const icons = {
    Globe: () => (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke={color}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    Smartphone: () => (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke={color}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    Brain: () => (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke={color}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    Database: () => (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke={color}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
    Shield: () => (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke={color}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    MessageCircle: () => (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke={color}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    )
  }
  
  const Icon = icons[name] || icons.Globe
  return <Icon />
}

function PopularTopicCard({ topic, rank }) {
  return (
    <motion.div variants={itemVariants}>
      <Link
        to={`/topic/${topic.id}`}
        className="block card group p-4"
      >
        <div className="flex items-start gap-4">
          <div className={`
            w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 font-bold text-sm
            ${rank === 1 ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' : ''}
            ${rank === 2 ? 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400' : ''}
            ${rank === 3 ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' : ''}
            ${rank > 3 ? 'bg-gray-50 text-gray-400 dark:bg-gray-800 dark:text-gray-500' : ''}
          `}>
            {rank}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
              {topic.title}
            </h3>
            <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
              <span className="flex items-center gap-1">
                <MessageSquare className="w-3 h-3" />
                {topic.replyCount}
              </span>
              <span className="flex items-center gap-1">
                {topic.views} views
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

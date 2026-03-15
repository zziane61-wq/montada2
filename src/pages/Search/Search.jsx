import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { topics, categories, users, getCategoryById, getUserById } from '../../data/mockData'
import TopicCard from '../../components/features/TopicCard'
import { Search as SearchIcon, Filter, X } from 'lucide-react'

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const categoryFilter = searchParams.get('category') || ''
  
  const [searchQuery, setSearchQuery] = useState(query)
  const [selectedCategory, setSelectedCategory] = useState(categoryFilter)
  const [results, setResults] = useState([])

  useEffect(() => {
    // Filter topics based on search query and category
    let filtered = [...topics]
    
    if (query) {
      const lowerQuery = query.toLowerCase()
      filtered = filtered.filter(t => 
        t.title.toLowerCase().includes(lowerQuery) ||
        t.content.toLowerCase().includes(lowerQuery)
      )
    }
    
    if (categoryFilter) {
      filtered = filtered.filter(t => t.categoryId === parseInt(categoryFilter))
    }
    
    // Sort by most recent
    filtered.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    
    setResults(filtered)
  }, [query, categoryFilter])

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (searchQuery) params.set('q', searchQuery)
    if (selectedCategory) params.set('category', selectedCategory)
    setSearchParams(params)
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedCategory('')
    setSearchParams({})
  }

  const hasFilters = query || categoryFilter

  return (
    <>
      <Helmet>
        <title>{query ? `بحث: ${query}` : 'البحث'} - DevTalk</title>
        <meta name="description" content="ابحث في منتدى DevTalk" />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card mb-8"
        >
          <h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white mb-6">
            البحث في المنتدى
          </h1>
          
          <form onSubmit={handleSearch} className="space-y-4">
            {/* Search Input */}
            <div className="relative">
              <SearchIcon className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن مواضيع..."
                className="input-field pr-10"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-500 dark:text-gray-400">القسم:</span>
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="input-field w-auto"
              >
                <option value="">كل الأقسام</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
              
              {hasFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="flex items-center gap-1 text-sm text-red-600 dark:text-red-400 hover:underline"
                >
                  <X className="w-4 h-4" />
                  مسح الفلاتر
                </button>
              )}
            </div>

            <button type="submit" className="btn-primary">
              بحث
            </button>
          </form>
        </motion.div>

        {/* Results */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading text-xl font-semibold text-gray-900 dark:text-white">
              {hasFilters ? (
                <>نتائج البحث ({results.length})</>
              ) : (
                'جميع المواضيع'
              )}
            </h2>
          </div>

          {results.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="card text-center py-12"
            >
              <SearchIcon className="w-12 h-12 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                {hasFilters ? 'لا توجد نتائج' : 'لا توجد مواضيع'}
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                {hasFilters 
                  ? 'جرب استخدام كلمات مختلفة أو أزل الفلاتر'
                  : 'كن أول من ينشئ موضوعاً'
                }
              </p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              {results.map((topic, index) => (
                <motion.div
                  key={topic.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <TopicCard topic={topic} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </>
  )
}

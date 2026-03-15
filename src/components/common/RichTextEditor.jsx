import { useState, useRef, useEffect, useCallback } from 'react'
import { 
  Type, Palette, Image, Bold, Italic, Underline, Heading1, Heading2, 
  Code, Link as LinkIcon, Minus, Undo, Redo, X, Eye, Edit3,
  AlignLeft, AlignCenter, AlignRight, AlignJustify,
  List, ListOrdered, Quote, Save, Clock, Check
} from 'lucide-react'

/**
 * محرر النصوص الغنية المتقدم
 * يدعم الكتابة بأحجام وألوان مختلفة وإضافة صور ومعاينة مباشرة
 */

export default function RichTextEditor({ 
  value, 
  onChange, 
  placeholder = 'اكتب محتوى الموضوع هنا...',
  onSaveDraft,
  initialDraft 
}) {
  const textareaRef = useRef(null)
  const [showColorPicker, setShowColorPicker] = useState(false)
  const [showSizePicker, setShowSizePicker] = useState(false)
  const [showImageDialog, setShowImageDialog] = useState(false)
  const [showLinkDialog, setShowLinkDialog] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [imageUrl, setImageUrl] = useState('')
  const [imageAlt, setImageAlt] = useState('')
  const [imageDesc, setImageDesc] = useState('')
  const [linkText, setLinkText] = useState('')
  const [linkUrl, setLinkUrl] = useState('')
  const [wordCount, setWordCount] = useState({ words: 0, chars: 0 })
  const [lastSaved, setLastSaved] = useState(null)
  const [isSaving, setIsSaving] = useState(false)
  const [draftLoaded, setDraftLoaded] = useState(false)
  
  // History for undo/redo
  const [history, setHistory] = useState([value])
  const [historyIndex, setHistoryIndex] = useState(0)
  
  // Auto-save draft
  useEffect(() => {
    if (initialDraft && !draftLoaded) {
      onChange(initialDraft)
      setDraftLoaded(true)
    }
  }, [initialDraft, draftLoaded, onChange])
  
  // Update word count
  useEffect(() => {
    const text = value.replace(/\[.*?\]/g, ' ').trim()
    const words = text ? text.split(/\s+/).filter(w => w.length > 0).length : 0
    const chars = text.replace(/\s/g, '').length
    setWordCount({ words, chars })
  }, [value])
  
  // Save to history when value changes
  useEffect(() => {
    if (value !== history[historyIndex]) {
      const newHistory = history.slice(0, historyIndex + 1)
      newHistory.push(value)
      if (newHistory.length > 50) newHistory.shift()
      setHistory(newHistory)
      setHistoryIndex(newHistory.length - 1)
    }
  }, [value])
  
  // Auto-save draft every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (value.trim() && onSaveDraft) {
        handleSaveDraft()
      }
    }, 30000)
    return () => clearInterval(interval)
  }, [value, onSaveDraft])
  
  // الألوان المتاحة
  const colors = [
    '#ef4444', '#f97316', '#f59e0b', '#84cc16', 
    '#10b981', '#06b6d4', '#3b82f6', '#6366f1',
    '#8b5cf6', '#d946ef', '#ec4899', '#6b7280',
    '#000000', '#ffffff'
  ]
  
  // الأحجام المتاحة
  const sizes = [12, 14, 16, 18, 20, 24, 28, 32, 40, 48]
  
  // Save draft handler
  const handleSaveDraft = async () => {
    if (onSaveDraft && value.trim()) {
      setIsSaving(true)
      await onSaveDraft(value)
      setLastSaved(new Date())
      setTimeout(() => setIsSaving(false), 500)
    }
  }
  
  // Undo
  const handleUndo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1
      setHistoryIndex(newIndex)
      onChange(history[newIndex])
    }
  }
  
  // Redo
  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1
      setHistoryIndex(newIndex)
      onChange(history[newIndex])
    }
  }
  
  // Check if undo/redo is available
  const canUndo = historyIndex > 0
  const canRedo = historyIndex < history.length - 1
  
  // إدراج نص محدد في الموضع الحالي
  const insertAtCursor = useCallback((before, after = '', defaultText = '') => {
    const textarea = textareaRef.current
    if (!textarea) return
    
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = value.substring(start, end) || defaultText
    const newText = value.substring(0, start) + before + selectedText + after + value.substring(end)
    
    onChange(newText)
    
    // إعادة تعيين الموضع بعد التحديث
    setTimeout(() => {
      textarea.focus()
      const newPos = start + before.length + selectedText.length
      textarea.setSelectionRange(newPos, newPos)
    }, 0)
  }, [value, onChange])
  
  // دوال التنسيق
  const handleBold = () => insertAtCursor('[bold]', '[/bold]', 'نص عريض')
  const handleItalic = () => insertAtCursor('[italic]', '[/italic]', 'نص مائل')
  const handleUnderline = () => insertAtCursor('[underline]', '[/underline]', 'نص تحته خط')
  const handleTitle = () => insertAtCursor('\n[title]', '[/title]\n', 'عنوان رئيسي')
  const handleSubtitle = () => insertAtCursor('\n[subtitle]', '[/title]\n', 'عنوان فرعي')
  const handleCode = () => insertAtCursor('[code]', '[/code]', 'كود')
  const handleQuote = () => insertAtCursor('\n[quote]', '[/quote]\n', 'نص مقتبس')
  
  // Text alignment
  const handleAlignLeft = () => insertAtCursor('[align:left]', '[/align]', 'نص')
  const handleAlignCenter = () => insertAtCursor('[align:center]', '[/align]', 'نص')
  const handleAlignRight = () => insertAtCursor('[align:right]', '[/align]', 'نص')
  const handleAlignJustify = () => insertAtCursor('[align:justify]', '[/align]', 'نص')
  
  // Lists
  const handleBulletList = () => insertAtCursor('\n[list]\n', '[/list]', 'نقطة')
  const handleNumberedList = () => insertAtCursor('\n[list:ordered]\n', '[/list]', '1')
  
  const handleDivider = () => insertAtCursor('\n---\n')
  
  const handleColor = (color) => {
    insertAtCursor(`[color:${color}]`, '[/color]', 'نص ملون')
    setShowColorPicker(false)
  }
  
  const handleSize = (size) => {
    insertAtCursor(`[size:${size}]`, '[/size]', 'نص بالحجم المحدد')
    setShowSizePicker(false)
  }
  
  const handleLink = () => {
    setShowLinkDialog(true)
  }
  
  const handleInsertLink = () => {
    if (linkUrl.trim()) {
      let linkTag = `[link:${linkUrl.trim()}]`
      if (linkText.trim()) {
        linkTag = linkTag.replace(']', `:${linkText.trim()}]`)
        insertAtCursor(linkTag, '[/link]', 'نص الرابط')
      } else {
        insertAtCursor(linkTag, '[/link]', linkUrl.trim())
      }
      setShowLinkDialog(false)
      setLinkText('')
      setLinkUrl('')
    }
  }
  
  const handleImage = () => {
    if (imageUrl.trim()) {
      let imageTag = `[image:${imageUrl.trim()}]`
      if (imageAlt.trim()) {
        imageTag += `[alt:${imageAlt.trim()}]`
      }
      if (imageDesc.trim()) {
        imageTag += `[desc:${imageDesc.trim()}]`
      }
      
      insertAtCursor('\n' + imageTag + '\n')
      setShowImageDialog(false)
      setImageUrl('')
      setImageAlt('')
      setImageDesc('')
    }
  }
  
  // معالجة لوحة المفاتيح
  const handleKeyDown = (e) => {
    if (e.ctrlKey || e.metaKey) {
      switch (e.key) {
        case 'b':
          e.preventDefault()
          handleBold()
          break
        case 'i':
          e.preventDefault()
          handleItalic()
          break
        case 'u':
          e.preventDefault()
          handleUnderline()
          break
        case 'z':
          e.preventDefault()
          if (e.shiftKey) {
            handleRedo()
          } else {
            handleUndo()
          }
          break
        case 'y':
          e.preventDefault()
          handleRedo()
          break
        case 's':
          e.preventDefault()
          handleSaveDraft()
          break
        default:
          break
      }
    }
  }
  
  // Close dialogs when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (showColorPicker || showSizePicker || showImageDialog || showLinkDialog) {
        const target = e.target
        if (!target.closest('.dialog-trigger')) {
          setShowColorPicker(false)
          setShowSizePicker(false)
          setShowImageDialog(false)
          setShowLinkDialog(false)
        }
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [showColorPicker, showSizePicker, showImageDialog, showLinkDialog])

  return (
    <div className="border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden bg-white dark:bg-gray-800 shadow-sm">
      {/* شريط الأدوات */}
      <div className="flex flex-wrap items-center gap-1 p-2 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
        {/* Undo/Redo */}
        <div className="flex items-center gap-1 mr-2">
          <button
            type="button"
            onClick={handleUndo}
            disabled={!canUndo}
            className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 disabled:opacity-30 disabled:cursor-not-allowed"
            title="تراجع (Ctrl+Z)"
          >
            <Undo className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleRedo}
            disabled={!canRedo}
            className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 disabled:opacity-30 disabled:cursor-not-allowed"
            title="إعادة (Ctrl+Y)"
          >
            <Redo className="w-4 h-4" />
          </button>
        </div>
        
        <div className="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-1"></div>
        
        {/* النص العريض */}
        <button
          type="button"
          onClick={handleBold}
          className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
          title="نص عريض (Ctrl+B)"
        >
          <Bold className="w-4 h-4" />
        </button>
        
        {/* النص المائل */}
        <button
          type="button"
          onClick={handleItalic}
          className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
          title="نص مائل (Ctrl+I)"
        >
          <Italic className="w-4 h-4" />
        </button>
        
        {/* النص تحته خط */}
        <button
          type="button"
          onClick={handleUnderline}
          className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
          title="تحته خط (Ctrl+U)"
        >
          <Underline className="w-4 h-4" />
        </button>
        
        <div className="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-1"></div>
        
        {/* محاذاة النص */}
        <div className="relative group">
          <button
            type="button"
            className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
            title="محاذاة النص"
          >
            <AlignLeft className="w-4 h-4" />
          </button>
          <div className="absolute top-full right-0 mt-1 p-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 hidden group-hover:flex">
            <button onClick={handleAlignLeft} className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700" title="محاذاة لليسار">
              <AlignLeft className="w-4 h-4" />
            </button>
            <button onClick={handleAlignCenter} className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700" title="محاذاة للوسط">
              <AlignCenter className="w-4 h-4" />
            </button>
            <button onClick={handleAlignRight} className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700" title="محاذاة لليمين">
              <AlignRight className="w-4 h-4" />
            </button>
            <button onClick={handleAlignJustify} className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700" title="محاذاة كاملة">
              <AlignJustify className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-1"></div>
        
        {/* العنوان الرئيسي */}
        <button
          type="button"
          onClick={handleTitle}
          className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
          title="عنوان رئيسي"
        >
          <Heading1 className="w-4 h-4" />
        </button>
        
        {/* العنوان الفرعي */}
        <button
          type="button"
          onClick={handleSubtitle}
          className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
          title="عنوان فرعي"
        >
          <Heading2 className="w-4 h-4" />
        </button>
        
        {/* الاقتباس */}
        <button
          type="button"
          onClick={handleQuote}
          className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
          title="اقتباس"
        >
          <Quote className="w-4 h-4" />
        </button>
        
        {/* الكود */}
        <button
          type="button"
          onClick={handleCode}
          className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
          title="كود برمجي"
        >
          <Code className="w-4 h-4" />
        </button>
        
        <div className="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-1"></div>
        
        {/* قائمة نقطية */}
        <button
          type="button"
          onClick={handleBulletList}
          className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
          title="قائمة نقطية"
        >
          <List className="w-4 h-4" />
        </button>
        
        {/* قائمة مرقمة */}
        <button
          type="button"
          onClick={handleNumberedList}
          className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
          title="قائمة مرقمة"
        >
          <ListOrdered className="w-4 h-4" />
        </button>
        
        <div className="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-1"></div>
        
        {/* حجم الخط */}
        <div className="relative dialog-trigger">
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setShowSizePicker(!showSizePicker) }}
            className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 flex items-center gap-1"
            title="حجم الخط"
          >
            <Type className="w-4 h-4" />
          </button>
          
          {showSizePicker && (
            <div className="absolute top-full right-0 mt-1 p-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 grid grid-cols-2 gap-1 w-32">
              {sizes.map(size => (
                <button
                  key={size}
                  type="button"
                  onClick={() => handleSize(size)}
                  className="p-1 text-xs rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-center text-gray-700 dark:text-gray-300"
                  style={{ fontSize: `${Math.min(size, 16)}px` }}
                >
                  {size}
                </button>
              ))}
            </div>
          )}
        </div>
        
        {/* لون النص */}
        <div className="relative dialog-trigger">
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setShowColorPicker(!showColorPicker) }}
            className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
            title="لون النص"
          >
            <Palette className="w-4 h-4" />
          </button>
          
          {showColorPicker && (
            <div className="absolute top-full right-0 mt-1 p-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 grid grid-cols-7 gap-1 w-40">
              {colors.map(color => (
                <button
                  key={color}
                  type="button"
                  onClick={() => handleColor(color)}
                  className="w-6 h-6 rounded border border-gray-300 dark:border-gray-600 hover:scale-110 transition-transform"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          )}
        </div>
        
        {/* رابط */}
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); setShowLinkDialog(true) }}
          className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
          title="إضافة رابط"
        >
          <LinkIcon className="w-4 h-4" />
        </button>
        
        {/* خط فاصل */}
        <button
          type="button"
          onClick={handleDivider}
          className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
          title="خط فاصل"
        >
          <Minus className="w-4 h-4" />
        </button>
        
        {/* صورة */}
        <div className="relative dialog-trigger">
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setShowImageDialog(!showImageDialog) }}
            className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 flex items-center gap-1"
            title="إضافة صورة"
          >
            <Image className="w-4 h-4" />
          </button>
          
          {showImageDialog && (
            <div className="absolute top-full right-0 mt-1 p-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 w-72">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">إضافة صورة</span>
                <button
                  type="button"
                  onClick={() => setShowImageDialog(false)}
                  className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <div className="space-y-2">
                <div>
                  <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
                    رابط الصورة *
                  </label>
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    className="w-full px-2 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
                    نص بديل (اختياري)
                  </label>
                  <input
                    type="text"
                    value={imageAlt}
                    onChange={(e) => setImageAlt(e.target.value)}
                    placeholder="وصف الصورة"
                    className="w-full px-2 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
                    شرح الصورة (اختياري)
                  </label>
                  <input
                    type="text"
                    value={imageDesc}
                    onChange={(e) => setImageDesc(e.target.value)}
                    placeholder="شرح تحت الصورة"
                    className="w-full px-2 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                
                <button
                  type="button"
                  onClick={handleImage}
                  disabled={!imageUrl.trim()}
                  className="w-full px-3 py-2 bg-primary-600 text-white text-sm rounded hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  إضافة الصورة
                </button>
              </div>
            </div>
          )}
        </div>
        
        <div className="flex-1"></div>
        
        {/* زر المعاينة */}
        <button
          type="button"
          onClick={() => setShowPreview(!showPreview)}
          className={`p-2 rounded flex items-center gap-1.5 text-sm ${
            showPreview 
              ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300' 
              : 'hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
          }`}
          title="معاينة"
        >
          {showPreview ? <Edit3 className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          <span>{showPreview ? 'تحرير' : 'معاينة'}</span>
        </button>
        
        {/* زر حفظ المسودة */}
        {onSaveDraft && (
          <button
            type="button"
            onClick={handleSaveDraft}
            disabled={isSaving}
            className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 flex items-center gap-1.5 text-sm disabled:opacity-50"
            title="حفظ كمسودة (Ctrl+S)"
          >
            {isSaving ? (
              <Check className="w-4 h-4 text-green-500" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>{isSaving ? 'تم' : 'حفظ'}</span>
          </button>
        )}
      </div>
      
      {/* Link Dialog */}
      {showLinkDialog && (
        <div className="absolute z-50 top-32 right-10 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl w-80">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">إضافة رابط</span>
            <button
              type="button"
              onClick={() => { setShowLinkDialog(false); setLinkText(''); setLinkUrl('') }}
              className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          
          <div className="space-y-3">
            <div>
              <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
                نص الرابط
              </label>
              <input
                type="text"
                value={linkText}
                onChange={(e) => setLinkText(e.target.value)}
                placeholder="نص الرابط"
                className="w-full px-2 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
                رابط الصفحة *
              </label>
              <input
                type="url"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                placeholder="https://example.com"
                className="w-full px-2 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            
            <button
              type="button"
              onClick={handleInsertLink}
              disabled={!linkUrl.trim()}
              className="w-full px-3 py-2 bg-primary-600 text-white text-sm rounded hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              إضافة الرابط
            </button>
          </div>
        </div>
      )}
      
      {/* منطقة النص / المعاينة */}
      {showPreview ? (
        <div className="w-full px-4 py-3 min-h-[300px] bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-0 prose dark:prose-invert max-w-none">
          <div className="whitespace-pre-wrap">{value}</div>
        </div>
      ) : (
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full px-4 py-3 min-h-[300px] bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-0 focus:ring-0 resize-y font-mono text-sm leading-relaxed"
          placeholder={placeholder}
        />
      )}
      
      {/* شريط المعلومات */}
      <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 flex items-center justify-between">
        <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
          <span>{wordCount.words} كلمة</span>
          <span>{wordCount.chars} حرف</span>
          
          {lastSaved && (
            <span className="flex items-center gap-1 text-green-600 dark:text-green-400">
              <Clock className="w-3 h-3" />
             最后一次保存: {lastSaved.toLocaleTimeString('ar-SA')}
            </span>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400 dark:text-gray-500">
            Ctrl+B عريض | Ctrl+I مائل | Ctrl+Z تراجع
          </span>
        </div>
      </div>
      
      {/* تلميحات التنسيق (مخفية في المعاينة) */}
      {!showPreview && (
        <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800">
          <details className="text-xs text-gray-500 dark:text-gray-400">
            <summary className="cursor-pointer hover:text-gray-700 dark:hover:text-gray-300 inline-flex items-center gap-1">
              <Eye className="w-3 h-3" />
              مساعدة التنسيق
            </summary>
            <div className="mt-2 space-y-1 pr-2 grid grid-cols-2 gap-x-4 gap-y-1">
              <p><code className="bg-gray-200 dark:bg-gray-700 px-1 rounded text-primary-600">[size:20]نص[/size]</code> - حجم الخط</p>
              <p><code className="bg-gray-200 dark:bg-gray-700 px-1 rounded text-primary-600">[color:#ff0000]نص[/color]</code> - لون النص</p>
              <p><code className="bg-gray-200 dark:bg-gray-700 px-1 rounded text-primary-600">[image:رابط]نص[alt:وصف]</code> - صورة</p>
              <p><code className="bg-gray-200 dark:bg-gray-700 px-1 rounded text-primary-600">[bold]نص[/bold]</code> - عريض</p>
              <p><code className="bg-gray-200 dark:bg-gray-700 px-1 rounded text-primary-600">[italic]نص[/italic]</code> - مائل</p>
              <p><code className="bg-gray-200 dark:bg-gray-700 px-1 rounded text-primary-600">[underline]نص[/underline]</code> - تحته خط</p>
              <p><code className="bg-gray-200 dark:bg-gray-700 px-1 rounded text-primary-600">[title]عنوان[/title]</code> - عنوان</p>
              <p><code className="bg-gray-200 dark:bg-gray-700 px-1 rounded text-primary-600">[code]كود[/code]</code> - كود</p>
              <p><code className="bg-gray-200 dark:bg-gray-700 px-1 rounded text-primary-600">[link:رابط]نص[/link]</code> - رابط</p>
              <p><code className="bg-gray-200 dark:bg-gray-700 px-1 rounded text-primary-600">[quote]نص[/quote]</code> - اقتباس</p>
              <p><code className="bg-gray-200 dark:bg-gray-700 px-1 rounded text-primary-600">[align:center]نص[/align]</code> - محاذاة</p>
              <p><code className="bg-gray-200 dark:bg-gray-700 px-1 rounded text-primary-600">[list]نقطة[/list]</code> - قائمة</p>
            </div>
          </details>
        </div>
      )}
    </div>
  )
}

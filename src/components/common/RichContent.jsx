// استيراد useMemo لتحسين الأداء
import { useMemo } from 'react'

/**
 * ============================================
 * مكون المحتوى الغني - Rich Content Component
 * ============================================
 * يدعم النصوص بأحجام وألوان مختلفة والصور
 * 
 * الصيغ المدعومة:
 * - [size:20]text[/size] - حجم الخط (بالبكسل)
 * - [color:#ff0000]text[/color] - لون النص (Hex أو اسم اللون)
 * - [image:image_url] - صورة
 * - [bold]نص عريض[/bold] - نص عريض
 * - [italic]نص مائل[/italic] - نص مائل
 * - [underline]نص تحته خط[/underline] - نص تحته خط
 * - [title]عنوان[/title] - عنوان كبير
 * - [subtitle]عنوان فرعي[/subtitle] - عنوان متوسط
 * - [code]كود[/code] - كود برمجي
 * - [quote]اقتباس[/quote] - اقتباس
 * - [link:url]نص[/link] - رابط
 * - [align:left/center/right/justify]نص[/align] - محاذاة النص
 * - [list]عنصر[/list] - قائمة نقطية
 * - [list:ordered]عنصر[/list] - قائمة مرقمة
 * - --- or ___ - خط فاصل
 */

/**
 * مكون المحتوى الغني
 * @param {string} content - المحتوى النصي بالعلامات
 * @param {string} className -Classes CSS إضافية
 */
export default function RichContent({ content, className = '' }) {
  // تحويل المحتوى النصي إلى عناصر React
  // useMemo يحسن الأداء بعدم إعادة التحليل عند عدم تغيير المحتوى
  const parsedContent = useMemo(() => {
    // إذا كان المحتوى فارغاً، أرجع مصفوفة فارغة
    if (!content) return []
    
    // تقسيم المحتوى إلى أجزاء
    const parts = []
    let remaining = content
    let key = 0
    
    // معالجة المحتوى حرفاً بحرف
    while (remaining.length > 0) {
      // البحث عن أقرب وسم
      
      // وسم الحجم [size:20]
      const sizeMatch = remaining.match(/^\[size:(\d+)\]/)
      // وسم اللون [color:#fff]
      const colorMatch = remaining.match(/^\[color:([#\w]+)\]/)
      // وسم الصورة [image:url]
      const imageMatch = remaining.match(/^\[image:([^\]]+)\]/)
      // وسم النص العريض [bold]
      const boldMatch = remaining.match(/^\[bold\]/)
      // وسم النص المائل [italic]
      const italicMatch = remaining.match(/^\[italic\]/)
      // وسم النص تحته خط [underline]
      const underlineMatch = remaining.match(/^\[underline\]/)
      // وسم العنوان [title]
      const titleMatch = remaining.match(/^\[title\]/)
      // وسم العنوان الفرعي [subtitle]
      const subtitleMatch = remaining.match(/^\[subtitle\]/)
      // وسم الكود [code]
      const codeMatch = remaining.match(/^\[code\]/)
      // وسم الاقتباس [quote]
      const quoteMatch = remaining.match(/^\[quote\]/)
      // وسم الرابط [link:url]
      const linkMatch = remaining.match(/^\[link:([^\]]+)\]/)
      // وسم المحاذاة [align:left]
      const alignMatch = remaining.match(/^\[align:(left|center|right|justify)\]/)
      // وسم القائمة [list] أو [list:ordered]
      const listMatch = remaining.match(/^\[list(?::(ordered))?\]/)
      // وسم الفاصل --- أو ___
      const dividerMatch = remaining.match(/^(---+|___+)/)
      
      // البحث عن الوسوم المغلقة
      
      // وسم الحجم المغلق [/size]
      const closeSizeMatch = remaining.match(/^\[\/size\]/)
      // وسم اللون المغلق [/color]
      const closeColorMatch = remaining.match(/^\[\/color\]/)
      // وسم النص العريض المغلق [/bold]
      const closeBoldMatch = remaining.match(/^\[\/bold\]/)
      // وسم النص المائل المغلق [/italic]
      const closeItalicMatch = remaining.match(/^\[\/italic\]/)
      // وسم النص تحته خط المغلق [/underline]
      const closeUnderlineMatch = remaining.match(/^\[\/underline\]/)
      // وسم العنوان المغلق [/title]
      const closeTitleMatch = remaining.match(/^\[\/title\]/)
      // وسم العنوان الفرعي المغلق [/subtitle]
      const closeSubtitleMatch = remaining.match(/^\[\/subtitle\]/)
      // وسم الكود المغلق [/code]
      const closeCodeMatch = remaining.match(/^\[\/code\]/)
      // وسم الاقتباس المغلق [/quote]
      const closeQuoteMatch = remaining.match(/^\[\/quote\]/)
      // وسم الرابط المغلق [/link]
      const closeLinkMatch = remaining.match(/^\[\/link\]/)
      // وسم المحاذاة المغلق [/align]
      const closeAlignMatch = remaining.match(/^\[\/align\]/)
      // وسم القائمة المغلق [/list]
      const closeListMatch = remaining.match(/^\[\/list\]/)
      
      // معالجة وسم الحجم
      if (sizeMatch) {
        const size = sizeMatch[1]
        remaining = remaining.slice(sizeMatch[0].length)
        
        // البحث عن نص الحجم المغلق
        const endMatch = remaining.match(/\[\/size\]/)
        if (endMatch) {
          const text = remaining.slice(0, endMatch.index)
          remaining = remaining.slice(endMatch[0].length)
          parts.push(
            <span key={key++} style={{ fontSize: `${size}px` }}>
              {text}
            </span>
          )
        }
        continue
      }
      
      // معالجة وسم اللون
      if (colorMatch) {
        const color = colorMatch[1]
        remaining = remaining.slice(colorMatch[0].length)
        
        const endMatch = remaining.match(/\[\/color\]/)
        if (endMatch) {
          const text = remaining.slice(0, endMatch.index)
          remaining = remaining.slice(endMatch[0].length)
          parts.push(
            <span key={key++} style={{ color }}>
              {text}
            </span>
          )
        }
        continue
      }
      
      // معالجة وسم الصورة
      if (imageMatch) {
        const imageUrl = imageMatch[1]
        remaining = remaining.slice(imageMatch[0].length)
        
        // البحث عن نص بديل للصورة
        let altText = 'صورة'
        const altMatch = remaining.match(/\[alt:([^\]]+)\]/)
        if (altMatch) {
          altText = altMatch[1]
          remaining = remaining.slice(altMatch[0].length)
        }
        
        // البحث عن وصف الصورة
        const descMatch = remaining.match(/\[desc:([^\]]+)\]/)
        let description = null
        if (descMatch) {
          description = descMatch[1]
          remaining = remaining.slice(descMatch[0].length)
        }
        
        parts.push(
          <figure key={key++} className="my-4">
            <img
              src={imageUrl}
              alt={altText}
              className="max-w-full h-auto rounded-lg shadow-md"
              loading="lazy"
            />
            {description && (
              <figcaption className="text-center text-sm text-gray-500 dark:text-gray-400 mt-2">
                {description}
              </figcaption>
            )}
          </figure>
        )
        continue
      }
      
      // معالجة النص العريض
      if (boldMatch) {
        remaining = remaining.slice(boldMatch[0].length)
        const endMatch = remaining.match(/\[\/bold\]/)
        if (endMatch) {
          const text = remaining.slice(0, endMatch.index)
          remaining = remaining.slice(endMatch[0].length)
          parts.push(<strong key={key++} className="font-bold">{text}</strong>)
        }
        continue
      }
      
      // معالجة النص المائل
      if (italicMatch) {
        remaining = remaining.slice(italicMatch[0].length)
        const endMatch = remaining.match(/\[\/italic\]/)
        if (endMatch) {
          const text = remaining.slice(0, endMatch.index)
          remaining = remaining.slice(endMatch[0].length)
          parts.push(<em key={key++}>{text}</em>)
        }
        continue
      }
      
      // معالجة النص تحته خط
      if (underlineMatch) {
        remaining = remaining.slice(underlineMatch[0].length)
        const endMatch = remaining.match(/\[\/underline\]/)
        if (endMatch) {
          const text = remaining.slice(0, endMatch.index)
          remaining = remaining.slice(endMatch[0].length)
          parts.push(<span key={key++} className="underline">{text}</span>)
        }
        continue
      }
      
      // معالجة العنوان
      if (titleMatch) {
        remaining = remaining.slice(titleMatch[0].length)
        const endMatch = remaining.match(/\[\/title\]/)
        if (endMatch) {
          const text = remaining.slice(0, endMatch.index)
          remaining = remaining.slice(endMatch[0].length)
          parts.push(
            <h3 key={key++} className="text-2xl font-bold text-gray-900 dark:text-white mt-6 mb-3">
              {text}
            </h3>
          )
        }
        continue
      }
      
      // معالجة العنوان الفرعي
      if (subtitleMatch) {
        remaining = remaining.slice(subtitleMatch[0].length)
        const endMatch = remaining.match(/\[\/subtitle\]/)
        if (endMatch) {
          const text = remaining.slice(0, endMatch.index)
          remaining = remaining.slice(endMatch[0].length)
          parts.push(
            <h4 key={key++} className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-5 mb-2">
              {text}
            </h4>
          )
        }
        continue
      }
      
      // معالجة الاقتباس
      if (quoteMatch) {
        remaining = remaining.slice(quoteMatch[0].length)
        const endMatch = remaining.match(/\[\/quote\]/)
        if (endMatch) {
          const text = remaining.slice(0, endMatch.index)
          remaining = remaining.slice(endMatch[0].length)
          parts.push(
            <blockquote key={key++} className="border-l-4 border-primary-500 pl-4 my-4 italic text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 py-2 pr-2 rounded">
              {text}
            </blockquote>
          )
        }
        continue
      }
      
      // معالجة الكود
      if (codeMatch) {
        remaining = remaining.slice(codeMatch[0].length)
        const endMatch = remaining.match(/\[\/code\]/)
        if (endMatch) {
          const text = remaining.slice(0, endMatch.index)
          remaining = remaining.slice(endMatch[0].length)
          parts.push(
            <code key={key++} className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm font-mono text-pink-600 dark:text-pink-400">
              {text}
            </code>
          )
        }
        continue
      }
      
      // معالجة الرابط
      if (linkMatch) {
        const url = linkMatch[1]
        remaining = remaining.slice(linkMatch[0].length)
        
        // البحث عن نص رابط مخصص
        const customTextMatch = remaining.match(/^([^\]]+):/)
        let linkText = null
        if (customTextMatch) {
          const fullMatch = remaining.match(/^([^\]]+)\]/)
          if (fullMatch) {
            linkText = fullMatch[1]
            remaining = remaining.slice(fullMatch[0].length)
          }
        }
        
        const endMatch = remaining.match(/\[\/link\]/)
        if (endMatch) {
          const text = linkText || remaining.slice(0, endMatch.index)
          if (linkText) {
            remaining = remaining.slice(endMatch[0].length)
          } else {
            remaining = remaining.slice(endMatch[0].length)
          }
          parts.push(
            <a
              key={key++}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-600 dark:text-primary-400 hover:underline"
            >
              {text}
            </a>
          )
        }
        continue
      }
      
      // معالجة المحاذاة
      if (alignMatch) {
        const align = alignMatch[1]
        remaining = remaining.slice(alignMatch[0].length)
        const endMatch = remaining.match(/\[\/align\]/)
        if (endMatch) {
          const text = remaining.slice(0, endMatch.index)
          remaining = remaining.slice(endMatch[0].length)
          parts.push(
            <div key={key++} className={`text-${align === 'left' ? 'right' : align === 'right' ? 'left' : align === 'center' ? 'center' : 'justify'} my-2`}>
              {text}
            </div>
          )
        }
        continue
      }
      
      // معالجة القوائم
      if (listMatch) {
        const isOrdered = listMatch[1] === 'ordered'
        remaining = remaining.slice(listMatch[0].length)
        const endMatch = remaining.match(/\[\/list\]/)
        if (endMatch) {
          const listContent = remaining.slice(0, endMatch.index)
          remaining = remaining.slice(endMatch[0].length)
          
          // تقسيم عناصر القائمة
          const items = listContent.split('\n').filter(item => item.trim())
          const listItems = items.map((item, idx) => (
            <li key={idx} className="text-gray-700 dark:text-gray-300">{item.trim()}</li>
          ))
          
          if (isOrdered) {
            parts.push(
              <ol key={key++} className="list-decimal list-inside my-4 space-y-1">
                {listItems}
              </ol>
            )
          } else {
            parts.push(
              <ul key={key++} className="list-disc list-inside my-4 space-y-1">
                {listItems}
              </ul>
            )
          }
        }
        continue
      }
      
      // معالجة الفاصل
      if (dividerMatch) {
        remaining = remaining.slice(dividerMatch[0].length)
        parts.push(<hr key={key++} className="my-6 border-gray-200 dark:border-gray-700" />)
        continue
      }
      
      // معالجة الوسوم المغلقة - تخطيها
      if (closeSizeMatch || closeColorMatch || closeBoldMatch || closeItalicMatch || 
          closeUnderlineMatch || closeTitleMatch || closeSubtitleMatch || closeCodeMatch || 
          closeQuoteMatch || closeLinkMatch || closeAlignMatch || closeListMatch) {
        const match = remaining.match(/^\[\/\w+(?::\w+)?\]/)
        if (match) {
          remaining = remaining.slice(match[0].length)
        } else {
          remaining = remaining.slice(1)
        }
        continue
      }
      
      // نص عادي - البحث عن أول وسم
      
      // نمط البحث عن الوسوم
      const tagPattern = /\[(size|color|image|bold|italic|underline|title|subtitle|code|quote|link|align|list):|\[alt:|\[desc:|\[\/|\-{3,}|_{3,}/
      const nextTagIndex = remaining.search(tagPattern)
      
      if (nextTagIndex === -1) {
        // لا توجد وسوم أخرى، أضف كل النص المتبقي
        if (remaining.trim()) {
          parts.push(<span key={key++}>{remaining}</span>)
        }
        break
      } else if (nextTagIndex === 0) {
        // وسم في البداية، ستتم معالجته في التكرار التالي
        continue
      } else {
        // نص عادي قبل الوسم
        const text = remaining.slice(0, nextTagIndex)
        remaining = remaining.slice(nextTagIndex)
        if (text.trim()) {
          parts.push(<span key={key++}>{text}</span>)
        }
      }
    }
    
    return parts
  }, [content])
  
  // إذا كان المحتوى يحتوي على علامات تنسيق
  const isPlainText = !content || (!content.includes('[') && !content.includes(']'))
  
  // إذا كان نصاً عادياً، اعرضه بدون تحليل
  if (isPlainText) {
    return (
      <div className={`prose prose-gray dark:prose-invert max-w-none ${className}`}>
        {content?.split('\n').map((paragraph, index) => (
          paragraph.trim() ? (
            <p key={index} className="mb-4 text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
              {paragraph}
            </p>
          ) : (
            <br key={index} />
          )
        ))}
      </div>
    )
  }
  
  // عرض المحتوى المحلل
  return (
    <div className={`rich-content ${className}`}>
      {parsedContent}
    </div>
  )
}

import ReactMarkdown from 'react-markdown'
import { notFound } from 'next/navigation'
import { getWebPageBySlug } from '@/lib/actions/web-page.actions'

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>
}) {
  const params = await props.params
  const { slug } = params

  const webPage = await getWebPageBySlug(slug)

  if (!webPage) {
    return { title: 'Web page not found' }
  }

  return {
    title: webPage.title,
  }
}

export default async function ProductDetailsPage(props: {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ page: string; color: string; size: string }>
}) {
  const params = await props.params
  const { slug } = params

  const webPage = await getWebPageBySlug(slug)

  if (!webPage) notFound()

  return (
    <div className='min-h-screen bg-gradient-to-b from-pink-50 via-white to-orange-50 py-10 px-4'>
      <div className='max-w-4xl mx-auto bg-white shadow-2xl rounded-[35px] overflow-hidden border border-pink-100'>

        {/* Header */}
        <div className='bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500 py-10 px-6 text-center'>
          <h1 className='text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg'>
            {webPage.title}
          </h1>

          <p className='text-white/90 mt-3 text-lg'>
            Flairy • Fashion • Comfort • Confidence
          </p>
        </div>

        {/* Content */}
        <section className='px-6 md:px-10 py-10 web-page-content text-gray-700 leading-8'>

        <div
  className='
    prose 
    prose-lg 
    max-w-none

    prose-headings:font-extrabold
    prose-headings:tracking-wide
    prose-headings:drop-shadow-sm

    prose-h1:text-5xl
    prose-h1:bg-gradient-to-r
    prose-h1:from-pink-500
    prose-h1:to-orange-500
    prose-h1:bg-clip-text
    prose-h1:text-transparent

    prose-h2:text-4xl
    prose-h2:text-pink-600
    prose-h2:border-l-4
    prose-h2:border-pink-500
    prose-h2:pl-4

    prose-h3:text-3xl
    prose-h3:text-orange-500

    prose-p:text-gray-700
    prose-p:leading-9
    prose-p:text-[18px]
    prose-p:font-medium

    prose-strong:text-pink-600
    prose-strong:font-extrabold

    prose-a:text-rose-500
    prose-a:no-underline
    prose-a:font-bold
    hover:prose-a:text-orange-500

    prose-li:text-gray-700
    prose-li:marker:text-pink-500

    prose-ul:space-y-3

    prose-blockquote:border-l-4
    prose-blockquote:border-orange-500
    prose-blockquote:bg-gradient-to-r
    prose-blockquote:from-orange-50
    prose-blockquote:to-pink-50
    prose-blockquote:p-5
    prose-blockquote:rounded-2xl
    prose-blockquote:text-gray-700
    prose-blockquote:shadow-md

    prose-code:text-pink-600
    prose-code:bg-pink-100
    prose-code:px-3
    prose-code:py-1
    prose-code:rounded-xl
    prose-code:font-bold
    prose-code:border
    prose-code:border-pink-200

    prose-img:rounded-3xl
    prose-img:shadow-xl
  '
>
  <ReactMarkdown
    components={{
      p({ children }) {
        const text = String(children)

        // Highlight email
        if (
          text.includes('@gmail.com') ||
          text.includes('@yahoo.com')
        ) {
          return (
            <div className='bg-gradient-to-r from-pink-500 to-orange-500 text-white px-6 py-4 rounded-2xl shadow-xl font-bold text-lg mb-5 text-center'>
              📧 {children}
            </div>
          )
        }

        // Highlight phone number
        if (
          text.includes('+91') ||
          text.includes('9868005000')
        ) {
          return (
            <div className='bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-4 rounded-2xl shadow-xl font-bold text-lg mb-5 text-center'>
              📱 {children}
            </div>
          )
        }

        return (
          <p className='mb-5 text-gray-700 leading-9 text-[18px] font-medium'>
            {children}
          </p>
        )
      },
    }}
  >
    {webPage.content}
  </ReactMarkdown>
</div>

        </section>
      </div>
    </div>
  )
}
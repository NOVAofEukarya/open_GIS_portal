import { getNews, getSiteSettings } from "@/lib/api"
import NewsList from "@/components/NewsList"

export default async function NewsPage() {
  const [newsList, settings] = await Promise.all([getNews(), getSiteSettings()])

  if (!settings?.["show-news"]) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-10">
        <p className="text-gray-400">News is not available.</p>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">News</h1>
      <NewsList newsList={newsList} />
    </div>
  )
}

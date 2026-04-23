import { getSiteSettings, getThemes, getExternalLinks, getNews } from "@/lib/api"
import ThemeCard from "@/components/ThemeCard"
import NewsWidget from "@/components/NewsWidget"
import { Separator } from "@/components/ui/separator"

export default async function HomePage() {
  const [settings, themes, externalLinks, newsList] = await Promise.all([
    getSiteSettings(),
    getThemes(),
    getExternalLinks(),
    getNews(),
  ])

  const visualizerUrl = settings?.["visualizer-url"] ?? ""

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Hero */}
      <section className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {settings?.["site-name"] ?? "Open GIS"}
        </h1>
        {settings?.["site-description"] && (
          <p className="text-gray-500 text-lg mb-4">{settings["site-description"]}</p>
        )}
        {settings?.["show-news"] && <NewsWidget newsList={newsList} />}
      </section>

      <Separator className="mb-10" />

      {/* Themes by category */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Map Themes</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {themes.map((theme) => (
            <ThemeCard key={theme.id} theme={theme} visualizerUrl={visualizerUrl} />
          ))}
        </div>

        {themes.length === 0 && (
          <p className="text-gray-400 text-sm">No themes available.</p>
        )}
      </section>

      {/* External Links */}
      {externalLinks.length > 0 && (
        <>
          <Separator className="mb-10" />
          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Links</h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {externalLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:underline"
                  >
                    {link["display-name"]}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </div>
  )
}

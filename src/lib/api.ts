import type {
  SiteSettings,
  Category,
  Theme,
  News,
  ExternalLink,
  ApiResponse,
} from "./types"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? ""

async function fetchModel<T>(model: string): Promise<T[]> {
  const res = await fetch(`${BASE_URL}/${model}`, {
    cache: "no-store",
  })
  if (!res.ok) throw new Error(`Failed to fetch ${model}`)
  const data: ApiResponse<T> = await res.json()
  return data.results
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  const results = await fetchModel<SiteSettings>("site-settings")
  return results[0] ?? null
}

export async function getCategories(): Promise<Category[]> {
  return fetchModel<Category>("category")
}

export async function getThemes(): Promise<Theme[]> {
  return fetchModel<Theme>("theme")
}

export async function getThemeBySlug(slug: string): Promise<Theme | null> {
  const themes = await getThemes()
  return themes.find((t) => t.slug === slug) ?? null
}

export async function getNews(): Promise<News[]> {
  const news = await fetchModel<News>("news")
  return news.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
}

export async function getNewsById(id: string): Promise<News | null> {
  const newsList = await getNews()
  return newsList.find((n) => n.id === id) ?? null
}


export async function getExternalLinks(): Promise<ExternalLink[]> {
  return fetchModel<ExternalLink>("external-link")
}

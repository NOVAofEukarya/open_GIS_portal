export interface Asset {
  type: "asset"
  id: string
  url: string
  contentType?: string
}

export interface SiteSettings {
  id: string
  "site-name": string
  "site-description": string
  logo: Asset | null
  footer: string
  "show-news": boolean
  "visualizer-url": string
}

export interface Category {
  id: string
  title: string
}

export interface Layer {
  id: string | null
  name: string
  asset: Asset[]
  format: string | null
  style: string | null
  legend: Asset | null
}

export interface Theme {
  id: string
  title: string
  slug: string
  description?: string
  category: Category | null
  layers: Layer[]
  "show-terms-of-use": boolean
  "terms-of-use": string
  "camera-position": string | null
  thumbnail: Asset | null
}

export interface News {
  id: string
  title: string
  time: string
  content?: string
}

export interface StaticPage {
  id: string
  title: string
  slug: string
  content: string
}

export interface ExternalLink {
  id: string
  "display-name": string
  url: string
}

export interface ApiResponse<T> {
  results: T[]
  totalCount: number
}

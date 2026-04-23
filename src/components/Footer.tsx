import type { SiteSettings } from "@/lib/types"

interface FooterProps {
  settings: SiteSettings | null
}

export default function Footer({ settings }: FooterProps) {
  return (
    <footer className="border-t bg-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center">
        <p className="text-sm text-gray-500">
          {settings?.footer ?? "© Open GIS"}
        </p>
      </div>
    </footer>
  )
}

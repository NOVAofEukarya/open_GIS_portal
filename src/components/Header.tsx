import Link from "next/link"
import Image from "next/image"
import type { SiteSettings } from "@/lib/types"

interface HeaderProps {
  settings: SiteSettings | null
}

export default function Header({ settings }: HeaderProps) {
  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          {settings?.logo?.url && (
            <Image
              src={settings.logo.url}
              alt={settings?.["site-name"] ?? "Logo"}
              width={36}
              height={36}
              className="object-contain"
            />
          )}
          <span className="font-semibold text-lg text-gray-900">
            {settings?.["site-name"] ?? "Open GIS"}
          </span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link href="/help" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
            ヘルプ
          </Link>
          <Link href="/license" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
            ライセンス
          </Link>
        </nav>
      </div>
    </header>
  )
}

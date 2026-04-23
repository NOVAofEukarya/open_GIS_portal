const sections = [
  { id: "site-description", label: "サイト説明" },
  { id: "operations", label: "操作" },
]

export default function HelpPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">ヘルプ</h1>

      <div className="flex gap-10">
        {/* Sidebar */}
        <aside className="hidden md:block w-48 shrink-0">
          <nav className="sticky top-24 space-y-1">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="block text-sm text-gray-500 hover:text-gray-900 py-1 transition-colors"
              >
                {s.label}
              </a>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <div className="flex-1 space-y-16 min-w-0">
          <section id="site-description" className="scroll-mt-24">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b">
              サイト説明
            </h2>
            <div className="text-gray-600 leading-relaxed space-y-3">
              <p>ここにサイト説明の内容を記載します。</p>
            </div>
          </section>

          <section id="operations" className="scroll-mt-24">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b">
              操作
            </h2>
            <div className="text-gray-600 leading-relaxed space-y-3">
              <p>ここに操作説明の内容を記載します。</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

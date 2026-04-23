"use client"

import { useState } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { News } from "@/lib/types"

interface NewsWidgetProps {
  newsList: News[]
}

export default function NewsWidget({ newsList }: NewsWidgetProps) {
  const [selected, setSelected] = useState<News | null>(null)

  if (newsList.length === 0) return null

  return (
    <>
      <div className="flex items-stretch gap-3">
        <div className="flex items-center justify-center bg-gray-100 rounded-lg px-4 shrink-0">
          <span className="text-base font-medium text-gray-600">お知らせ</span>
        </div>
      <div className="border rounded-lg bg-white overflow-hidden flex-1">
        <ScrollArea className="h-[132px]">
          <ul className="divide-y">
            {newsList.map((news) => (
              <li key={news.id}>
                <button
                  onClick={() => setSelected(news)}
                  className="w-full text-left px-4 h-11 flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
                >
                  <span className="text-sm text-gray-800 truncate">{news.title}</span>
                  {news.time && (
                    <span className="text-xs text-gray-400 shrink-0">
                      {new Date(news.time).toLocaleDateString("en-GB")}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </ScrollArea>
      </div>
      </div>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{selected?.title}</DialogTitle>
            {selected?.time && (
              <p className="text-xs text-gray-400">
                {new Date(selected.time).toLocaleDateString("en-GB")}
              </p>
            )}
          </DialogHeader>
          <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
            {selected?.content ?? "No content available."}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { News } from "@/lib/types"

interface NewsListProps {
  newsList: News[]
}

export default function NewsList({ newsList }: NewsListProps) {
  const [selected, setSelected] = useState<News | null>(null)

  if (newsList.length === 0) {
    return <p className="text-gray-400 text-sm">No news available.</p>
  }

  return (
    <>
      <ul className="divide-y">
        {newsList.map((news) => (
          <li key={news.id}>
            <button
              onClick={() => setSelected(news)}
              className="w-full text-left py-4 flex items-start justify-between gap-4 hover:bg-gray-50 px-2 -mx-2 rounded transition-colors"
            >
              <span className="font-medium text-gray-800 text-sm">{news.title}</span>
              {news.time && (
                <span className="text-xs text-gray-400 shrink-0">
                  {new Date(news.time).toLocaleDateString("en-GB")}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selected?.title}</DialogTitle>
            {selected?.time && (
              <p className="text-xs text-gray-400">
                {new Date(selected.time).toLocaleDateString("en-GB")}
              </p>
            )}
          </DialogHeader>
          <ScrollArea className="max-h-[60vh] pr-4">
            <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
              {selected?.content ?? "No content available."}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  )
}

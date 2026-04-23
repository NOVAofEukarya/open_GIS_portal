"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import type { Theme } from "@/lib/types"

interface ThemeCardProps {
  theme: Theme
  visualizerUrl: string
}

export default function ThemeCard({ theme, visualizerUrl }: ThemeCardProps) {
  const [open, setOpen] = useState(false)
  const href = `${visualizerUrl}?slug=${theme.slug}`

  function handleClick() {
    if (theme["show-terms-of-use"]) {
      setOpen(true)
    } else {
      window.open(href, "_blank", "noopener,noreferrer")
    }
  }

  return (
    <>
      <div onClick={handleClick} className="cursor-pointer">
        <Card className="h-full hover:shadow-md transition-shadow overflow-hidden pt-0">
          <div className="relative w-full h-48 bg-gray-100">
            {theme.thumbnail?.url ? (
              <Image
                src={theme.thumbnail.url}
                alt={theme.title}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="m21 15-5-5L5 21" />
                </svg>
              </div>
            )}
          </div>
          <CardHeader>
            {theme.category && (
              <Badge variant="secondary" className="w-fit mb-2">
                {theme.category.title}
              </Badge>
            )}
            <CardTitle className="text-base">{theme.title}</CardTitle>
            {theme.description && (
              <CardDescription className="text-xs line-clamp-2">
                {theme.description}
              </CardDescription>
            )}
          </CardHeader>
        </Card>
      </div>

      {theme["show-terms-of-use"] && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>利用規約</DialogTitle>
              <DialogDescription className="whitespace-pre-wrap">
                {theme["terms-of-use"]}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>
                キャンセル
              </Button>
              <Button onClick={() => { setOpen(false); window.open(href, "_blank", "noopener,noreferrer") }}>
                同意する
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </>
  )
}

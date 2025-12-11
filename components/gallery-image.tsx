"use client"

import Image from "next/image"
import { useState } from "react"
import { X } from "lucide-react"

interface GalleryImageProps {
  src: string
  alt: string
  category: string
}

export function GalleryImage({ src, alt, category }: GalleryImageProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <div
        className="relative overflow-hidden rounded-lg bg-muted cursor-pointer group h-64 sm:h-72"
        onClick={() => setIsOpen(true)}
      >
        <Image
          src={src || "/placeholder.svg"}
          alt={alt}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 w-full">
            <p className="text-white text-sm font-semibold">{alt}</p>
            <p className="text-white/70 text-xs">{category}</p>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setIsOpen(false)}
        >
          <div className="relative max-w-3xl w-full max-h-[80vh]">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute -top-10 right-0 text-white hover:text-gray-300 transition-colors"
              aria-label="Close lightbox"
            >
              <X size={28} />
            </button>
            <Image
              src={src || "/placeholder.svg"}
              alt={alt}
              width={1200}
              height={800}
              className="w-full h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              <p className="text-white font-semibold text-lg">{alt}</p>
              <p className="text-gray-300 text-sm">{category}</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

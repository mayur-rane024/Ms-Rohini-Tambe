"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const isHomePage = pathname === "/"

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Students Corner", href: "/students-corner" },
    { label: "Subjects", href: "/subjects" },
    { label: "Experience", href: "/experience" },
    { label: "Gallery", href: "/gallery" },
    { label: "Publications", href: "/publications" },
    { label: "Contact", href: "/contact" },
  ]

  const navStyle =
    isHomePage && isScrolled
      ? { backgroundImage: "url('/bg.jpg')", backgroundSize: "cover", backgroundPosition: "center" }
      : undefined

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isHomePage
          ? isScrolled
            ? "backdrop-blur-sm border-b border-border shadow-sm"
            : "bg-transparent border-b border-transparent"
          : "bg-background/95 backdrop-blur-sm border-b border-border shadow-sm"
      }`}
      style={navStyle}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className={`font-bold text-lg transition-colors ${
            isHomePage && !isScrolled ? "text-white hover:text-gray-200" : "text-primary hover:text-accent"
          }`}>
            Rohini Tambe
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 text-sm font-medium transition-colors relative group ${
                  isHomePage && !isScrolled ? "text-white hover:text-gray-200" : "text-foreground hover:text-primary"
                }`}
              >
                {item.label}
                <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                  isHomePage && !isScrolled ? "bg-white" : "bg-primary"
                }`} />
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 transition-colors ${
              isHomePage && !isScrolled ? "text-white hover:text-gray-200" : "text-foreground hover:text-primary"
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block px-3 py-2 text-sm font-medium rounded transition-colors ${
                  isHomePage && !isScrolled
                    ? "text-white hover:text-gray-200 hover:bg-white/10"
                    : "text-foreground hover:text-primary hover:bg-muted"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}

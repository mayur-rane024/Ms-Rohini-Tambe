import Link from "next/link"
import { Mail, Phone, Linkedin, MapPin } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-background border-t border-border" style={{ backgroundImage: "url('/bg.jpg')" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About - left */}
          <div className="order-1 md:order-1">
            <h3 className="font-bold text-foreground mb-4">About</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              I am an Assistant Professor with over 7.5 years of experience in Computer Engineering education and RPA training. I strive to create practical, engaging learning environments and support students in their academic and professional growth.
            </p>
          </div>

          {/* Quick Links - center */}
          <div className="text-center order-3 md:order-2">
            <h3 className="font-bold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2 inline-block text-left">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/experience" className="text-muted-foreground hover:text-primary transition-colors">
                  Experience
                </Link>
              </li>
              <li>
                <Link href="/publications" className="text-muted-foreground hover:text-primary transition-colors">
                  Publications
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info - left-aligned */}
          <div className="order-2 md:order-3 text-left">
            <h3 className="font-bold text-foreground mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start md:items-center gap-2">
                <Mail size={18} className="text-primary mt-1 md:mt-0" />
                <a
                  href="mailto:rohinitambe66@gmail.com"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  rohinitambe66@gmail.com
                </a>
              </li>
              <li className="flex items-start md:items-center gap-2">
                <Phone size={18} className="text-primary mt-1 md:mt-0" />
                <a
                  href="tel:+917972541768"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  +91-7972541768
                </a>
              </li>
              <li className="flex items-start md:items-center gap-2">
                <Linkedin size={18} className="text-primary mt-1 md:mt-0" />
                <a
                  href="https://linkedin.com/in/rohini-tambe-06297a192"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  LinkedIn Profile
                </a>
              </li>
              <li className="flex items-start md:items-center gap-2">
                <MapPin size={20} className="text-primary mt-1 md:mt-0 shrink-0" />
                <address className="not-italic text-muted-foreground text-sm">
                  Pimpri Chinchwad Education Trust's, Pimpri Chinchwad College Of Engineering, Sector-26, Pradhikaran,
                  Nigdi, Near Akurdi Railway Station, Pune - 411 044.
                </address>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">© {currentYear} Ms. Rohini Tambe. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                Privacy
              </a>
              <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                Terms
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

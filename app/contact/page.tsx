import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SectionHeader } from "@/components/section-header"
import { ContactForm } from "@/components/contact-form"
import { Card } from "@/components/ui/card"
import { Mail, Phone, Linkedin, MapPin } from "lucide-react"
import content from "@/content.json"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <SectionHeader
          title="Get in Touch"
          subtitle="Have a question or want to collaborate? I'd love to hear from you"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Info Cards */}
          <Card className="p-6 bg-white border border-border hover:shadow-lg transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Mail size={24} className="text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-2">Email</h3>
                <a
                  href={`mailto:${content.email}`}
                  className="text-primary hover:text-accent transition-colors text-sm"
                >
                  {content.email}
                </a>
                <p className="text-xs text-muted-foreground mt-2">Response within 24 hours</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white border border-border hover:shadow-lg transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-secondary/10 rounded-lg">
                <Phone size={24} className="text-secondary" />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-2">Phone</h3>
                <a href={`tel:${content.phone}`} className="text-primary hover:text-accent transition-colors text-sm">
                  {content.phone}
                </a>
                <p className="text-xs text-muted-foreground mt-2">Available during office hours</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white border border-border hover:shadow-lg transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-accent/10 rounded-lg">
                <Linkedin size={24} className="text-accent" />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-2">LinkedIn</h3>
                <a
                  href={`https://${content.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-accent transition-colors text-sm"
                >
                  View Profile
                </a>
                <p className="text-xs text-muted-foreground mt-2">Connect with me online</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Contact Form Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Send a Message</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Whether you have questions about my courses, want to discuss research opportunities, or need mentorship
              guidance, I'm here to help. Fill out the form and I'll get back to you as soon as possible.
            </p>

            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-foreground mb-2">Office Location</h3>
                <div className="flex items-start gap-3">
                  <MapPin size={20} className="text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Computer Engineering Department
                      <br />
                      PCCOE, Pune
                      <br />
                      Maharashtra, India
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-foreground mb-2">Office Hours</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>
                    <span className="font-semibold text-foreground">Monday to Saturday:</span> 9:00 am - 5:00 am
                  </li>
                  <li>
                    <span className="font-semibold text-foreground">Other times:</span> By appointment
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <ContactForm />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

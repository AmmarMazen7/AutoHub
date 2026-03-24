import Link from 'next/link'
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-foreground rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold text-lg">A</span>
              </div>
              <span className="text-lg font-bold">AutoHub</span>
            </div>
            <p className="text-sm opacity-90">
              Premium automotive marketplace connecting buyers with luxury and quality vehicles.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shop" className="opacity-90 hover:opacity-100 transition-opacity">
                  Shop Cars
                </Link>
              </li>
              <li>
                <Link href="/about" className="opacity-90 hover:opacity-100 transition-opacity">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="opacity-90 hover:opacity-100 transition-opacity">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="opacity-90 hover:opacity-100 transition-opacity">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="opacity-90 hover:opacity-100 transition-opacity">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="opacity-90 hover:opacity-100 transition-opacity">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="opacity-90 hover:opacity-100 transition-opacity">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="opacity-90 hover:opacity-100 transition-opacity">
                  Shipping Info
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:info@autohub.com" className="opacity-90 hover:opacity-100 transition-opacity">
                  info@autohub.com
                </a>
              </li>
              <li>
                <a href="tel:+1234567890" className="opacity-90 hover:opacity-100 transition-opacity">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="pt-2">
                <div className="flex gap-3">
                  <a href="#" className="opacity-90 hover:opacity-100 transition-opacity">
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a href="#" className="opacity-90 hover:opacity-100 transition-opacity">
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a href="#" className="opacity-90 hover:opacity-100 transition-opacity">
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a href="#" className="opacity-90 hover:opacity-100 transition-opacity">
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; {currentYear} AutoHub. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="opacity-90 hover:opacity-100 transition-opacity">
              Accessibility
            </a>
            <a href="#" className="opacity-90 hover:opacity-100 transition-opacity">
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

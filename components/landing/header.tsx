"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <nav className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">N</span>
            </div>
            <span className="text-xl font-semibold tracking-tight text-foreground">NODU</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#benefits" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Benefits
            </Link>
            <Link href="#marketplace" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Marketplace
            </Link>
            <Link href="#financing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Financing
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm">
              Explore Producers
            </Button>
            <Button size="sm">
              Join NODU
            </Button>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <Link href="#benefits" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Benefits
              </Link>
              <Link href="#marketplace" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Marketplace
              </Link>
              <Link href="#financing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Financing
              </Link>
              <div className="flex flex-col gap-2 pt-4">
                <Button variant="ghost" size="sm">
                  Explore Producers
                </Button>
                <Button size="sm">
                  Join NODU
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

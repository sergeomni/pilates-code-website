"use client"

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, Calendar, Send } from "lucide-react"
import Link from "next/link"

const METRIKA_ID = 114829390

const FITBASE_GROUP_URL =
  "https://pilatescode.fitbase.io/schedule-fitbase-widget?club=1"

const TELEGRAM_DIAGNOSTIC_URL = `https://t.me/pilatescode_spb?text=${encodeURIComponent(
  "Здравствуйте! Хочу записаться на персональную вводную диагностику в PILATES CODE."
)}`

function trackGoal(goalName: string) {
  if (typeof window !== "undefined" && typeof window.ym === "function") {
    window.ym(METRIKA_ID, "reachGoal", goalName)
  }
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const pathname = usePathname()
  const isHomePage = pathname === "/"

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (isHomePage) {
      e.preventDefault()
      const element = document.querySelector(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }
    setIsMobileMenuOpen(false)
  }

  const navLinks = [
    { href: "#system", label: "О системе «КОД»" },
    { href: "#programs", label: "Программы и цены" },
    { href: "#certificate", label: "Сертификат" },
    { href: "#faq", label: "FAQ" },
    { href: "#contacts", label: "Контакты" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-background/85 backdrop-blur-md border-b border-black/5"
      }`}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between h-16 md:h-20 gap-4">
          {/* Логотип */}
          <div className="flex items-center shrink-0">
            <Link
              href="/"
              aria-label="PILATES CODE - На главную"
              className="flex items-center"
            >
              <img
                src="/logo.svg"
                alt="PILATES CODE Logo"
                className="h-10 md:h-12 w-auto"
              />
            </Link>
          </div>

          {/* Основная навигация */}
          <nav
            aria-label="Основная навигация"
            className="hidden lg:flex items-center gap-6 xl:gap-7"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={`/${link.href}`}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm xl:text-[15px] font-normal text-foreground/85 hover:text-primary transition-colors duration-200 whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Правая группа действий */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href={FITBASE_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackGoal("header_minigroup_click")}
              className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/80 px-3.5 py-2 text-xs xl:text-sm font-normal text-foreground hover:border-primary/40 hover:text-primary transition-colors whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5 text-primary" />
              Мини-группы
            </Link>

            <Button
              asChild
              className="hidden sm:inline-flex rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-normal px-4 xl:px-5 h-9 xl:h-10 text-xs xl:text-sm whitespace-nowrap shadow-xs"
            >
              <Link
                href={TELEGRAM_DIAGNOSTIC_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackGoal("header_diagnostic_telegram_click")}
                className="inline-flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                Записаться на диагностику
              </Link>
            </Button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden inline-flex items-center justify-center rounded-xl p-2 text-foreground hover:bg-muted/60 hover:text-primary transition-colors"
              aria-label={isMobileMenuOpen ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Мобильное меню */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-background">
            <nav className="py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={`/${link.href}`}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="block w-full text-left px-3 py-2.5 rounded-xl text-foreground hover:bg-muted/50 hover:text-primary transition-colors font-normal text-base"
                >
                  {link.label}
                </Link>
              ))}

              <div className="px-2 pt-3 pb-1 border-t border-border mt-2 space-y-2.5">
                <Button
                  asChild
                  className="w-full rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-normal text-sm py-5"
                >
                  <Link
                    href={TELEGRAM_DIAGNOSTIC_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackGoal("header_diagnostic_telegram_click")
                      setIsMobileMenuOpen(false)
                    }}
                    className="inline-flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Записаться на диагностику
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="w-full rounded-xl border-primary/35 text-foreground hover:bg-primary/5 font-normal text-sm py-5"
                >
                  <Link
                    href={FITBASE_GROUP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackGoal("header_minigroup_click")
                      setIsMobileMenuOpen(false)
                    }}
                    className="inline-flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-4 h-4 text-primary" />
                    Расписание мини-групп
                  </Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/shared/logo";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { ThemeSwitcher } from "@/components/layout/theme-switcher";

const navLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/companies", label: "الشركات" },
  { href: "/trips", label: "الرحلات" },
  { href: "/tickets", label: "الحجوزات" },
  { href: "/dashboard", label: "حسابي" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <MaxWidthWrapper>
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Logo />
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Button
                  key={link.href}
                  variant="ghost"
                  asChild
                  className={cn(
                    "text-sm font-medium",
                    pathname === link.href
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Link href={link.href}>{link.label}</Link>
                </Button>
              ))}
            </nav>
          </div>

          <div className="hidden md:flex items-center gap-3 flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="ابحث عن رحلة..."
                className="pr-10"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            <ThemeSwitcher />
            <Button variant="action2" asChild className="hidden md:inline-flex">
              <Link href="/login">تسجيل الدخول</Link>
            </Button>
          </div>
        </div>
      </MaxWidthWrapper>
    </header>
  );
}

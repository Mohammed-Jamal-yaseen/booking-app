import Link from "next/link";
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { Separator } from "@/components/ui/separator";

const socialLinks = [
  { href: "#", icon: Facebook, label: "فيسبوك" },
  { href: "#", icon: Twitter, label: "تويتر" },
  { href: "#", icon: Instagram, label: "انستغرام" },
  { href: "#", icon: Youtube, label: "يوتيوب" },
];

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <MaxWidthWrapper className="py-10">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <Logo />
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5" />
              </Link>
            ))}
          </div>
        </div>
        <Separator className="my-6" />
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
          <p className="text-sm text-muted-foreground">
            جميع الحقوق محفوظة &copy; {new Date().getFullYear()} يامسافر
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/terms"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              الشروط والأحكام
            </Link>
            <Link
              href="/privacy"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              سياسة الخصوصية
            </Link>
          </div>
        </div>
      </MaxWidthWrapper>
    </footer>
  );
}

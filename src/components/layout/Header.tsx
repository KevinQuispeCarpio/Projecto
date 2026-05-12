"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Moon, Sun, Globe } from "lucide-react";
import { useTheme } from '@teispace/next-themes';
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface HeaderProps {
  dict: any;
  lang: "en" | "es";
}

export function Header({ dict, lang }: HeaderProps) {
  const { setTheme, theme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();

  const handleLanguageChange = (newLang: string) => {
    const newPathname = pathname.replace(`/${lang}`, `/${newLang}`);
    router.push(newPathname);
  };

  const navItems = [
    { name: dict.header.product, href: "#product" },
    { name: dict.header.howItWorks, href: "#how-it-works" },
    { name: dict.header.metrics, href: "#metrics" },
    { name: dict.header.pricing, href: "#pricing" },
    { name: dict.header.faq, href: "#faq" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Left: Logo */}
        <div className="flex w-[200px] items-center">
          <Link href={`/${lang}`} className="flex items-center space-x-2">
            <span className="text-xl font-bold tracking-tight text-gold">
              Lord Signal
            </span>
          </Link>
        </div>

        {/* Center: Nav (Fixed width to avoid jumping) */}
        <nav className="hidden md:flex w-[600px] justify-center items-center space-x-1 lg:space-x-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="px-4 py-2 text-sm font-medium transition-colors hover:text-gold w-[120px] text-center"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Right: Actions (Fixed width) */}
        <div className="flex w-[320px] items-center justify-end space-x-4">
          {/* Language Toggle */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="w-12">
                <Globe className="h-[1.2rem] w-[1.2rem]" />
                <span className="sr-only">Toggle language</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleLanguageChange("es")}>
                Español
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleLanguageChange("en")}>
                English
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="w-12"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          {/* CTA Primary */}
          <Button className="bg-gold text-gold-foreground hover:bg-gold/90 hidden sm:flex">
            {dict.header.downloadApp}
          </Button>
        </div>
      </div>
    </header>
  );
}

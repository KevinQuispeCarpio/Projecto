import Link from "next/link";

interface FooterProps {
  dict: any;
  lang: "en" | "es";
}

export function Footer({ dict, lang }: FooterProps) {
  return (
    <footer className="w-full border-t bg-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <span className="text-xl font-bold tracking-tight text-gold">
              Lord Signal
            </span>
            <p className="text-sm text-muted-foreground">
              {dict.hero.riskWarning}
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">{dict.header.product}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#features" className="hover:text-gold transition-colors">{dict.header.product}</Link></li>
              <li><Link href="#how-it-works" className="hover:text-gold transition-colors">{dict.header.howItWorks}</Link></li>
              <li><Link href="#metrics" className="hover:text-gold transition-colors">{dict.header.metrics}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#faq" className="hover:text-gold transition-colors">{dict.header.faq}</Link></li>
              <li><Link href="mailto:support@lordsignal.com" className="hover:text-gold transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/terms" className="hover:text-gold transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Lord Signal. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

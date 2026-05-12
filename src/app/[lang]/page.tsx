import { getDictionary } from "../dictionaries";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { SocialProof } from "@/components/sections/SocialProof";
import { ProductTour } from "@/components/sections/ProductTour";
import { Features } from "@/components/sections/Features";
import { Metrics } from "@/components/sections/Metrics";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { Button } from "@/components/ui/button";
import { DownloadModal } from "@/components/shared/DownloadModal";
import { ScrollToTop } from "@/components/shared/ScrollToTop";

export default async function LandingPage({
  params,
}: {
  params: Promise<{ lang: "en" | "es" }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <div className="flex min-h-screen flex-col">
      <Header dict={dict} lang={lang} />
      
      <main className="flex-grow">
        <Hero dict={dict} />
        
        <SocialProof dict={dict} />

        <ProductTour dict={dict} />

        <HowItWorks dict={dict} />
        <Features dict={dict} />

        <Metrics dict={dict} />

        <Gallery dict={dict} />

        <Testimonials dict={dict} />
        
        {/* Why Lord Signal */}
        <section className="py-24 bg-slate-900 text-white dark:bg-slate-100 dark:text-black">
          <div className="container mx-auto px-4 text-center max-w-4xl space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              {dict.whyLordSignal.title}
            </h2>
            <p className="text-xl opacity-80 leading-relaxed">
              {dict.whyLordSignal.description}
            </p>
          </div>
        </section>

        <Pricing dict={dict} />
        
        <FAQ dict={dict} />

        {/* CTA Final */}
        <section className="py-24 bg-gold text-gold-foreground">
          <div className="container mx-auto px-4 text-center max-w-3xl space-y-8">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
              {dict.ctaFinal.title}
            </h2>
            <p className="text-xl opacity-90">
              {dict.ctaFinal.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <DownloadModal dict={dict}>
                <Button size="lg" className="h-16 px-10 text-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-black dark:hover:bg-slate-100">
                  {dict.ctaFinal.downloadApp}
                </Button>
              </DownloadModal>
              <Button size="lg" variant="outline" className="h-16 px-10 text-xl border-2 border-gold-foreground/20 bg-transparent hover:bg-gold-foreground/10">
                {dict.ctaFinal.viewDemo}
              </Button>
            </div>
            <p className="text-sm opacity-70 italic">
              {dict.ctaFinal.riskNote}
            </p>
          </div>
        </section>
      </main>

      <Footer dict={dict} lang={lang} />
      <ScrollToTop />
    </div>
  );
}

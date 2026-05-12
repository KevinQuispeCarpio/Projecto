import { Button } from "@/components/ui/button";
import { DownloadModal } from "../shared/DownloadModal";
import HeroBackground from "./HeroBackground";

interface HeroProps {
  dict: any;
}

export function Hero({ dict }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-background pt-16 pb-24 lg:pt-32 lg:pb-40">
      <HeroBackground />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left space-y-8">
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
              {dict.hero.title.split(".")[0]}.
              <br />
              <span className="text-gold">{dict.hero.title.split(".")[1]}.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0">
              {dict.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <DownloadModal dict={dict}>
                <Button size="lg" className="h-14 px-8 text-lg bg-gold text-gold-foreground hover:bg-gold/90">
                  {dict.hero.downloadApp}
                </Button>
              </DownloadModal>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-2">
                {dict.hero.viewDemo}
              </Button>
            </div>
            <p className="text-sm text-muted-foreground/60 italic">
              {dict.hero.riskWarning}
            </p>
          </div>

          {/* 3D Mockup Simulation */}
          <div className="flex-1 relative w-full max-w-[500px] lg:max-w-none aspect-square">
            <div className="absolute inset-0 bg-gold/10 blur-[120px] rounded-full" />

            <div className="relative h-full w-full [perspective:1000px]">
              {/* Main Phone Mockup */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[580px] bg-slate-900 rounded-[3rem] border-[8px] border-slate-800 shadow-2xl transition-all duration-700 hover:rotate-y-[-10deg] hover:rotate-x-[5deg] z-20">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-30" />
                <div className="w-full h-full p-4 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 bg-gold rounded-2xl flex items-center justify-center text-black font-bold text-2xl">LS</div>
                  <div className="space-y-2">
                    <div className="text-gold font-bold">XAUUSD</div>
                    <div className="text-xs text-slate-400">ALERT INSTANTANEA</div>
                  </div>
                  <div className="w-full h-1 bg-slate-800 rounded-full" />
                  <div className="grid grid-cols-2 gap-4 w-full">
                    <div className="bg-slate-800 p-2 rounded-lg"><div className="text-[10px]">ENTRY</div><div className="text-xs font-bold text-white">2024.50</div></div>
                    <div className="bg-slate-800 p-2 rounded-lg"><div className="text-[10px]">TP</div><div className="text-xs font-bold text-green-500">2045.00</div></div>
                  </div>
                </div>
              </div>

              {/* Back Mockups */}
              <div className="absolute left-[20%] top-1/2 -translate-y-1/2 w-[240px] h-[500px] bg-slate-900/40 rounded-[2.5rem] border-[6px] border-slate-800/40 blur-[2px] -rotate-[15deg] transition-all duration-700 hover:rotate-[-20deg] z-10" />
              <div className="absolute right-[20%] top-1/2 -translate-y-1/2 w-[240px] h-[500px] bg-slate-900/40 rounded-[2.5rem] border-[6px] border-slate-800/40 blur-[2px] rotate-[15deg] transition-all duration-700 hover:rotate-[20deg] z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

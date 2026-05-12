interface HowItWorksProps {
  dict: any;
}

export function HowItWorks({ dict }: HowItWorksProps) {
  const steps = [
    {
      number: "01",
      title: dict.howItWorks.step1.title,
      description: dict.howItWorks.step1.description,
    },
    {
      number: "02",
      title: dict.howItWorks.step2.title,
      description: dict.howItWorks.step2.description,
    },
    {
      number: "03",
      title: dict.howItWorks.step3.title,
      description: dict.howItWorks.step3.description,
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              {dict.howItWorks.title}
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-[1px] bg-gold/20 -z-10" />
          
          {steps.map((step, index) => (
            <div key={index} className="space-y-6 group">
              <div className="w-24 h-24 rounded-2xl bg-gold flex items-center justify-center text-gold-foreground text-3xl font-bold transition-transform duration-500 group-hover:scale-110">
                {step.number}
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">{step.title}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

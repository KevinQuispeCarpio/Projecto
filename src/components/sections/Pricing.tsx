"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface PricingProps {
  dict: any;
}

export function Pricing({ dict }: PricingProps) {
  const [billing, setBilling] = useState<"monthly" | "yearly">("yearly");

  const plans = [
    {
      name: dict.pricing.starter.name,
      description: dict.pricing.starter.description,
      price: billing === "yearly" ? 49.67 : 59,
      period: "3 months",
      cta: dict.pricing.starter.cta,
      features: dict.pricing.starter.features,
      popular: false,
    },
    {
      name: dict.pricing.pro.name,
      description: dict.pricing.pro.description,
      price: billing === "yearly" ? 41.50 : 49,
      period: "6 months",
      cta: dict.pricing.pro.cta,
      features: dict.pricing.pro.features,
      popular: true,
      badge: dict.pricing.popular,
    },
    {
      name: dict.pricing.elite.name,
      description: dict.pricing.elite.description,
      price: billing === "yearly" ? 33.25 : 39,
      period: "12 months",
      cta: dict.pricing.elite.cta,
      features: dict.pricing.elite.features,
      popular: false,
      badge: dict.pricing.bestValue,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            {dict.pricing.title}
          </h2>
          <p className="text-xl text-muted-foreground">
            {dict.pricing.subtitle}
          </p>

          <div className="flex justify-center mt-8">
            <Tabs defaultValue="yearly" onValueChange={(v) => setBilling(v as any)} className="w-[300px]">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="monthly">{dict.pricing.monthly}</TabsTrigger>
                <TabsTrigger value="yearly">{dict.pricing.yearly}</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card key={index} className={cn(
              "relative flex flex-col transition-all duration-300",
              plan.popular ? "border-gold shadow-2xl scale-105 z-10 bg-card" : "border-gold/10 hover:border-gold/30 bg-card/50"
            )}>
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gold text-gold-foreground text-sm font-bold rounded-full">
                  {plan.badge}
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-6">
                <div className="flex items-baseline">
                  <span className="text-5xl font-bold">${plan.price}</span>
                  <span className="text-muted-foreground ml-2">/{dict.pricing.monthly.toLowerCase()}</span>
                </div>
                <div className="text-sm text-muted-foreground">
                  {dict.pricing.billedEvery} {plan.period}
                </div>
                <ul className="space-y-4">
                  {plan.features.map((feature: string, fIndex: number) => (
                    <li key={fIndex} className="flex items-start text-sm">
                      <Check className="h-5 w-5 text-gold mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className={cn(
                  "w-full h-12 text-lg font-bold transition-all duration-300",
                  plan.popular ? "bg-gold text-gold-foreground hover:bg-gold/90" : "bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-100 dark:hover:bg-slate-200 dark:text-black"
                )}>
                  {plan.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12 space-y-4">
          <Button variant="link" className="text-gold">
            {dict.pricing.viewAllFeatures}
          </Button>
          <p className="text-sm text-muted-foreground">
            {dict.pricing.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}

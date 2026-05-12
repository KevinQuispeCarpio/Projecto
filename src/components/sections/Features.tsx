import { 
  Bell, 
  Target, 
  FileText, 
  History, 
  BarChart3, 
  Moon 
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface FeaturesProps {
  dict: any;
}

export function Features({ dict }: FeaturesProps) {
  const features = [
    {
      icon: <Bell className="h-8 w-8 text-gold" />,
      title: dict.features.alertPush.title,
      description: dict.features.alertPush.description,
    },
    {
      icon: <Target className="h-8 w-8 text-gold" />,
      title: dict.features.slTpSignals.title,
      description: dict.features.slTpSignals.description,
    },
    {
      icon: <FileText className="h-8 w-8 text-gold" />,
      title: dict.features.setupDetail.title,
      description: dict.features.setupDetail.description,
    },
    {
      icon: <History className="h-8 w-8 text-gold" />,
      title: dict.features.historyTracking.title,
      description: dict.features.historyTracking.description,
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-gold" />,
      title: dict.features.consistencyMetrics.title,
      description: dict.features.consistencyMetrics.description,
    },
    {
      icon: <Moon className="h-8 w-8 text-gold" />,
      title: dict.features.premiumDark.title,
      description: dict.features.premiumDark.description,
    },
  ];

  return (
    <section id="product" className="py-24 bg-background/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            {dict.features.title}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card/50 border-gold/10 hover:border-gold/30 transition-all duration-300 group">
              <CardHeader>
                <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

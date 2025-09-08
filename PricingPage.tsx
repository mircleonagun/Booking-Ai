import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ArrowRight, Check, Star, Clock, Users, Zap } from 'lucide-react';

interface PricingPageProps {
  onPageChange: (page: string) => void;
}

export function PricingPage({ onPageChange }: PricingPageProps) {
  const characterDesignPrices = [
    {
      name: 'Basic Character',
      price: '$299',
      description: 'Perfect for single character projects',
      popular: false,
      features: [
        'One character design',
        'Three concept sketches',
        'Final high-resolution artwork',
        'Basic color palette',
        '2 revision rounds',
        'Commercial usage rights'
      ],
      timeline: '5-7 days'
    },
    {
      name: 'Character Package',
      price: '$799',
      description: 'Comprehensive character development',
      popular: true,
      features: [
        'One main character design',
        'Character sheet with expressions',
        'Three outfit variations',
        'Detailed color guide',
        'Multiple poses/angles',
        '4 revision rounds',
        'Vector and raster formats',
        'Commercial usage rights'
      ],
      timeline: '10-14 days'
    },
    {
      name: 'Character Series',
      price: '$1,899',
      description: 'Multiple characters with consistency',
      popular: false,
      features: [
        'Up to 4 character designs',
        'Consistent art style guide',
        'Character relationship sheet',
        'Full color palettes',
        'Expression studies for each',
        'Unlimited revisions',
        'All file formats',
        'Extended commercial rights',
        'Priority support'
      ],
      timeline: '3-4 weeks'
    }
  ];

  const audiobookPrices = [
    {
      name: 'Starter Audio',
      price: '$1,299',
      description: 'Professional narration for shorter works',
      popular: false,
      features: [
        'Up to 3 hours of content',
        'Professional narrator',
        'Basic sound editing',
        'Chapter markers',
        'MP3 delivery',
        '2 revision rounds'
      ],
      timeline: '2-3 weeks'
    },
    {
      name: 'Complete Audiobook',
      price: '$3,499',
      description: 'Full production for most books',
      popular: true,
      features: [
        'Up to 10 hours of content',
        'Premium narrator selection',
        'Professional sound design',
        'Background music/ambiance',
        'Multiple format delivery',
        'Unlimited minor revisions',
        'Royalty-free music license',
        'Distribution ready files'
      ],
      timeline: '4-6 weeks'
    },
    {
      name: 'Premium Production',
      price: '$6,999',
      description: 'Epic storytelling with full cast',
      popular: false,
      features: [
        'Up to 20 hours of content',
        'Multiple voice actors',
        'Custom sound effects',
        'Original music composition',
        'Advanced post-production',
        'Multi-format delivery',
        'Extended support',
        'Marketing audio clips',
        'Priority scheduling'
      ],
      timeline: '8-12 weeks'
    }
  ];

  const videoTrailerPrices = [
    {
      name: 'Quick Trailer',
      price: '$799',
      description: 'Effective video marketing on a budget',
      popular: false,
      features: [
        '60-90 second trailer',
        'Stock footage & music',
        'Basic motion graphics',
        'Social media formats',
        '2 revision rounds',
        'HD delivery'
      ],
      timeline: '1-2 weeks'
    },
    {
      name: 'Professional Trailer',
      price: '$1,899',
      description: 'Cinematic quality for serious impact',
      popular: true,
      features: [
        '90-180 second trailer',
        'Custom motion graphics',
        'Premium stock content',
        'Original music composition',
        'Multiple format exports',
        '4 revision rounds',
        '4K delivery available',
        'Branded intro/outro'
      ],
      timeline: '2-3 weeks'
    },
    {
      name: 'Epic Campaign',
      price: '$3,999',
      description: 'Complete video marketing suite',
      popular: false,
      features: [
        'Multiple trailer lengths',
        'Custom illustrations/animation',
        'Original soundtrack',
        'Advanced visual effects',
        'Social media campaign assets',
        'Unlimited revisions',
        'All formats & resolutions',
        'Extended usage rights',
        'Marketing consultation'
      ],
      timeline: '4-6 weeks'
    }
  ];

  const publishingPrices = [
    {
      name: 'Publishing Essentials',
      price: '$2,499',
      description: 'Core services to get published',
      popular: false,
      features: [
        'Professional editing',
        'Cover design',
        'Interior formatting',
        'ISBN assignment',
        'Basic distribution setup',
        'Author guidelines'
      ],
      timeline: '6-8 weeks'
    },
    {
      name: 'Complete Publishing',
      price: '$4,999',
      description: 'Full-service publishing solution',
      popular: true,
      features: [
        'Comprehensive editing',
        'Premium cover design',
        'Professional formatting',
        'ISBN & copyright',
        'Multi-platform distribution',
        'Marketing strategy',
        'Social media assets',
        'Launch campaign support',
        '6 months of guidance'
      ],
      timeline: '8-12 weeks'
    },
    {
      name: 'Author Partnership',
      price: '$9,999',
      description: 'Ongoing publishing partnership',
      popular: false,
      features: [
        'Everything in Complete',
        'Dedicated project manager',
        'Advanced marketing campaigns',
        'PR & media outreach',
        'Sales analytics & reporting',
        'Sequel planning support',
        '12 months of guidance',
        'Priority support',
        'Revenue optimization'
      ],
      timeline: '12-16 weeks'
    }
  ];

  const addOns = [
    { name: 'Rush Delivery (50% faster)', price: '+30%' },
    { name: 'Additional Revisions (per round)', price: '$150' },
    { name: 'Style Guide Creation', price: '$299' },
    { name: 'Usage Rights Extension', price: '$199' },
    { name: 'Source Files Package', price: '$399' },
    { name: 'Video Call Consultation (1 hour)', price: '$149' }
  ];

  const PricingCard = ({ 
    package: pkg, 
    onSelect 
  }: { 
    package: typeof characterDesignPrices[0], 
    onSelect: () => void 
  }) => (
    <Card className={`relative ${pkg.popular ? 'border-primary shadow-lg scale-105' : ''}`}>
      {pkg.popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <Badge className="bg-primary text-primary-foreground">
            <Star className="w-3 h-3 mr-1" />
            Most Popular
          </Badge>
        </div>
      )}
      <CardHeader className="text-center pb-4">
        <CardTitle className="text-2xl">{pkg.name}</CardTitle>
        <CardDescription>{pkg.description}</CardDescription>
        <div className="text-4xl font-bold text-primary mt-4">{pkg.price}</div>
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mt-2">
          <Clock className="w-4 h-4" />
          {pkg.timeline}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="space-y-3">
          {pkg.features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
        <Button 
          className="w-full mt-6" 
          variant={pkg.popular ? "default" : "outline"}
          onClick={onSelect}
        >
          Get Started
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/20 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Badge variant="secondary" className="px-4 py-2">
            Transparent Pricing
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-primary">
            Pricing That Scales With Your Vision
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose the perfect package for your project. All packages include professional quality, 
            timely delivery, and ongoing support. No hidden fees, no surprises.
          </p>
        </div>
      </section>

      {/* Pricing Tabs */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Tabs defaultValue="character" className="space-y-8">
            <TabsList className="grid grid-cols-2 lg:grid-cols-4 w-full max-w-2xl mx-auto">
              <TabsTrigger value="character">Character Design</TabsTrigger>
              <TabsTrigger value="audiobook">Audiobooks</TabsTrigger>
              <TabsTrigger value="video">Video Trailers</TabsTrigger>
              <TabsTrigger value="publishing">Publishing</TabsTrigger>
            </TabsList>

            <TabsContent value="character" className="space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold">Character Design Packages</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Professional character illustrations tailored to your story and style preferences.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {characterDesignPrices.map((pkg, index) => (
                  <PricingCard 
                    key={index} 
                    package={pkg} 
                    onSelect={() => onPageChange('contact')} 
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="audiobook" className="space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold">Audiobook Production Packages</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Professional audiobook production with skilled narrators and sound design.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {audiobookPrices.map((pkg, index) => (
                  <PricingCard 
                    key={index} 
                    package={pkg} 
                    onSelect={() => onPageChange('contact')} 
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="video" className="space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold">Video Trailer Packages</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Cinematic trailers that showcase your story and captivate audiences.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {videoTrailerPrices.map((pkg, index) => (
                  <PricingCard 
                    key={index} 
                    package={pkg} 
                    onSelect={() => onPageChange('contact')} 
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="publishing" className="space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold">Publishing Packages</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Complete publishing solutions from editing to market launch.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {publishingPrices.map((pkg, index) => (
                  <PricingCard 
                    key={index} 
                    package={pkg} 
                    onSelect={() => onPageChange('contact')} 
                  />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Add-ons & FAQ */}
      <section className="bg-accent/50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Add-ons */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-primary">Add-on Services</h3>
              <p className="text-muted-foreground">
                Enhance your package with these optional services to perfectly match your needs.
              </p>
              <div className="space-y-3">
                {addOns.map((addon, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-white rounded-lg">
                    <span>{addon.name}</span>
                    <span className="font-semibold text-primary">{addon.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Features */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-primary">Why Choose Our Packages?</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <Zap className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Fast Turnaround</h4>
                    <p className="text-sm text-muted-foreground">
                      Professional quality delivered on time, every time.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <Users className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Expert Team</h4>
                    <p className="text-sm text-muted-foreground">
                      Skilled professionals with years of industry experience.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Satisfaction Guarantee</h4>
                    <p className="text-sm text-muted-foreground">
                      We work until you're completely happy with the result.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Projects */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl font-bold text-primary">
            Need Something Custom?
          </h2>
          <p className="text-xl text-muted-foreground">
            Every project is unique. If our standard packages don't quite fit your vision, 
            let's create a custom solution that perfectly matches your needs and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => onPageChange('contact')}
              className="text-lg px-8 py-3"
            >
              Get Custom Quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => onPageChange('portfolio')}
              className="text-lg px-8 py-3"
            >
              View Our Work
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Ready to Bring Your Story to Life?
          </h2>
          <p className="text-xl opacity-90">
            Choose your package and let's get started. Free consultation included with every project.
          </p>
          <Button 
            size="lg"
            variant="secondary"
            onClick={() => onPageChange('contact')}
            className="text-lg px-8 py-3"
          >
            Start Your Project Today
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}
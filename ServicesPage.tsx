import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowRight, Palette, BookOpen, Video, Users, Check, Clock, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ServicesPageProps {
  onPageChange: (page: string) => void;
}

export function ServicesPage({ onPageChange }: ServicesPageProps) {
  const services = [
    {
      icon: Palette,
      title: 'Character Design',
      subtitle: 'Bring Your Characters to Life',
      description: 'Professional character illustrations that capture personality, emotion, and story. Perfect for books, games, marketing, and more.',
      image: 'https://images.unsplash.com/photo-1648824156751-b994ece57a10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFyYWN0ZXIlMjBkZXNpZ24lMjBpbGx1c3RyYXRpb24lMjBhcnR8ZW58MXx8fHwxNzU2MDIzMjY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      features: [
        'Custom character illustrations',
        'Character sheets & model guides',
        'Expression studies',
        'Outfit & prop variations',
        'Multiple art styles available'
      ],
      examples: [
        'Fantasy novel protagonists',
        'Children\'s book characters',
        'Game avatar designs',
        'Brand mascots',
        'Comic book heroes'
      ],
      timeline: '1-2 weeks',
      startingPrice: '$299'
    },
    {
      icon: BookOpen,
      title: 'Audiobook Production',
      subtitle: 'Transform Stories into Audio Experiences',
      description: 'Professional audiobook production with skilled narrators, sound design, and post-production to create immersive listening experiences.',
      image: 'https://images.unsplash.com/photo-1642181329718-5f13fbc560b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdWRpb2Jvb2slMjByZWNvcmRpbmclMjBzdHVkaW8lMjBtaWNyb3Bob25lfGVufDF8fHx8MTc1NjAyMzI2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      features: [
        'Professional voice actors',
        'Studio-quality recording',
        'Sound effects & ambiance',
        'Chapter markers & metadata',
        'Multiple format delivery'
      ],
      examples: [
        'Fiction novels',
        'Non-fiction guides',
        'Children\'s stories',
        'Educational content',
        'Memoir narrations'
      ],
      timeline: '3-6 weeks',
      startingPrice: '$1,299'
    },
    {
      icon: Video,
      title: 'Video Trailers',
      subtitle: 'Cinematic Marketing that Captivates',
      description: 'Compelling video trailers that showcase your story\'s essence and hook your audience from the first frame.',
      image: 'https://images.unsplash.com/photo-1655828913505-9fb4193d4452?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHByb2R1Y3Rpb24lMjBmaWxtaW5nJTIwY2FtZXJhfGVufDF8fHx8MTc1NjAyMzI2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      features: [
        'Cinematic editing & effects',
        'Original music & sound design',
        'Motion graphics & typography',
        'Social media optimized formats',
        'Multiple length versions'
      ],
      examples: [
        'Book launch trailers',
        'Series announcements',
        'Author introductions',
        'Event promotions',
        'Social media teasers'
      ],
      timeline: '2-3 weeks',
      startingPrice: '$799'
    },
    {
      icon: Users,
      title: 'Full-Service Publishing',
      subtitle: 'From Concept to Market Success',
      description: 'Complete publishing solutions including editing, design, marketing strategy, and distribution to help your story reach its audience.',
      image: 'https://images.unsplash.com/photo-1648536524290-590fb42a04aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdWJsaXNoaW5nJTIwYm9va3MlMjB3cml0aW5nJTIwY3JlYXRpdmV8ZW58MXx8fHwxNzU2MDIzMjcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      features: [
        'Professional editing & proofreading',
        'Cover design & formatting',
        'Marketing strategy development',
        'Distribution setup',
        'Launch campaign management'
      ],
      examples: [
        'Self-publishing guidance',
        'Traditional publishing prep',
        'Digital-first releases',
        'Series launches',
        'Author platform building'
      ],
      timeline: '6-12 weeks',
      startingPrice: '$2,499'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/20 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Badge variant="secondary" className="px-4 py-2">
            Professional Creative Services
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-primary">
            Services That Bring Stories to Life
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From initial concept to final delivery, we provide comprehensive creative services 
            that transform your ideas into professional, market-ready content.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-20">
          {services.map((service, index) => (
            <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${
              index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
            }`}>
              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-primary">{service.title}</h2>
                    <p className="text-lg text-muted-foreground">{service.subtitle}</p>
                  </div>
                </div>

                <p className="text-lg text-muted-foreground">{service.description}</p>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      What's Included
                    </h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="text-muted-foreground flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Star className="h-4 w-4 text-primary" />
                      Perfect For
                    </h4>
                    <ul className="space-y-2">
                      {service.examples.map((example, idx) => (
                        <li key={idx} className="text-muted-foreground flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-center gap-6 pt-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{service.timeline}</span>
                  </div>
                  <div className="text-2xl font-bold text-primary">
                    Starting at {service.startingPrice}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    size="lg"
                    onClick={() => onPageChange('pricing')}
                  >
                    View Pricing
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    onClick={() => onPageChange('portfolio')}
                  >
                    See Examples
                  </Button>
                </div>
              </div>

              <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <ImageWithFallback
                  src={service.image}
                  alt={service.title}
                  className="rounded-lg shadow-2xl w-full h-auto"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl opacity-90">
            Let's discuss your vision and create something extraordinary together. 
            Get a personalized quote and timeline for your project.
          </p>
          <Button 
            size="lg"
            variant="secondary"
            onClick={() => onPageChange('contact')}
            className="text-lg px-8 py-3"
          >
            Get Your Free Quote
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}
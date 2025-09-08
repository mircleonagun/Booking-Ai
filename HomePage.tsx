import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowRight, Palette, BookOpen, Video, Users, Check, Star, Play, Quote, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomePageProps {
  onPageChange: (page: string) => void;
}

export function HomePage({ onPageChange }: HomePageProps) {
  const services = [
    {
      icon: Palette,
      title: 'Character Design',
      description: 'Bring your characters to life with professional illustrations that capture personality and emotion.',
      startingPrice: '$299',
      features: ['Custom illustrations', 'Multiple revisions', 'Commercial rights']
    },
    {
      icon: BookOpen,
      title: 'Audiobook Production',
      description: 'Transform your written stories into immersive audio experiences with professional narration.',
      startingPrice: '$1,299',
      features: ['Professional narrators', 'Sound design', 'Multiple formats']
    },
    {
      icon: Video,
      title: 'Video Trailers',
      description: 'Create compelling cinematic trailers that showcase your story and engage your audience.',
      startingPrice: '$799',
      features: ['Cinematic quality', 'Original music', 'Social media ready']
    },
    {
      icon: Users,
      title: 'Full-Service Publishing',
      description: 'Complete publishing solutions from editing to marketing to help your story reach its audience.',
      startingPrice: '$2,499',
      features: ['End-to-end service', 'Marketing support', 'Distribution']
    }
  ];

  const testimonials = [
    {
      quote: "Moving Pictures transformed my simple character descriptions into stunning, professional illustrations that perfectly captured what I envisioned. The attention to detail is incredible.",
      author: "Elena Rodriguez",
      role: "Fantasy Author",
      rating: 5,
      project: "Character Design"
    },
    {
      quote: "The audiobook production quality exceeded all my expectations. Professional narration, perfect sound design, and delivered exactly on time. Highly recommended!",
      author: "Michael Chen",
      role: "Non-fiction Writer",
      rating: 5,
      project: "Audiobook Production"
    },
    {
      quote: "Their video trailer perfectly captured the essence of my book and has helped drive significant sales. The team understood my vision from day one.",
      author: "Sarah Thompson", 
      role: "Romance Novelist",
      rating: 5,
      project: "Video Trailer"
    }
  ];

  const stats = [
    { number: '500+', label: 'Projects Completed' },
    { number: '98%', label: 'Client Satisfaction' },
    { number: '150+', label: 'Happy Authors' },
    { number: '24hr', label: 'Response Time' }
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery Call',
      description: 'We start with a free consultation to understand your vision, goals, and requirements.'
    },
    {
      step: '02',
      title: 'Custom Proposal',
      description: 'Receive a detailed proposal with timeline, pricing, and project roadmap tailored to you.'
    },
    {
      step: '03',
      title: 'Creative Production',
      description: 'Our expert team brings your story to life with regular updates and collaboration.'
    },
    {
      step: '04',
      title: 'Delivery & Launch',
      description: 'Get your completed project with all files, rights, and ongoing support for success.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/20 py-20 px-4 sm:px-6 lg:px-8">
        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="px-4 py-2">
                  ✨ Professional Creative Services
                </Badge>
                
                <h1 className="text-4xl sm:text-6xl font-bold text-primary leading-tight">
                  Expand Your Story
                </h1>
                
                <p className="text-xl text-muted-foreground max-w-lg">
                  From character design to audiobooks, video trailers to publishing - 
                  we help authors and creators bring their stories to life with professional, 
                  market-ready creative content.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg"
                  onClick={() => onPageChange('contact')}
                  className="text-lg px-8 py-4"
                >
                  Start Your Project
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => onPageChange('portfolio')}
                  className="text-lg px-8 py-4"
                >
                  <Play className="mr-2 h-5 w-5" />
                  View Our Work
                </Button>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-primary/10 border-2 border-white flex items-center justify-center">
                      <span className="text-xs font-semibold text-primary">{i}</span>
                    </div>
                  ))}
                </div>
                <div className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">150+ authors</span> trust us with their stories
                </div>
              </div>
            </div>

            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1598646456458-cf9f5173d283?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHN0b3J5dGVsbGluZyUyMGJvb2tzJTIwd3JpdGluZ3xlbnwxfHx8fDE3NTYwMjQxNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Creative storytelling and publishing"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
              
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm font-semibold">Live Projects: 23</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-sm opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary">
              Services That Bring Stories to Life
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Professional creative services designed to help authors and creators 
              transform their ideas into market-ready content that captivates audiences.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="h-full hover:shadow-lg transition-shadow">
                <CardHeader className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <Badge variant="outline">
                      From {service.startingPrice}
                    </Badge>
                  </div>
                  <div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full" 
                    variant="outline"
                    onClick={() => onPageChange('services')}
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center pt-8">
            <Button 
              size="lg"
              onClick={() => onPageChange('services')}
            >
              View All Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-accent/50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary">
              How We Work Together
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our proven process ensures your project is delivered on time, 
              on budget, and exceeds your expectations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                    {item.step}
                  </div>
                  {index < process.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-8 h-0.5 bg-border -translate-y-0.5" />
                  )}
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary">
              What Our Clients Say
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real feedback from authors and creators who've worked with us 
              to bring their stories to life.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="h-full">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-primary/20" />
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="border-t pt-4">
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    <Badge variant="outline" className="mt-2">
                      {testimonial.project}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/20 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary">
                  Why Authors Choose Moving Pictures
                </h2>
                <p className="text-xl text-muted-foreground">
                  We're not just service providers - we're creative partners invested 
                  in your story's success.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Professional Quality Guaranteed</h4>
                    <p className="text-muted-foreground">
                      Every project meets industry standards and exceeds client expectations.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <TrendingUp className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Proven Track Record</h4>
                    <p className="text-muted-foreground">
                      500+ successful projects with 98% client satisfaction rate.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <Users className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Dedicated Support Team</h4>
                    <p className="text-muted-foreground">
                      Personal project managers and 24-hour response time guaranteed.
                    </p>
                  </div>
                </div>
              </div>

              <Button 
                size="lg"
                onClick={() => onPageChange('portfolio')}
              >
                See Our Portfolio
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1752650733757-bcb151bc2045?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjcmVhdGl2ZSUyMHRlYW0lMjB3b3JraW5nfGVufDF8fHx8MTc1NjAyNDE3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Professional creative team working"
                className="rounded-2xl shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl sm:text-5xl font-bold">
            Ready to Expand Your Story?
          </h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Join 150+ authors who've transformed their ideas into professional, 
            market-ready content. Start with a free consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              variant="secondary"
              onClick={() => onPageChange('contact')}
              className="text-lg px-8 py-4"
            >
              Get Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => onPageChange('pricing')}
              className="text-lg px-8 py-4 border-white/20 text-white hover:bg-white hover:text-primary"
            >
              View Pricing
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
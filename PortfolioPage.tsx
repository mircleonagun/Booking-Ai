import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ArrowRight, Play, Download, ExternalLink, Heart, Eye } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PortfolioPageProps {
  onPageChange: (page: string) => void;
}

export function PortfolioPage({ onPageChange }: PortfolioPageProps) {
  const portfolioItems = {
    characterDesign: [
      {
        title: 'Fantasy Warrior Series',
        description: 'Character designs for an epic fantasy novel series featuring detailed armor and weapons.',
        image: 'https://images.unsplash.com/photo-1577720086808-ee62b140bc0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwY2hhcmFjdGVyJTIwaWxsdXN0cmF0aW9uJTIwYXJ0d29ya3xlbnwxfHx8fDE3NTYwMjMzMTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        client: 'Emerald Tales Publishing',
        category: 'Fantasy',
        stats: { views: '12.5K', likes: '2.1K' }
      },
      {
        title: 'Children\'s Adventure Characters',
        description: 'Colorful and friendly character designs for a children\'s book series about magical adventures.',
        image: 'https://images.unsplash.com/photo-1649750291589-8812197b698c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMGJvb2slMjBpbGx1c3RyYXRpb24lMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NTYwMjMzMTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        client: 'Little Dreamers Press',
        category: 'Children\'s',
        stats: { views: '8.3K', likes: '1.8K' }
      },
      {
        title: 'Sci-Fi Portrait Collection',
        description: 'Futuristic character portraits with cyberpunk aesthetics and detailed digital art techniques.',
        image: 'https://images.unsplash.com/photo-1751480433116-dc745e575a29?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwYXJ0JTIwcG9ydHJhaXQlMjBjaGFyYWN0ZXJ8ZW58MXx8fHwxNzU2MDIzMzI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        client: 'Neon Futures Games',
        category: 'Sci-Fi',
        stats: { views: '15.7K', likes: '3.2K' }
      }
    ],
    audiobooks: [
      {
        title: 'The Midnight Chronicles',
        description: 'A thrilling mystery audiobook with atmospheric sound design and professional narration.',
        image: 'https://images.unsplash.com/photo-1609348445085-13fc7e652d3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdWRpb2Jvb2slMjBoZWFkcGhvbmVzJTIwbGlzdGVuaW5nfGVufDF8fHx8MTc1NjAxODY2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        client: 'Mystery House Audio',
        duration: '8 hours 32 minutes',
        narrator: 'James Morrison',
        stats: { downloads: '5.2K', rating: '4.8/5' }
      },
      {
        title: 'Learning Spanish: Complete Guide',
        description: 'Educational audiobook with clear pronunciation guides and interactive exercises.',
        image: 'https://images.unsplash.com/photo-1642181329718-5f13fbc560b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdWRpb2Jvb2slMjByZWNvcmRpbmclMjBzdHVkaW8lMjBtaWNyb3Bob25lfGVufDF8fHx8MTc1NjAyMzI2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        client: 'EduAudio Solutions',
        duration: '12 hours 15 minutes',
        narrator: 'Maria Rodriguez',
        stats: { downloads: '3.8K', rating: '4.9/5' }
      }
    ],
    videoTrailers: [
      {
        title: 'Epic Fantasy Launch Trailer',
        description: 'Cinematic book trailer with motion graphics, original music, and compelling narration.',
        image: 'https://images.unsplash.com/photo-1730890754876-1657029c9eb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjB0aW1lbGluZSUyMHByb2R1Y3Rpb258ZW58MXx8fHwxNzU2MDIzMzIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        client: 'DragonHeart Publishing',
        duration: '2:30',
        format: '4K, Social Media cuts',
        stats: { views: '45.2K', shares: '1.2K' }
      },
      {
        title: 'Author Introduction Video',
        description: 'Professional author introduction with branded graphics and engaging storytelling.',
        image: 'https://images.unsplash.com/photo-1655828913505-9fb4193d4452?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHByb2R1Y3Rpb24lMjBmaWxtaW5nJTIwY2FtZXJhfGVufDF8fHx8MTc1NjAyMzI2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        client: 'Sarah Mitchell',
        duration: '1:45',
        format: 'HD, Multiple ratios',
        stats: { views: '28.7K', shares: '892' }
      }
    ],
    publishing: [
      {
        title: 'Complete Novel Package',
        description: 'Full-service publishing including editing, cover design, formatting, and marketing strategy.',
        image: 'https://images.unsplash.com/photo-1628988253393-67a6293ea2f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rJTIwY292ZXIlMjBkZXNpZ24lMjBwdWJsaXNoaW5nfGVufDF8fHx8MTc1NjAyMzMyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        client: 'Independent Author',
        services: 'Editing, Design, Marketing',
        timeline: '8 weeks',
        stats: { sales: '2.5K copies', rating: '4.7/5' }
      },
      {
        title: 'Children\'s Book Series',
        description: 'Three-book series with consistent branding, illustrations, and coordinated launch strategy.',
        image: 'https://images.unsplash.com/photo-1648536524290-590fb42a04aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdWJsaXNoaW5nJTIwYm9va3MlMjB3cml0aW5nJTIwY3JlYXRpdmV8ZW58MXx8fHwxNzU2MDIzMjcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        client: 'Rainbow Books Publishing',
        services: 'Full Series Management',
        timeline: '16 weeks',
        stats: { sales: '4.1K copies', rating: '4.9/5' }
      }
    ]
  };

  const testimonials = [
    {
      quote: "Moving Pictures transformed my characters from simple descriptions into living, breathing personalities. The attention to detail is extraordinary.",
      author: "Elena Rodriguez",
      role: "Fantasy Author",
      project: "Character Design"
    },
    {
      quote: "The audiobook production quality exceeded all my expectations. Professional, timely, and the final product sounds absolutely amazing.",
      author: "Michael Chen",
      role: "Non-fiction Writer",
      project: "Audiobook Production"
    },
    {
      quote: "Their video trailer captured the essence of my book perfectly. It's helped drive significant sales and engagement on social media.",
      author: "Sarah Thompson",
      role: "Romance Novelist",
      project: "Video Trailer"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/20 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Badge variant="secondary" className="px-4 py-2">
            Portfolio & Demos
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-primary">
            Our Creative Work in Action
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore examples of our character designs, audiobooks, video trailers, and publishing projects. 
            See how we've helped authors and creators bring their stories to life.
          </p>
        </div>
      </section>

      {/* Portfolio Tabs */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Tabs defaultValue="characterDesign" className="space-y-8">
            <TabsList className="grid grid-cols-2 lg:grid-cols-4 w-full max-w-2xl mx-auto">
              <TabsTrigger value="characterDesign">Character Design</TabsTrigger>
              <TabsTrigger value="audiobooks">Audiobooks</TabsTrigger>
              <TabsTrigger value="videoTrailers">Video Trailers</TabsTrigger>
              <TabsTrigger value="publishing">Publishing</TabsTrigger>
            </TabsList>

            <TabsContent value="characterDesign" className="space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold">Character Design Portfolio</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Custom character illustrations that bring personalities to life across various genres and styles.
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {portfolioItems.characterDesign.map((item, index) => (
                  <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative group">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.title}
                        className="w-full h-64 object-cover"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Button variant="secondary" size="sm">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <Badge variant="outline">{item.category}</Badge>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Eye className="h-3 w-3" />
                              {item.stats.views}
                            </span>
                            <span className="flex items-center gap-1">
                              <Heart className="h-3 w-3" />
                              {item.stats.likes}
                            </span>
                          </div>
                        </div>
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                        <p className="text-sm font-medium">Client: {item.client}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="audiobooks" className="space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold">Audiobook Productions</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Professional audiobook productions with skilled narrators and immersive sound design.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                {portfolioItems.audiobooks.map((item, index) => (
                  <Card key={index} className="overflow-hidden">
                    <div className="grid md:grid-cols-2">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.title}
                        className="w-full h-48 md:h-full object-cover"
                      />
                      <CardContent className="p-6 space-y-4">
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                        <div className="space-y-2 text-sm">
                          <p><span className="font-medium">Client:</span> {item.client}</p>
                          <p><span className="font-medium">Duration:</span> {item.duration}</p>
                          <p><span className="font-medium">Narrator:</span> {item.narrator}</p>
                        </div>
                        <div className="flex items-center justify-between pt-3">
                          <div className="text-sm text-muted-foreground">
                            {item.stats.downloads} downloads • {item.stats.rating}
                          </div>
                          <Button size="sm" variant="outline">
                            <Play className="h-3 w-3 mr-2" />
                            Preview
                          </Button>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="videoTrailers" className="space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold">Video Trailers</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Cinematic trailers that capture the essence of your story and engage your audience.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                {portfolioItems.videoTrailers.map((item, index) => (
                  <Card key={index} className="overflow-hidden">
                    <div className="relative group">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Button variant="secondary">
                          <Play className="h-5 w-5 mr-2" />
                          Watch Trailer
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-6 space-y-4">
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-medium">Client:</span> {item.client}</p>
                        <p><span className="font-medium">Duration:</span> {item.duration}</p>
                        <p><span className="font-medium">Format:</span> {item.format}</p>
                      </div>
                      <div className="flex items-center justify-between pt-3">
                        <div className="text-sm text-muted-foreground">
                          {item.stats.views} views • {item.stats.shares} shares
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="publishing" className="space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold">Publishing Projects</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Complete publishing solutions from concept to market success.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                {portfolioItems.publishing.map((item, index) => (
                  <Card key={index} className="overflow-hidden">
                    <div className="grid md:grid-cols-2">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.title}
                        className="w-full h-48 md:h-full object-cover"
                      />
                      <CardContent className="p-6 space-y-4">
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                        <div className="space-y-2 text-sm">
                          <p><span className="font-medium">Client:</span> {item.client}</p>
                          <p><span className="font-medium">Services:</span> {item.services}</p>
                          <p><span className="font-medium">Timeline:</span> {item.timeline}</p>
                        </div>
                        <div className="flex items-center justify-between pt-3">
                          <div className="text-sm text-muted-foreground">
                            {item.stats.sales} • {item.stats.rating}
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-accent/50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold text-primary">
              What Our Clients Say
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hear from authors and creators who've worked with us to bring their stories to life.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white">
                <CardContent className="p-6 space-y-4">
                  <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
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

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Ready to Create Your Portfolio Piece?
          </h2>
          <p className="text-xl opacity-90">
            Join our satisfied clients and let's create something amazing together. 
            Start with a free consultation to discuss your project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              variant="secondary"
              onClick={() => onPageChange('contact')}
              className="text-lg px-8 py-3"
            >
              Start Your Project
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => onPageChange('pricing')}
              className="text-lg px-8 py-3 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              View Pricing
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
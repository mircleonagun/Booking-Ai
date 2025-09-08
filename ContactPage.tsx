import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Checkbox } from './ui/checkbox';
import { Mail, Phone, MapPin, Clock, MessageCircle, Send, CheckCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { analytics } from '../utils/analytics';

interface ContactPageProps {
  onPageChange: (page: string) => void;
}

export function ContactPage({ onPageChange }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    timeline: '',
    projectDescription: '',
    hasExistingContent: false,
    preferredContact: 'email',
    newsletter: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Track form submission
    analytics.submitContactForm(formData.service || 'general_inquiry');
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success("Thank you! We'll get back to you within 24 hours.");
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    // Track when user starts filling out the form (first interaction)
    if (field === 'name' && formData.name === '' && typeof value === 'string' && value.length > 0) {
      analytics.startContactForm();
    }
    
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email',
      value: 'hello@movingpictures.ai',
      description: 'Send us a detailed message',
      action: 'mailto:hello@movingpictures.ai',
      onClick: () => analytics.clickEmail()
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      value: '+1 (555) 123-4567',
      description: 'Quick questions and updates',
      action: 'https://wa.me/15551234567',
      onClick: () => analytics.clickWhatsApp()
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+1 (555) 123-4567',
      description: 'Direct consultation calls',
      action: 'tel:+15551234567',
      onClick: () => analytics.clickPhone()
    }
  ];

  const officeInfo = [
    {
      icon: MapPin,
      title: 'Location',
      value: 'San Francisco, CA'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      value: 'Mon-Fri 9AM-6PM PST'
    }
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center space-y-6 max-w-md">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-primary">Thank You!</h1>
          <p className="text-muted-foreground">
            Your message has been received. We'll review your project details and get back to you within 24 hours with next steps.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button onClick={() => onPageChange('home')}>
              Return Home
            </Button>
            <Button 
              variant="outline" 
              onClick={() => {
                setIsSubmitted(false);
                setFormData({
                  name: '',
                  email: '',
                  phone: '',
                  service: '',
                  budget: '',
                  timeline: '',
                  projectDescription: '',
                  hasExistingContent: false,
                  preferredContact: 'email',
                  newsletter: false
                });
              }}
            >
              Submit Another Request
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/20 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Badge variant="secondary" className="px-4 py-2">
            Let's Work Together
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-primary">
            Start Your Creative Journey
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to bring your story to life? Share your vision with us and we'll create a custom proposal 
            that fits your needs, timeline, and budget. Free consultation included.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Project Details</CardTitle>
                  <CardDescription>
                    Tell us about your project so we can provide the most accurate quote and timeline.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Info */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          required
                          placeholder="Your full name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          required
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>

                    {/* Project Details */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="service">Primary Service *</Label>
                        <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose a service" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="character-design">Character Design</SelectItem>
                            <SelectItem value="audiobook">Audiobook Production</SelectItem>
                            <SelectItem value="video-trailer">Video Trailer</SelectItem>
                            <SelectItem value="publishing">Publishing Services</SelectItem>
                            <SelectItem value="multiple">Multiple Services</SelectItem>
                            <SelectItem value="custom">Custom Project</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="budget">Project Budget</Label>
                        <Select value={formData.budget} onValueChange={(value) => handleInputChange('budget', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select budget range" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="under-1k">Under $1,000</SelectItem>
                            <SelectItem value="1k-3k">$1,000 - $3,000</SelectItem>
                            <SelectItem value="3k-5k">$3,000 - $5,000</SelectItem>
                            <SelectItem value="5k-10k">$5,000 - $10,000</SelectItem>
                            <SelectItem value="over-10k">Over $10,000</SelectItem>
                            <SelectItem value="discuss">Let's Discuss</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="timeline">Preferred Timeline</Label>
                      <Select value={formData.timeline} onValueChange={(value) => handleInputChange('timeline', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="When do you need this completed?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="asap">ASAP (Rush charges apply)</SelectItem>
                          <SelectItem value="1-month">Within 1 month</SelectItem>
                          <SelectItem value="2-months">1-2 months</SelectItem>
                          <SelectItem value="3-months">2-3 months</SelectItem>
                          <SelectItem value="flexible">I'm flexible</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Project Description *</Label>
                      <Textarea
                        id="description"
                        value={formData.projectDescription}
                        onChange={(e) => handleInputChange('projectDescription', e.target.value)}
                        required
                        placeholder="Tell us about your project, your vision, target audience, style preferences, and any specific requirements..."
                        rows={6}
                      />
                    </div>

                    {/* Additional Options */}
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="existing-content"
                          checked={formData.hasExistingContent}
                          onCheckedChange={(checked) => handleInputChange('hasExistingContent', !!checked)}
                        />
                        <Label htmlFor="existing-content">
                          I have existing content/materials to share
                        </Label>
                      </div>

                      <div className="space-y-3">
                        <Label>Preferred Contact Method</Label>
                        <RadioGroup 
                          value={formData.preferredContact} 
                          onValueChange={(value) => handleInputChange('preferredContact', value)}
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="email" id="contact-email" />
                            <Label htmlFor="contact-email">Email</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="phone" id="contact-phone" />
                            <Label htmlFor="contact-phone">Phone Call</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="whatsapp" id="contact-whatsapp" />
                            <Label htmlFor="contact-whatsapp">WhatsApp</Label>
                          </div>
                        </RadioGroup>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="newsletter"
                          checked={formData.newsletter}
                          onCheckedChange={(checked) => handleInputChange('newsletter', !!checked)}
                        />
                        <Label htmlFor="newsletter">
                          Subscribe to our newsletter for creative tips and updates
                        </Label>
                      </div>
                    </div>

                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        'Sending...'
                      ) : (
                        <>
                          Send Project Details
                          <Send className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              {/* Contact Methods */}
              <Card>
                <CardHeader>
                  <CardTitle>Get In Touch</CardTitle>
                  <CardDescription>
                    Choose the best way to reach us
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {contactMethods.map((method, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-accent/50 transition-colors">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <method.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold">{method.title}</h4>
                        <p className="text-sm text-primary">{method.value}</p>
                        <p className="text-xs text-muted-foreground">{method.description}</p>
                      </div>
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={() => {
                          method.onClick();
                          window.open(method.action);
                        }}
                      >
                        Contact
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Office Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Office Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {officeInfo.map((info, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                        <info.icon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">{info.title}</h4>
                        <p className="text-sm text-muted-foreground">{info.value}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => onPageChange('pricing')}
                  >
                    View Pricing Packages
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => onPageChange('portfolio')}
                  >
                    Browse Portfolio
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => window.open('https://wa.me/15551234567')}
                  >
                    WhatsApp Quick Chat
                  </Button>
                </CardContent>
              </Card>

              {/* Response Time */}
              <div className="bg-primary/5 p-4 rounded-lg">
                <h4 className="font-semibold text-primary mb-2">Response Time</h4>
                <p className="text-sm text-muted-foreground">
                  We typically respond to all inquiries within 24 hours during business days. 
                  For urgent projects, please call or WhatsApp us directly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-accent/50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold text-primary">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground">
              Quick answers to common questions about our process and services.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold mb-2">How long does a typical project take?</h4>
                <p className="text-sm text-muted-foreground">
                  Project timelines vary by service: Character designs (1-2 weeks), Audiobooks (4-8 weeks), 
                  Video trailers (2-4 weeks), Publishing (8-16 weeks).
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Do you offer revisions?</h4>
                <p className="text-sm text-muted-foreground">
                  Yes! All packages include multiple revision rounds. We work with you until 
                  you're completely satisfied with the result.
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold mb-2">What files will I receive?</h4>
                <p className="text-sm text-muted-foreground">
                  You'll receive high-resolution files in multiple formats suitable for print, 
                  web, and commercial use, plus source files when applicable.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold mb-2">What's included in the consultation?</h4>
                <p className="text-sm text-muted-foreground">
                  Every project starts with a free consultation to discuss your vision, 
                  requirements, timeline, and create a detailed project proposal.
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Do you work with international clients?</h4>
                <p className="text-sm text-muted-foreground">
                  Absolutely! We work with clients worldwide and can accommodate different 
                  time zones for calls and communications.
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Can you handle rush projects?</h4>
                <p className="text-sm text-muted-foreground">
                  Yes, we offer expedited delivery for urgent projects. Rush fees apply 
                  and depend on the timeline and complexity of your project.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
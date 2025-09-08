import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { User, Mail, Phone, Building, Globe, CheckCircle, ArrowRight, Shield, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { analytics } from '../utils/analytics';

interface RegistrationData {
  // Personal Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  
  // Professional Information
  company: string;
  jobTitle: string;
  industry: string;
  website: string;
  
  // Project Information
  projectType: string;
  budget: string;
  timeline: string;
  projectDescription: string;
  
  // Additional Information
  howDidYouHear: string;
  specificInterests: string[];
  preferredContact: string;
  
  // Agreement
  agreedToTerms: boolean;
  agreedToMarketing: boolean;
}

interface RegistrationFormProps {
  onRegistrationComplete: (data: RegistrationData) => void;
  onSkipRegistration: () => void;
}

export function RegistrationForm({ onRegistrationComplete, onSkipRegistration }: RegistrationFormProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const [formData, setFormData] = useState<RegistrationData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    jobTitle: '',
    industry: '',
    website: '',
    projectType: '',
    budget: '',
    timeline: '',
    projectDescription: '',
    howDidYouHear: '',
    specificInterests: [],
    preferredContact: 'email',
    agreedToTerms: false,
    agreedToMarketing: false
  });

  const totalSteps = 4;

  const industries = [
    'Publishing & Literature',
    'Entertainment & Media',
    'Education',
    'Gaming',
    'Marketing & Advertising',
    'Non-profit',
    'Technology',
    'Healthcare',
    'Finance',
    'Retail & E-commerce',
    'Other'
  ];

  const projectTypes = [
    'Character Design',
    'Audiobook Production', 
    'Video Trailer Creation',
    'Full Publishing Package',
    'Multiple Services',
    'Custom Project',
    'Consultation Only'
  ];

  const budgetRanges = [
    'Under $1,000',
    '$1,000 - $3,000',
    '$3,000 - $5,000',
    '$5,000 - $10,000',
    '$10,000 - $25,000',
    'Over $25,000',
    'Let\'s Discuss'
  ];

  const interestOptions = [
    'Character illustration',
    'Book cover design',
    'Audiobook narration',
    'Video trailers',
    'Publishing services',
    'Marketing support',
    'Ongoing creative partnership'
  ];

  const handleInputChange = (field: string, value: string | boolean | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      specificInterests: prev.specificInterests.includes(interest)
        ? prev.specificInterests.filter(i => i !== interest)
        : [...prev.specificInterests, interest]
    }));
  };

  const validateStep = (stepNumber: number): boolean => {
    switch (stepNumber) {
      case 1:
        return !!(formData.firstName && formData.lastName && formData.email);
      case 2:
        return !!(formData.company && formData.jobTitle && formData.industry);
      case 3:
        return !!(formData.projectType && formData.projectDescription);
      case 4:
        return formData.agreedToTerms;
      default:
        return false;
    }
  };

  const nextStep = () => {
    if (validateStep(step)) {
      // Track step completion
      analytics.completeRegistrationStep(step);
      setStep(prev => Math.min(prev + 1, totalSteps));
    } else {
      toast.error('Please fill in all required fields before continuing.');
    }
  };

  const prevStep = () => {
    setStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(4)) {
      toast.error('Please agree to the terms and conditions.');
      return;
    }

    setIsSubmitting(true);
    
    // Track registration completion
    analytics.completeRegistration(formData.industry);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Store registration data
    localStorage.setItem('movingPicturesRegistration', JSON.stringify({
      ...formData,
      registrationDate: new Date().toISOString()
    }));
    
    setIsSubmitting(false);
    toast.success('Welcome to Moving Pictures! Redirecting to your dashboard...');
    
    // Complete registration
    setTimeout(() => {
      onRegistrationComplete(formData);
    }, 1500);
  };

  // Track registration start when component mounts
  useEffect(() => {
    analytics.startRegistration();
  }, []);

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Personal Information</h3>
              <p className="text-muted-foreground">
                Let's start with some basic information about you.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  placeholder="Your first name"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  placeholder="Your last name"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="your@email.com"
                required
              />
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
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Professional Background</h3>
              <p className="text-muted-foreground">
                Tell us about your professional background and organization.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="company">Company/Organization *</Label>
              <Input
                id="company"
                value={formData.company}
                onChange={(e) => handleInputChange('company', e.target.value)}
                placeholder="Your company or organization name"
                required
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="jobTitle">Job Title *</Label>
                <Input
                  id="jobTitle"
                  value={formData.jobTitle}
                  onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                  placeholder="Your role or position"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="industry">Industry *</Label>
                <Select value={formData.industry} onValueChange={(value) => handleInputChange('industry', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {industries.map((industry) => (
                      <SelectItem key={industry} value={industry}>
                        {industry}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="website">Website (Optional)</Label>
              <Input
                id="website"
                value={formData.website}
                onChange={(e) => handleInputChange('website', e.target.value)}
                placeholder="https://yourwebsite.com"
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Project Information</h3>
              <p className="text-muted-foreground">
                Help us understand your creative needs and project scope.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="projectType">Primary Interest *</Label>
                <Select value={formData.projectType} onValueChange={(value) => handleInputChange('projectType', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="What service interests you most?" />
                  </SelectTrigger>
                  <SelectContent>
                    {projectTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="budget">Budget Range</Label>
                <Select value={formData.budget} onValueChange={(value) => handleInputChange('budget', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select budget range" />
                  </SelectTrigger>
                  <SelectContent>
                    {budgetRanges.map((range) => (
                      <SelectItem key={range} value={range}>
                        {range}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="timeline">Preferred Timeline</Label>
              <Select value={formData.timeline} onValueChange={(value) => handleInputChange('timeline', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="When would you like to start?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="immediately">Immediately</SelectItem>
                  <SelectItem value="1-month">Within 1 month</SelectItem>
                  <SelectItem value="1-3-months">1-3 months</SelectItem>
                  <SelectItem value="3-6-months">3-6 months</SelectItem>
                  <SelectItem value="planning-phase">Just planning for now</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="projectDescription">Project Description *</Label>
              <Textarea
                id="projectDescription"
                value={formData.projectDescription}
                onChange={(e) => handleInputChange('projectDescription', e.target.value)}
                placeholder="Describe your project, goals, and vision. What story do you want to tell?"
                rows={4}
                required
              />
            </div>

            <div className="space-y-3">
              <Label>Specific Interests (Select all that apply)</Label>
              <div className="grid sm:grid-cols-2 gap-2">
                {interestOptions.map((interest) => (
                  <div key={interest} className="flex items-center space-x-2">
                    <Checkbox
                      id={interest}
                      checked={formData.specificInterests.includes(interest)}
                      onCheckedChange={() => handleInterestToggle(interest)}
                    />
                    <Label htmlFor={interest} className="text-sm">
                      {interest}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Preferences & Agreement</h3>
              <p className="text-muted-foreground">
                Final details to complete your registration.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="howDidYouHear">How did you hear about us?</Label>
              <Select value={formData.howDidYouHear} onValueChange={(value) => handleInputChange('howDidYouHear', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Please select..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="search-engine">Search Engine (Google, Bing, etc.)</SelectItem>
                  <SelectItem value="social-media">Social Media</SelectItem>
                  <SelectItem value="referral">Referral from friend/colleague</SelectItem>
                  <SelectItem value="online-ad">Online Advertisement</SelectItem>
                  <SelectItem value="industry-publication">Industry Publication</SelectItem>
                  <SelectItem value="conference-event">Conference/Event</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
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
                  <Label htmlFor="contact-phone">Phone</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="whatsapp" id="contact-whatsapp" />
                  <Label htmlFor="contact-whatsapp">WhatsApp</Label>
                </div>
              </RadioGroup>
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="flex items-start space-x-2">
                <Checkbox
                  id="terms"
                  checked={formData.agreedToTerms}
                  onCheckedChange={(checked) => handleInputChange('agreedToTerms', !!checked)}
                  required
                />
                <Label htmlFor="terms" className="text-sm leading-5">
                  I agree to the{' '}
                  <button className="text-primary underline hover:no-underline">
                    Terms of Service
                  </button>{' '}
                  and{' '}
                  <button className="text-primary underline hover:no-underline">
                    Privacy Policy
                  </button>
                  <span className="text-red-500"> *</span>
                </Label>
              </div>

              <div className="flex items-start space-x-2">
                <Checkbox
                  id="marketing"
                  checked={formData.agreedToMarketing}
                  onCheckedChange={(checked) => handleInputChange('agreedToMarketing', !!checked)}
                />
                <Label htmlFor="marketing" className="text-sm leading-5">
                  I'd like to receive updates about new services, creative tips, and special offers from Moving Pictures
                </Label>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/20 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full mb-4">
            <Building className="w-4 h-4" />
            Moving Pictures
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-2">
            Welcome to Moving Pictures
          </h1>
          <p className="text-lg text-muted-foreground max-w-lg mx-auto">
            Join our creative community and let's bring your stories to life together.
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-primary">Step {step} of {totalSteps}</span>
            <span className="text-sm text-muted-foreground">{Math.round((step / totalSteps) * 100)}% Complete</span>
          </div>
          <div className="w-full bg-secondary rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300" 
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Form Card */}
        <Card>
          <CardContent className="p-6 sm:p-8">
            {renderStepContent()}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-8 mt-8 border-t">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={step === 1}
                className={step === 1 ? 'invisible' : ''}
              >
                Previous
              </Button>

              {step < totalSteps ? (
                <Button onClick={nextStep}>
                  Continue
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              ) : (
                <Button 
                  onClick={handleSubmit} 
                  disabled={isSubmitting || !validateStep(4)}
                >
                  {isSubmitting ? (
                    'Creating Account...'
                  ) : (
                    <>
                      Complete Registration
                      <CheckCircle className="ml-2 w-4 h-4" />
                    </>
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Skip Registration Option */}
        <div className="mt-6 text-center">
          <div className="flex flex-col items-center gap-3">
            <Button 
              variant="ghost" 
              onClick={() => {
                analytics.skipRegistration();
                onSkipRegistration();
              }}
              className="text-muted-foreground hover:text-foreground"
            >
              Browse Without Registering
            </Button>
            <p className="text-xs text-muted-foreground">
              You can explore our services and portfolio without creating an account
            </p>
          </div>
        </div>

        {/* Security Notice */}
        <div className="mt-6 text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Shield className="w-4 h-4" />
            Your information is secure and will never be shared with third parties
          </div>
        </div>
      </div>
    </div>
  );
}
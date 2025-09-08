import { useState } from 'react';
import { Button } from './ui/button';
import { Menu, X, User, LogOut } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Avatar, AvatarFallback } from './ui/avatar';
import { analytics } from '../utils/analytics';
import { motion } from 'motion/react';
import { Button3D } from './3d/Button3D';

interface RegistrationData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  jobTitle: string;
  industry: string;
  website: string;
  projectType: string;
  budget: string;
  timeline: string;
  projectDescription: string;
  howDidYouHear: string;
  specificInterests: string[];
  preferredContact: string;
  agreedToTerms: boolean;
  agreedToMarketing: boolean;
}

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  userRegistration?: RegistrationData | null;
}

export function Navigation({ currentPage, onPageChange, userRegistration }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const pages = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleLogout = () => {
    localStorage.removeItem('movingPicturesRegistration');
    localStorage.removeItem('movingPicturesSkippedRegistration');
    window.location.reload(); // Reload to reset app state
  };

  const handleRegisterNow = () => {
    analytics.guestReturnToRegistration();
    localStorage.removeItem('movingPicturesSkippedRegistration');
    window.location.reload(); // Reload to show registration form
  };

  const getUserInitials = () => {
    if (!userRegistration) return 'U';
    return `${userRegistration.firstName[0]}${userRegistration.lastName[0]}`.toUpperCase();
  };

  const isGuestUser = !userRegistration && localStorage.getItem('movingPicturesSkippedRegistration');

  return (
    <motion.nav 
      className="bg-white shadow-sm border-b sticky top-0 z-50"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <motion.button 
              onClick={() => onPageChange('home')}
              className="text-xl font-semibold text-primary hover:text-primary/80 transition-colors"
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                textShadow: "0 0 10px rgba(3, 2, 19, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              Moving Pictures
            </motion.button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {pages.map((page, index) => (
                <motion.button
                  key={page.id}
                  onClick={() => onPageChange(page.id)}
                  className={`px-3 py-2 rounded-md transition-colors ${
                    currentPage === page.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-accent hover:text-accent-foreground'
                  }`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                  whileHover={{ 
                    scale: 1.05,
                    y: -2,
                    rotateX: 5,
                    boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
                  }}
                  whileTap={{ scale: 0.95, y: 0 }}
                >
                  {page.label}
                </motion.button>
              ))}
            </div>
          </div>

          {/* User Menu & Mobile menu button */}
          <div className="flex items-center gap-2">
            {/* Guest User CTA - Desktop */}
            {isGuestUser && (
              <motion.div 
                className="hidden md:block"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                <Button3D 
                  variant="outline" 
                  size="sm" 
                  onClick={handleRegisterNow}
                  className="text-sm"
                  glowColor="rgba(59, 130, 246, 0.4)"
                >
                  Register for Better Experience
                </Button3D>
              </motion.div>
            )}

            {/* User Menu - Desktop */}
            {userRegistration && (
              <motion.div 
                className="hidden md:block"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <motion.div
                      whileHover={{ scale: 1.1, rotateY: 10 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Button variant="ghost" size="sm" className="relative h-8 w-8 rounded-full">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>{getUserInitials()}</AvatarFallback>
                        </Avatar>
                      </Button>
                    </motion.div>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end">
                    <div className="flex items-center justify-start gap-2 p-2">
                      <div className="flex flex-col space-y-1 leading-none">
                        <p className="font-medium">{userRegistration.firstName} {userRegistration.lastName}</p>
                        <p className="text-xs text-muted-foreground">{userRegistration.email}</p>
                        <p className="text-xs text-muted-foreground">{userRegistration.company}</p>
                      </div>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </motion.div>
            )}

            {/* Mobile menu button */}
            <motion.div 
              className="md:hidden"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <motion.div
                whileHover={{ scale: 1.1, rotateZ: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                  <motion.div
                    animate={{ rotateZ: isMobileMenuOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                  </motion.div>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <motion.div 
            className="md:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t">
              {/* Guest User CTA - Mobile */}
              {isGuestUser && (
                <div className="px-3 py-2 border-b mb-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => {
                      handleRegisterNow();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full"
                  >
                    Register for Better Experience
                  </Button>
                </div>
              )}

              {/* User Info - Mobile */}
              {userRegistration && (
                <div className="px-3 py-2 border-b mb-2">
                  <p className="font-medium text-sm">{userRegistration.firstName} {userRegistration.lastName}</p>
                  <p className="text-xs text-muted-foreground">{userRegistration.email}</p>
                  <p className="text-xs text-muted-foreground">{userRegistration.company}</p>
                </div>
              )}
              
              {pages.map((page) => (
                <button
                  key={page.id}
                  onClick={() => {
                    onPageChange(page.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`block px-3 py-2 rounded-md w-full text-left transition-colors ${
                    currentPage === page.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-accent hover:text-accent-foreground'
                  }`}
                >
                  {page.label}
                </button>
              ))}
              
              {/* Logout - Mobile */}
              {userRegistration && (
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="block px-3 py-2 rounded-md w-full text-left transition-colors text-foreground hover:bg-accent hover:text-accent-foreground border-t mt-2 pt-2"
                >
                  <LogOut className="mr-2 h-4 w-4 inline" />
                  Log out
                </button>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
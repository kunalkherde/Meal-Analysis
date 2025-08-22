import React from 'react';
import { Separator } from '../modules/ui/separator';
import { Button } from '../modules/ui/button';
import {
  Utensils,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () =>   {
  return (
    <footer className="bg-background border-t border-border mt-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Utensils className="h-8 w-8 text-primary" />
              <span className="text-xl font-semibold text-foreground">
                MealAnalyzer
              </span>
            </div>
            <p className="text-muted-foreground text-sm">
              Advanced AI-powered meal analysis for better nutrition tracking
              and healthier eating habits.
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost" size="icon">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Youtube className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-4">
            <h4>Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-foreground transition-colors">
                  Meal Analysis
                </Link>
              </li>
              <li>
                <Link to = "#" className="hover:text-foreground transition-colors">
                  Nutrition Tracking
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-foreground transition-colors">
                  Recipe Database
                </Link>
              </li>
              <li>
                <Link to ="#" className="hover:text-foreground transition-colors">
                  Mobile App
                </Link>
              </li>
              <li>
                <Link to ="#" className="hover:text-foreground transition-colors">
                  Premium Features
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div className="space-y-4">
            <h4>Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to ="#" className="hover:text-foreground transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link to ="#" className="hover:text-foreground transition-colors">
                  Nutrition Guide
                </Link>
              </li>
              <li>
                <Link to ="#" className="hover:text-foreground transition-colors">
                  API Documentation
                </Link>
              </li>
              <li>
                <Link to ="#" className="hover:text-foreground transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to ="#" className="hover:text-foreground transition-colors">
                  Research
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4>Contact</h4>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>support@mealanalyzer.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>
                  123 Nutrition Street
                  <br />
                  Health City, HC 12345
                  <br />
                  United States
                </span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-muted-foreground">
            <span>&copy; 2025 MealAnalyzer. All rights reserved.</span>
            <div className="flex space-x-6">
              <Link to ="#" className="hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link to ="#" className="hover:text-foreground transition-colors">
                Terms of Service
              </Link>
              <Link to ="#" className="hover:text-foreground transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
          <div className="text-sm text-muted-foreground">
            Made with ❤️ for better nutrition
          </div>
        </div>
      </div>
    </footer>
  );
}

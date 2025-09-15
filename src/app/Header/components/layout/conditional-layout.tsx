'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube, 
  Linkedin,
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { Navbar } from '../navbar';


export const ConditionalLayout = ({ children }: { children: React.ReactNode }) => {
  return ( 
  <>
    <Navbar/>
      {children}
    <Footer/>

  </>
)
};


export const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logique pour l'inscription à la newsletter
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  const companyLinks = [
    { href: '/about', label: 'À propos de nous' },
    { href: '/team', label: 'Notre équipe' },
    { href: '/careers', label: 'Carrières' },
  ];

  const serviceLinks = [
    { href: '/products', label: 'Nos produits' },
    { href: '/services', label: 'Services' },
    { href: '/portfolio', label: 'Portfolio' },
    { href: '/support', label: 'Support client' },
    { href: '/faq', label: 'FAQ' },
  ];

  const customerLinks = [
    { href: '/shipping', label: 'Livraison' },
    { href: '/returns', label: 'Retours' },
    { href: '/track-order', label: 'Suivre ma commande' },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook', color: 'hover:text-blue-400' },
    { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:text-pink-400' },
    { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:text-blue-300' },
    { icon: Youtube, href: '#', label: 'YouTube', color: 'hover:text-red-400' },
    { icon: Linkedin, href: '#', label: 'LinkedIn', color: 'hover:text-blue-600' },
  ];

  const legalLinks = [
    { href: '/privacy', label: 'Politique de confidentialité' },
    { href: '/terms', label: "Conditions d'utilisation" },
    { href: '/cookies', label: 'Politique des cookies' },
    { href: '/legal', label: 'Mentions légales' },
  ];

  return (
    <footer className="relative bg-black mt-16">
      {/* Image de fond avec overlay */}
      <div 
        className="absolute inset-0 opacity-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1683629357963-adf2b1fa9ad9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzZ8fGN1aXNpbmUlMjBmYWl0ZSUyMGF2ZWMlMjBtYXJicmV8ZW58MHx8MHx8fDA%3D')`
        }}
      />
      
      {/* Contenu principal */}
      <div className="relative z-10">
        {/* Section principale avec 4 colonnes */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            
            {/* Colonne 1 - Entreprise */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-[#C99F72] to-[#F2CF05] rounded-lg flex items-center justify-center">
                    <span className="text-black font-bold text-lg">H</span>
                  </div>
                  <span className="text-xl font-bold text-white">HGT</span>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Votre destination privilégiée pour des produits de qualité exceptionnelle. 
                  Nous nous engageons à offrir une expérience shopping unique.
                </p>
              </div>
              
              <div className="space-y-3">
                <h3 className="text-white font-semibold text-lg border-b border-[#C99F72] pb-2 inline-block">
                  Entreprise
                </h3>
                <ul className="space-y-2">
                  {companyLinks.map((link) => (
                    <li key={link.href}>
                      <Link 
                        href={link.href}
                        className="text-gray-300 hover:text-[#F2CF05] transition-colors duration-200 text-sm flex items-center group"
                      >
                        <ChevronRight className="h-3 w-3 mr-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Colonne 2 - Services */}
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-white font-semibold text-lg border-b border-[#C99F72] pb-2 inline-block">
                  Services
                </h3>
                <ul className="space-y-2">
                  {serviceLinks.map((link) => (
                    <li key={link.href}>
                      <Link 
                        href={link.href}
                        className="text-gray-300 hover:text-[#F2CF05] transition-colors duration-200 text-sm flex items-center group"
                      >
                        <ChevronRight className="h-3 w-3 mr-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="text-white font-semibold text-lg border-b border-[#C99F72] pb-2 inline-block">
                  Contact
                </h3>
                <div className="space-y-2 text-sm text-gray-300">
                  <div className="flex items-start space-x-2">
                    <MapPin className="h-4 w-4 text-[#C99F72] mt-0.5 flex-shrink-0" />
                    <span>123 Rue du Commerce<br />75001 Paris, France</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-[#C99F72]" />
                    <span>+33 1 23 45 67 89</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-[#C99F72]" />
                    <span>contact@e-shop.fr</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-[#C99F72]" />
                    <span>Lun-Ven: 9h-18h</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Colonne 3 - Support Client */}
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-white font-semibold text-lg border-b border-[#C99F72] pb-2 inline-block">
                  Support Client
                </h3>
                <ul className="space-y-2">
                  {customerLinks.map((link) => (
                    <li key={link.href}>
                      <Link 
                        href={link.href}
                        className="text-gray-300 hover:text-[#F2CF05] transition-colors duration-200 text-sm flex items-center group"
                      >
                        <ChevronRight className="h-3 w-3 mr-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-br from-[#C99F72]/10 to-[#F2CF05]/10 p-4 rounded-lg border border-[#C99F72]/20">
                <h4 className="text-white font-medium mb-2">Besoin d'aide ?</h4>
                <p className="text-gray-300 text-xs mb-3">
                  Notre équipe est là pour vous accompagner dans vos achats.
                </p>
                <Button 
                  size="sm" 
                  className="w-full bg-[#C99F72] hover:bg-[#C99F72]/90 text-white"
                >
                  Nous contacter
                </Button>
              </div>
            </div>

            {/* Colonne 4 - Newsletter et Réseaux sociaux */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-white font-semibold text-lg border-b border-[#C99F72] pb-2 inline-block">
                  Newsletter
                </h3>
                <p className="text-gray-300 text-sm">
                  Recevez nos dernières actualités, offres exclusives et nouveautés directement dans votre boîte mail.
                </p>
                
                <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                  <Input
                    type="email"
                    placeholder="Votre adresse email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-white/10 border-gray-600 text-white placeholder:text-gray-400 focus:border-[#C99F72] focus:ring-[#C99F72]"
                  />
                  <Button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#C99F72] to-[#F2CF05] hover:from-[#C99F72]/90 hover:to-[#F2CF05]/90 text-black font-medium"
                  >
                    S'abonner
                  </Button>
                </form>
              </div>

              <div className="space-y-4">
                <h4 className="text-white font-medium">Suivez-nous</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <Link
                        key={social.label}
                        href={social.href}
                        className={`text-gray-400 ${social.color} transition-colors duration-200 transform hover:scale-110`}
                        aria-label={social.label}
                      >
                        <Icon className="h-5 w-5" />
                      </Link>
                    );
                  })}
                </div>
                
                <div className="bg-gradient-to-r from-[#C99F72]/20 to-[#F2CF05]/20 p-3 rounded-lg">
                  <p className="text-xs text-gray-300">
                    🎉 <span className="text-[#F2CF05] font-medium">Offre spéciale</span> : 
                    -15% sur votre première commande avec le code WELCOME15
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Bande du bas - Mentions légales */}
        <div className="border-t border-gray-800">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-gray-400 text-sm">
                © 2025 HGT Holding. Tous droits réservés. 
              </div>
              
              <div className="flex flex-wrap justify-center md:justify-end items-center space-x-4 md:space-x-6 text-sm">
                {legalLinks.map((link, index) => (
                  <React.Fragment key={link.href}>
                    <Link 
                      href={link.href}
                      className="text-gray-400 hover:text-[#F2CF05] transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                    {index < legalLinks.length - 1 && (
                      <span className="text-gray-600 hidden md:inline">|</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};


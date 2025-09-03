'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Menu, X, User, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { usePathname } from 'next/navigation';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(3); // Exemple avec 3 articles dans le panier
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Accueil' },
    { href: '/about', label: 'À propos' },
    { href: '/services', label: 'Services' },
    { href: '/products', label: 'Produits' },
    { href: '/portfolio', label: 'Portfolio' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 shadow-lg ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-white'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image src="/images/logo.jpg" alt="HGT Holding" width={60} height={60} />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={ `${pathname === link.href? "text-[#C99F72]" : "text-black" }  hover:text-[#C99F72] transition-colors duration-200 font-medium relative group`}
              >
                {link.label}
                <span className={`${pathname === link.href? "bg-gradient-to-r from-[#C99F72] to-[#F2CF05] w-full" : "w-0" } absolute -bottom-1 left-0 h-0.5 transition-all duration-300 group-hover:w-full`}></span>
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className='relative'>
            <Input placeholder="Rechercher..." className=" w-full outline-none  " />
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-0 top-0  text-[#C99F72] bg-[#C99F72]/10"
            >
              <Search className="h-5 w-5" />
            </Button>

            </div>
            
            {/* <Button
              variant="ghost"
              size="icon"
              className="text-black hover:text-[#C99F72] hover:bg-[#C99F72]/10"
            >
              <User className="h-5 w-5" />
            </Button> */}

            {/* <Button
              variant="ghost"
              size="icon"
              className="text-black hover:text-[#C99F72] hover:bg-[#C99F72]/10 relative"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#F2CF05] text-black text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Button> */}

            <Button className="bg-gradient-to-r from-[#C99F72] to-[#F2CF05] hover:from-[#C99F72]/90 hover:to-[#F2CF05]/90 text-black font-medium px-6">
              Contact
            </Button>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-black hover:text-[#C99F72] hover:bg-[#C99F72]/10"
            >
              <Search className="h-5 w-5" />
            </Button>
            
            {/* <Button
              variant="ghost"
              size="icon"
              className="text-black hover:text-[#C99F72] hover:bg-[#C99F72]/10 relative"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#F2CF05] text-black text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Button> */}

            {/* Mobile Menu */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-black hover:text-[#C99F72] hover:bg-[#C99F72]/10"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-white px-10">
                <SheetHeader>
                  <SheetTitle className="text-left text-black">Menu</SheetTitle>
                  <SheetDescription className="sr-only">
                    Navigation menu
                  </SheetDescription>
                </SheetHeader>
                
                <div className="flex flex-col space-y-4 mt-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-lg text-black hover:text-[#C99F72] transition-colors duration-200 py-2 border-b border-gray-100"
                    >
                      {link.label}
                    </Link>
                  ))}
                  
                  <div className="pt-4 space-y-4">
                    {/* <Button
                      variant="outline"
                      className="w-full justify-start border-[#C99F72] text-[#C99F72] hover:bg-[#C99F72]/10"
                    >
                      <User className="h-4 w-4 mr-2" />
                      Mon Compte
                    </Button> */}
                    
                    <Button className="w-full bg-gradient-to-r from-[#C99F72] to-[#F2CF05] hover:from-[#C99F72]/90 hover:to-[#F2CF05]/90 text-black font-medium">
                      Contact
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};


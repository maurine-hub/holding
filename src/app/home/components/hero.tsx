



'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

export const Hero = () => {
  return (
    <div className="relative w-full min-h-screen overflow-hidden ">
      <div className="relative flex flex-col lg:flex-row gap-0 w-full min-h-screen items-center pt-20 ">
        {/* Section Contenu - Gauche */}
        <div className="flex flex-col justify-center p-6 lg:p-y12 xl:py-16 w-full lg:w-[45%] relative z-10">
          <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-6 leading-tight">
            <span className="text-black">Vente de produits</span>{' '}
            <span className="bg-gradient-to-r from-[#C99F72] to-[#F2CF05] bg-clip-text text-transparent">
              minéraux
            </span>{' '}
            <span className="text-black">et services de</span>{' '}
            <span className="bg-gradient-to-r from-[#C99F72] to-[#F2CF05] bg-clip-text text-transparent">
              revêtement
            </span>
          </h1>

          <p className="text-lg lg:text-xl text-gray-600 mb-8 leading-relaxed max-w-md">
            Découvrez notre expertise dans les matériaux nobles et les finitions d'exception 
            pour sublimer vos espaces.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-[#C99F72] to-[#F2CF05] hover:from-[#C99F72]/90 hover:to-[#F2CF05]/90 text-black font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              Découvrir nos services
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              variant="outline"
              size="lg"
              className="border-2 border-[#C99F72] text-[#C99F72] hover:bg-[#C99F72] hover:text-white px-8 py-3 rounded-full transition-all duration-300"
            >
              Nous contacter
            </Button>
          </div>

        </div>

        {/* Section Image - Droite */}
        <div className="relative flex items-center w-full lg:w-[55%] min-h-[500px] lg:min-h-screen">
          
          {/* Container principal de l'image */}
          <div className="relative h-[500px] lg:h-[80vh] w-full max-w-2xl mx-auto lg:mx-0 lg:ml-8">
            
            {/* Cadre avec bordure sophistiquée */}
            <div className="absolute inset-4 bg-gradient-to-br from-[#C99F72]/10 to-[#F2CF05]/10 rounded-[60px] backdrop-blur-sm border border-white/20 shadow-2xl" />
            
            {/* Image principale */}
            <div className="absolute inset-8 rounded-[50px] overflow-hidden shadow-xl">
              <div className="relative h-full w-full">
                <img
                  src="https://images.unsplash.com/photo-1560185008-b033106af5c3?w=800&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHJldiVDMyVBQXRlbWVudCUyMGRlJTIwc29sfGVufDB8fDB8fHww"
                  alt="Revêtement de sol premium"
                  className="object-cover h-full w-full transition-transform duration-700 hover:scale-105"
                />
                
                {/* Overlay gradient subtil */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-lg border border-white/20">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium text-gray-800">Matériaux Premium</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-br from-[#C99F72] to-[#F2CF05] rounded-2xl rotate-12 shadow-lg" />
            <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-gradient-to-br from-[#F2CF05] to-[#C99F72] rounded-xl rotate-45 shadow-lg" />
          </div>
        </div>
      </div>

    </div>
  );
};
import React from 'react';
import Image from 'next/image';

export const ProfileCard = ({
  name,
  description,
  avatar,
}: { 
  name: string; 
  description: string; 
  avatar: string 
}) => {
  return (
    <section className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-2xl animate-float">
      <div className="flex flex-col items-center space-y-6">
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-lg opacity-75 animate-pulse-slow"></div>
          <div className="relative ring-1 ring-white/20 rounded-full p-1">
            <div className="relative ring-1 ring-white/10 rounded-full p-1">
              <Image
                src={avatar}
                alt={`${name} avatar`}
                width={120}
                height={120}
                className="rounded-full object-cover border-4 border-white shadow-xl"
                priority
                unoptimized
              />
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 drop-shadow-lg">
            {name}
          </h1>
          <p className="text-lg text-white/90 leading-relaxed max-w-md mx-auto">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};
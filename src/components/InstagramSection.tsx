"use client";

import React from "react";
import Image from "next/image";
import { siteConfig } from "@/content/site-config";
import { Heart, MessageCircle } from "lucide-react";

export default function InstagramSection() {
  // 6 high-quality premium interior mock posts
  const instagramPosts = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80",
      likes: "142",
      comments: "12"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80",
      likes: "210",
      comments: "24"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=600&q=80",
      likes: "305",
      comments: "41"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80",
      likes: "189",
      comments: "18"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80",
      likes: "256",
      comments: "29"
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=600&q=80",
      likes: "348",
      comments: "52"
    }
  ];

  return (
    <div className="w-full">
      {/* Grid of posts */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {instagramPosts.map((post) => (
          <a
            key={post.id}
            href={siteConfig.socials.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative h-48 sm:h-56 w-full group overflow-hidden rounded-sm border border-primary/10 shadow-sm block"
          >
            <Image
              src={post.image}
              alt="Instagram Post Showcase"
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-secondary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 text-white z-10">
              <div className="flex items-center gap-1">
                <Heart className="w-4 h-4 fill-primary text-primary" />
                <span className="text-xs font-bold font-sans">{post.likes}</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageCircle className="w-4 h-4 fill-white text-white" />
                <span className="text-xs font-bold font-sans">{post.comments}</span>
              </div>
            </div>
            
            <div className="absolute top-2 right-2 bg-secondary/60 backdrop-blur-sm p-1.5 rounded-full text-white z-5 pointer-events-none group-hover:opacity-0 transition-opacity">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3.5 h-3.5"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </div>
          </a>
        ))}
      </div>

      {/* Profile link trigger banner */}
      <div className="flex flex-col items-center justify-center text-center pt-2">
        <p className="text-xs text-text-light font-sans mb-3">
          Explore behind-the-scenes snaps, daily client site updates, and luxury modular designs on our handle.
        </p>
        <a
          href={siteConfig.socials.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-transparent hover:bg-primary border-2 border-primary text-secondary hover:text-secondary font-bold px-6 py-3 text-xs uppercase tracking-widest rounded-sm transition-all duration-300 cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
          >
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
          </svg>
          Follow {siteConfig.socials.instagramHandle}
        </a>
      </div>
    </div>
  );
}

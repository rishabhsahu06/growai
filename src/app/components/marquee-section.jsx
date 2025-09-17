"use client";

import { Button } from "@/components/ui/button";
import React from "react";

function MarqueeSection() {
  const allIcons = [
    {
      id: 1,
      name: "ChatGPT",
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg",
    },
    {
      id: 2,
      name: "Claude",
      logo: "https://claude.ai/claude_app_icon.png",
    },
    {
      id: 3,
      name: "Gemini",
      logo: "https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg",
    },
    {
      id: 4,
      name: "Microsoft Copilot",
      logo: "/copilot.webp",
    },
    {
      id: 5,
      name: "Perplexity",
      logo: "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/perplexity-ai-icon.png",
    },
    {
      id: 6,
      name: "Midjourney",
      logo: "https://cdn.sanity.io/images/4zrzovbb/website/e77c383a4f8aa8d3f01b5e6e4c98515e9f0b2bb2-1024x1024.png",
    },
    {
      id: 7,
      name: "DALL-E",
      logo: "https://logos-world.net/wp-content/uploads/2023/02/DALL%C2%B7E-Logo.png",
    },
    {
      id: 8,
      name: "Stable Diffusion",
      logo: "https://cdn.worldvectorlogo.com/logos/stable-diffusion.svg",
    },
    {
      id: 9,
      name: "Hugging Face",
      logo: "https://huggingface.co/front/assets/huggingface_logo-noborder.svg",
    },
    {
      id: 10,
      name: "Runway",
      logo: "https://assets-global.website-files.com/6009ec8cda7f305645c9d91b/6408f6e7b5811271dc883aa8_android-chrome-512x512.png",
    },
    {
      id: 11,
      name: "Replicate",
      logo: "https://replicate.com/favicon.ico",
    },
    {
      id: 12,
      name: "Anthropic",
      logo: "https://www.anthropic.com/images/icons/anthropic-logomark-color.svg",
    },
    {
      id: 13,
      name: "OpenAI",
      logo: "https://cdn.worldvectorlogo.com/logos/openai-2.svg",
    },
    {
      id: 14,
      name: "Cohere",
      logo: "https://cohere.com/favicon.svg",
    },
    {
      id: 15,
      name: "Character.ai",
      logo: "https://characterai.io/favicon.ico",
    },
  ];

  const LogoCard = ({ icon, duplicate = false }) => (
    <div
      key={duplicate ? `dup-${icon.id}` : icon.id}
      className="flex items-center justify-center mx-4 sm:mx-6 lg:mx-8 p-4 sm:p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 min-w-[100px] sm:min-w-[120px] lg:min-w-[140px] flex-shrink-0"
    >
      <div className="flex flex-col items-center space-y-2 sm:space-y-3">
        <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 flex items-center justify-center">
          <img
            src={icon.logo}
            alt={icon.name}
            className="w-full h-full object-contain"
            onError={(e) => {
              e.target.src = `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'><rect width='40' height='40' fill='%23e2e8f0'/><text x='20' y='20' text-anchor='middle' dy='0.3em' font-family='Arial' font-size='12' fill='%23475569'>${icon.name.charAt(
                0
              )}</text></svg>`;
            }}
          />
        </div>
        <span className="text-xs sm:text-sm font-medium text-gray-700 text-center whitespace-nowrap">
          {icon.name}
        </span>
      </div>
    </div>
  );

  return (
    <div className="w-full bg-gradient-to-r from-blue-50 to-purple-50 py-12 sm:py-16 overflow-hidden">
      <div className="text-center mb-8 sm:mb-12 px-4">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
          Powered by Leading AI Technologies
        </h2>
        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
          Discover the most innovative AI platforms and tools shaping the future
        </p>
      </div>

      <div className="relative">
        {/* First row - left to right */}
        <div className="relative overflow-hidden mb-6 sm:mb-8">
          <div
            className="flex animate-marquee-left"
            style={{
              width: "calc(200% + 2rem)",
              animation: "marquee-left 30s linear infinite",
            }}
          >
            <div className="flex min-w-full">
              {allIcons.map((icon) => (
                <LogoCard key={icon.id} icon={icon} />
              ))}
            </div>
            <div className="flex min-w-full">
              {allIcons.map((icon) => (
                <LogoCard key={`dup-${icon.id}`} icon={icon} duplicate={true} />
              ))}
            </div>
          </div>

          {/* Gradient overlays */}
          <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-blue-50 to-transparent pointer-events-none z-10"></div>
          <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-purple-50 to-transparent pointer-events-none z-10"></div>
        </div>

        {/* Second row - right to left */}
        <div className="relative overflow-hidden">
          <div
            className="flex animate-marquee-right"
            style={{
              width: "calc(200% + 2rem)",
              animation: "marquee-right 25s linear infinite",
            }}
          >
            <div className="flex min-w-full">
              {allIcons
                .slice()
                .reverse()
                .map((icon) => (
                  <LogoCard key={icon.id} icon={icon} />
                ))}
            </div>
            <div className="flex min-w-full">
              {allIcons
                .slice()
                .reverse()
                .map((icon) => (
                  <LogoCard
                    key={`dup-${icon.id}`}
                    icon={icon}
                    duplicate={true}
                  />
                ))}
            </div>
          </div>

          {/* Gradient overlays */}
          <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-blue-50 to-transparent pointer-events-none z-10"></div>
          <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-purple-50 to-transparent pointer-events-none z-10"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes marquee-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }

        .animate-marquee-left {
          animation: marquee-left 30s linear infinite;
        }

        .animate-marquee-right {
          animation: marquee-right 25s linear infinite;
        }

        /* Pause animation on hover */
        .animate-marquee-left:hover,
        .animate-marquee-right:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}

export default MarqueeSection;

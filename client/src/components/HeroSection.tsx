import { Button } from '@/components/ui/button';
import { TypeAnimation } from 'react-type-animation';
import { useState } from 'react';

interface HeroSectionProps {
  onOpenInvitation: () => void;
}

const HeroSection = ({ onOpenInvitation }: HeroSectionProps) => {
  const [showElements, setShowElements] = useState(false);

  return (
    <section 
      className="hero-section relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        backgroundImage: "url('https://res.cloudinary.com/dpzxdmqqg/image/upload/v1755332540/IMG_9427_xavwkp.jpg')",
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        backgroundAttachment: 'scroll',
        minHeight: '100dvh'
      }}
    >
      {/* Overlay for better text readability - No black tint */}
      <div className="absolute inset-0"></div>
      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-7xl md:text-8xl lg:text-9xl xl:text-[10rem] text-white font-script font-extralight tracking-wide leading-tight" data-testid="text-main-invitation">
            <TypeAnimation
              sequence={[
                'EJ\n&\nKRIZZA',
                () => {
                  setShowElements(true);
                }
              ]}
              wrapper="span"
              speed={{ type: 'keyStrokeDelayInMs', value: 273 }}
              style={{ 
                whiteSpace: 'pre-line',
                display: 'inline-block'
              }}
              cursor={true}
              repeat={0}
              className="typewriter-text"
            />
          </h1>
        </div>

        <div className={`transition-all duration-700 ${showElements ? 'animate-fade-up opacity-100' : 'opacity-0'}`}>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 mb-10 max-w-lg mx-auto shadow-2xl">
            <div className="space-y-3">
              <div className="text-center">
                <p className="text-lg sm:text-xl text-white/90 font-light tracking-wide" style={{ fontFamily: '"Times New Roman", serif' }} data-testid="text-date">
                  September 07, 2025
                </p>
              </div>
              <div className="text-center">
                <p className="text-lg sm:text-xl text-white/90 font-light tracking-wide" style={{ fontFamily: '"Times New Roman", serif' }} data-testid="text-venue">
                  Sacred Heart of Jesus
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className={`transition-all duration-700 ${showElements ? 'animate-fade-scale opacity-100' : 'opacity-0'}`}>
          <div className="relative group">
            <Button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('HeroSection button clicked');
                onOpenInvitation();
              }}
              className="uiverse-btn bg-[#333333] hover:text-[#171610] text-white font-display font-medium px-8 py-4 text-base border-0 rounded-none relative overflow-hidden cursor-pointer z-10"
              aria-label="Open Wedding Invitation"
              data-testid="button-open-invitation"
            >
              <span className="relative z-10 font-display font-medium">
                Open Invitation
              </span>
            </Button>
          </div>
        </div>
      </div>
      {/* Improved mobile responsiveness */}
      <style>{`
        .hero-section {
          min-height: 100vh !important;
        }
        @media (min-width: 768px) {
          .hero-section {
            min-height: 100vh !important;
          }
        }
        @media (max-width: 767px) {
          .hero-section {
            background-attachment: scroll !important;
            padding-top: 2rem;
            padding-bottom: 2rem;
          }
          .hero-section h1 {
            font-size: 2.5rem !important;
            line-height: 1.2 !important;
          }
          .hero-section .bg-white\\/10 {
            padding: 1.5rem !important;
            margin-bottom: 2rem !important;
          }
        }

        /* Uiverse button animation */
        .uiverse-btn::after {
          content: "";
          background: white;
          position: absolute;
          z-index: -1;
          left: -20%;
          right: -20%;
          top: 0;
          bottom: 0;
          transform: skewX(-45deg) scale(0, 1);
          transition: all 0.5s;
        }

        .uiverse-btn:hover::after {
          transform: skewX(-45deg) scale(1, 1);
          transition: all 0.5s;
        }

        /* Custom underscore cursor for TypeAnimation */
        .typewriter-text .react-type-animation-cursor {
          color: white;
          animation: blink 1.2s infinite;
        }

        .typewriter-text .react-type-animation-cursor::after {
          content: '_';
          font-weight: bold;
        }

        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;

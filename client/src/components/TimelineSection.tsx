import { Clock, Camera, Coffee, Utensils, Music, Heart } from 'lucide-react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';


// Timeline Card Component with parallax animation
const TimelineCard = ({ event, index }: { event: any; index: number }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  // Create parallax effect - different speeds for each card
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  
  const IconComponent = event.icon;

  // Unique designs for each card
  const cardDesigns = [
    { // Card 1 - Elegant arrival
      bg: "bg-gradient-to-br from-rose-500/10 via-pink-500/5 to-purple-500/10",
      border: "border-rose-300/20",
      iconBg: "bg-gradient-to-r from-rose-400/20 to-pink-400/20",
      accent: "text-rose-300",
      decorativeElements: (
        <>
          <div className="absolute top-3 right-3 w-16 h-16 bg-rose-400/5 rounded-full blur-xl"></div>
          <div className="absolute bottom-3 left-3 w-12 h-12 bg-pink-400/5 rounded-full blur-lg"></div>
          <div className="absolute top-1/2 right-6 w-2 h-2 bg-rose-300/30 rounded-full animate-pulse"></div>
        </>
      )
    },
    { // Card 2 - Sacred ceremony
      bg: "bg-gradient-to-br from-gold-500/10 via-yellow-500/5 to-amber-500/10",
      border: "border-gold-300/20", 
      iconBg: "bg-gradient-to-r from-gold-400/20 to-yellow-400/20",
      accent: "text-gold-300",
      decorativeElements: (
        <>
          <div className="absolute top-4 left-4 w-20 h-20 bg-gold-400/5 rounded-full blur-2xl"></div>
          <div className="absolute bottom-4 right-4 w-14 h-14 bg-amber-400/5 rounded-full blur-lg"></div>
          <div className="absolute top-6 right-8 w-1.5 h-1.5 bg-gold-300/40 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute bottom-8 left-8 w-1 h-1 bg-yellow-300/40 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        </>
      )
    },
    { // Card 3 - Cocktails & photos
      bg: "bg-gradient-to-br from-blue-500/10 via-cyan-500/5 to-teal-500/10",
      border: "border-blue-300/20",
      iconBg: "bg-gradient-to-r from-blue-400/20 to-cyan-400/20", 
      accent: "text-blue-300",
      decorativeElements: (
        <>
          <div className="absolute top-2 right-6 w-18 h-18 bg-blue-400/5 rounded-full blur-xl"></div>
          <div className="absolute bottom-6 left-2 w-10 h-10 bg-cyan-400/5 rounded-full blur-lg"></div>
          <div className="absolute top-1/3 left-6 w-2 h-2 bg-blue-300/30 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
          <div className="absolute bottom-1/3 right-4 w-1.5 h-1.5 bg-teal-300/40 rounded-full animate-pulse" style={{ animationDelay: '1.2s' }}></div>
        </>
      )
    },
    { // Card 4 - Dinner & toasts
      bg: "bg-gradient-to-br from-purple-500/10 via-violet-500/5 to-indigo-500/10",
      border: "border-purple-300/20",
      iconBg: "bg-gradient-to-r from-purple-400/20 to-violet-400/20",
      accent: "text-purple-300", 
      decorativeElements: (
        <>
          <div className="absolute top-5 left-5 w-22 h-22 bg-purple-400/5 rounded-full blur-2xl"></div>
          <div className="absolute bottom-2 right-2 w-16 h-16 bg-violet-400/5 rounded-full blur-xl"></div>
          <div className="absolute top-8 right-10 w-1.5 h-1.5 bg-purple-300/40 rounded-full animate-pulse" style={{ animationDelay: '0.7s' }}></div>
          <div className="absolute bottom-10 left-10 w-1 h-1 bg-indigo-300/40 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
        </>
      )
    },
    { // Card 5 - Dancing
      bg: "bg-gradient-to-br from-emerald-500/10 via-green-500/5 to-lime-500/10",
      border: "border-emerald-300/20",
      iconBg: "bg-gradient-to-r from-emerald-400/20 to-green-400/20",
      accent: "text-emerald-300",
      decorativeElements: (
        <>
          <div className="absolute top-1 right-1 w-20 h-20 bg-emerald-400/5 rounded-full blur-2xl"></div>
          <div className="absolute bottom-1 left-1 w-18 h-18 bg-green-400/5 rounded-full blur-xl"></div>
          <div className="absolute top-4 left-8 w-2 h-2 bg-emerald-300/30 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          <div className="absolute bottom-4 right-8 w-1.5 h-1.5 bg-lime-300/40 rounded-full animate-pulse" style={{ animationDelay: '0.9s' }}></div>
          <div className="absolute top-1/2 left-4 w-1 h-1 bg-green-300/40 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </>
      )
    }
  ];

  const design = cardDesigns[index] || cardDesigns[0];

  return (
    <motion.div 
      ref={ref}
      style={{ y, opacity }}
      className="mb-16"
      data-testid={`card-timeline-${index}`}
    >
      {/* Enhanced Timeline Card with unique design */}
      <div className={`relative ${design.bg} ${design.border} border-2 rounded-2xl p-8 shadow-2xl backdrop-blur-sm overflow-hidden hover:scale-105 transition-all duration-300`}>
          
          {/* Decorative Background Elements */}
          {design.decorativeElements}
          
          {/* Main Content */}
          <div className="relative z-10">
            {/* Time Badge with enhanced styling */}
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-14 h-14 ${design.iconBg} backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center shadow-lg`}>
                <IconComponent className="w-6 h-6 text-[#ffffff] drop-shadow-sm" />
              </div>
              <div className="text-3xl font-script text-[#ffffff] font-bold tracking-wide drop-shadow-sm">
                {event.time}
              </div>
            </div>

            {/* Event Title with enhanced styling */}
            <h3 className="text-2xl font-display font-bold text-primary mb-4 leading-tight drop-shadow-sm">
              {event.event}
            </h3>
            
            {/* Description */}
            <p className="text-muted-foreground text-base leading-relaxed mb-4">
              {event.description}
            </p>

            {/* Decorative bottom accent */}
            <div className="flex items-center justify-center space-x-3 mt-6">
              <div className={`w-12 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent`}></div>
              <div className={`w-2 h-2 ${design.accent} rounded-full animate-pulse`} style={{ animationDelay: `${index * 0.2}s` }}></div>
              <div className={`w-12 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent`}></div>
            </div>
          </div>

          {/* Hover glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
        </div>
    </motion.div>
  );
};

const TimelineSection = () => {
  const timelineEvents = [
    {
      time: '1:00 PM',
      event: 'Guest Arrival & Processional',
      icon: Clock,
      description: 'Welcome to our special day as we gather our beloved family and friends for this beautiful celebration of love.'
    },
    {
      time: '1:30 PM',
      event: 'Sacred Wedding Ceremony',
      icon: Heart,
      description: 'Witness as we exchange vows and promise our hearts to each other in the presence of those we hold dear.'
    },
    {
      time: '3:00 PM',
      event: 'Cocktails & Photography',
      icon: Camera,
      description: 'Join us for cocktails while we capture these precious moments that will become our treasured memories.'
    },
    {
      time: '5:00 PM',
      event: 'Dinner & Heartfelt Toasts',
      icon: Utensils,
      description: 'Savor a delicious meal together as our loved ones share stories and raise their glasses to new beginnings.'
    },
    {
      time: '8:00 PM',
      event: 'Dancing Under the Stars',
      icon: Music,
      description: 'Let the music move your soul as we dance the night away, celebrating love and creating magical moments.'
    }
  ];

  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <motion.section 
      id="timeline" 
      ref={containerRef}
      className="relative py-20 px-4 bg-background overflow-hidden"
      initial={false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-[#333333] rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 border border-[#333333] rounded-full"></div>
      </div>

      {/* Header Section */}
      <div className="relative z-10 text-center mb-16">
        <motion.div 
          className="text-center max-w-4xl mx-auto px-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-5xl font-script italic text-primary mb-8" data-testid="text-timeline-title">
            Wedding Timeline
          </h2>
        </motion.div>
      </div>

      {/* Parallax Timeline Cards with Moving Dot */}
      <div className="relative z-20 max-w-4xl mx-auto px-4">
        {/* Vertical Connection Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent transform -translate-x-1/2 z-0"></div>
        
        {/* Timeline Cards */}
        {timelineEvents.map((event, index) => (
          <div key={index} className="relative" id={`timeline-card-${index}`}>
            <TimelineCard event={event} index={index} />
          </div>
        ))}
      </div>

      {/* Bottom Decorative */}
      <motion.div 
        className="mt-16 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="inline-flex items-center space-x-2">
          <div className="w-8 h-px bg-[#ffffff]"></div>
          <div className="w-2 h-2 bg-[#ffffff] rounded-full animate-pulse"></div>
          <div className="w-8 h-px bg-[#ffffff]"></div>
        </div>
        <p className="mt-4 text-muted-foreground font-body italic">
          A celebration of love from dusk till dawn
        </p>
      </motion.div>
    </motion.section>
  );
};

export default TimelineSection;
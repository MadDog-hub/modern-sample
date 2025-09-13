import { Button } from '@/components/ui/button';
import ImageLoop from '@/components/ImageLoop';
import { motion } from 'framer-motion';
import coupleAnimation from '@assets/Heart Couple Rings_1757743900584.gif';

import { Calendar, Clock, MapPin } from 'lucide-react';

const InvitationSection = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  return (
    <section id="invitation" className="py-20 px-4 pt-[0px] pb-[10px] min-h-screen">
      <div className="max-w-2xl mx-auto text-center space-y-12">
        {/* Names */}
        <div className="space-y-4 mb-12">
          <motion.h1 
            className="text-7xl md:text-8xl lg:text-9xl font-script italic leading-tight pt-[0px] pb-[0px] mt-[25px] mb-[25px] text-foreground dark:text-foreground tracking-wider" 
            style={{ fontFamily: '"Boska", serif', fontWeight: 400, letterSpacing: '0.05em' }} 
            data-testid="text-couple-names"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          >
            Ej <span className="text-foreground/80 dark:text-foreground/80">&</span> Krizza
          </motion.h1>
        </div>

        {/* Main Invitation Text */}
        <div className="space-y-8">
          <motion.h2 
            className="text-4xl md:text-5xl font-display leading-tight tracking-wider text-foreground dark:text-foreground" 
            data-testid="text-invitation-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
          >
            ARE FINALLY<br />
            SAYING "<em className="font-script italic">I DO</em>"
          </motion.h2>
          
          {/* Date, Time, Location */}
          <div className="space-y-4 max-w-lg mx-auto mb-8">
            <div className="text-center space-y-2">
              <motion.p 
                className="text-3xl md:text-4xl lg:text-5xl font-script italic font-medium text-foreground dark:text-foreground" 
                data-testid="text-wedding-date-detail"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 1.0 }}
              >
                9.07.26 | 1:00 PM
              </motion.p>
              <motion.p 
                className="text-2xl md:text-3xl lg:text-4xl font-script italic font-normal text-foreground dark:text-foreground" 
                data-testid="text-wedding-location"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 1.4 }}
              >
                Sacred Heart of Jesus
              </motion.p>
            </div>
          </div>

          
        </div>

        

        {/* RSVP Button */}
        <motion.div 
          className="py-4 mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 1.8 }}
        >
          <a href="#rsvp">
            <button className="shadow__btn" data-testid="button-rsvp">
              RSVP
            </button>
          </a>
        </motion.div>
      </div>
      
      {/* Image Loop Animation */}
      <ImageLoop />
      
      {/* Couple Animation Bridge */}
      <motion.div 
        className="py-8 flex justify-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 2.2 }}
      >
        <img
          src={coupleAnimation}
          alt="Wedding couple animation"
          className="w-24 h-24 md:w-28 md:h-28"
          data-testid="img-couple-animation"
        />
      </motion.div>
    </section>
  );
};

export default InvitationSection;
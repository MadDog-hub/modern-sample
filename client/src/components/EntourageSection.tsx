import { motion } from 'framer-motion';
import entourageImage from "@assets/Black and Gold Sophisticated Traditional Wedding Invitation_1757746137025.png";

const EntourageSection = () => {
  return (
    <motion.section 
      id="entourage" 
      className="py-20 px-4 bg-background relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 8.5 }}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 border border-[#333333] rounded-full transform translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 border border-[#333333] rounded-full transform -translate-x-1/3 translate-y-1/3"></div>
      </div>
      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Section Header */}
        <motion.div 
          className="mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 8.8 }}
        >
          <h2 className="md:text-5xl font-script italic text-primary mb-4 text-[48px]" data-testid="text-entourage-title">
            The Entourage
          </h2>
          <p className="text-base md:text-lg text-muted-foreground font-display italic" data-testid="text-entourage-subtitle">
            With praise and thanksgiving to God<br />
            and with the blessing of our parents
          </p>
        </motion.div>

        {/* Entourage Image */}
        <motion.div 
          className="flex justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 9.1 }}
        >
          <img
            src={entourageImage}
            alt="Wedding Entourage"
            className="w-full max-w-2xl mx-auto rounded-2xl shadow-lg"
            data-testid="img-entourage"
          />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default EntourageSection;
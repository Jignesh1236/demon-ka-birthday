import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { Shield, Zap, Sword, Crown, Gift, Users, Trophy, Volume2, VolumeX, X, Heart } from "lucide-react";
import confetti from "canvas-confetti";

// Import assets
import userPhoto from "@assets/image_1765117134175.png";
import bgTexture from "@assets/generated_images/dark_manga_speed_lines_background.png";
import auraTexture from "@assets/generated_images/blue_energy_aura_texture.png";

export default function BirthdayPage() {
  const [showQuest, setShowQuest] = useState(false);
  const [showStartScreen, setShowStartScreen] = useState(true);
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startGame = () => {
    setShowStartScreen(false);
    setShowQuest(true);
    
    // Start audio on user interaction
    if (!audioRef.current) {
        audioRef.current = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3");
        audioRef.current.loop = true;
        audioRef.current.volume = 0.4;
    }
    audioRef.current.play().catch(console.error);
    setIsPlaying(true);
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(console.error);
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    // Trigger confetti on mount
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden relative font-sans selection:bg-primary selection:text-background">
      {/* Background Layers */}
      <div 
        className="absolute inset-0 opacity-20 z-0 pointer-events-none mix-blend-screen"
        style={{ backgroundImage: `url(${bgTexture})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      />
      <div 
        className="absolute inset-0 opacity-40 z-0 pointer-events-none mix-blend-color-dodge animate-pulse"
        style={{ backgroundImage: `url(${auraTexture})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      />
      {/* Scanline Effect */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px]" />
      <div className="relative z-20 container mx-auto px-4 py-8 min-h-screen flex flex-col items-center justify-center">
        
        {/* Audio Toggle */}
        <button 
          onClick={toggleAudio}
          className="absolute top-4 right-4 z-50 bg-black/40 backdrop-blur border border-primary/30 p-3 rounded-full hover:bg-primary/20 transition-colors group"
        >
          {isPlaying ? <Volume2 className="w-6 h-6 text-primary group-hover:animate-pulse" /> : <VolumeX className="w-6 h-6 text-muted-foreground" />}
        </button>

        {/* System Alert Header */}
        <motion.div 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="w-full max-w-4xl mb-8 flex items-center justify-center"
        >
          <div className="bg-primary/10 border border-primary/50 backdrop-blur-sm px-6 py-2 rounded-sm flex items-center gap-3 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <div className="w-3 h-3 bg-primary rounded-full animate-ping" />
            <span className="font-['Orbitron'] font-bold tracking-widest text-primary text-lg">HAPPY BIRTHDAY PRA </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-6xl items-center">
          
          {/* Character Card (Left/Top) */}
          <motion.div 
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative group">
              {/* Card Frame */}
              <div className="absolute -inset-1 bg-gradient-to-br from-primary via-secondary to-primary rounded-lg opacity-70 group-hover:opacity-100 blur transition duration-500 animate-pulse"></div>
              
              <div className="relative bg-card border-2 border-primary/30 rounded-lg p-2 clip-diagonal max-w-sm w-full overflow-hidden">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm">
                  <img 
                    src={userPhoto} 
                    alt="Birthday Hero" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-20 group-hover:grayscale-0"
                  />
                  {/* Rank Badge */}
                  <div className="absolute top-4 right-4 bg-secondary text-white font-comic text-4xl px-3 py-1 rotate-3 shadow-[5px_5px_0px_rgba(0,0,0,1)] border-2 border-white">
                    SSR
                  </div>
                  
                  {/* Name Plate */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-6 pt-12">
                    <h2 className="text-white font-comic text-5xl tracking-wide text-glow">BIRTHDAY BOY</h2>
                    <p className="text-primary font-ui font-bold text-xl tracking-[0.2em] uppercase">Class: Legend</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats & Info (Right/Bottom) */}
          <div className="lg:col-span-7 space-y-6">
            
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center lg:text-left"
            >
              <h1 className="font-comic text-7xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary filter drop-shadow-[0_4px_0_rgba(0,0,0,0.5)]">
                LEVEL UP!
              </h1>
              <p className="font-ui text-2xl text-muted-foreground mt-2">
                Player has gained enough EXP to advance to the next age.
              </p>
            </motion.div>

            {/* Stat Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              <StatBox label="Charisma" value="S+" icon={Crown} delay={0.6} color="text-yellow-400" />
              <StatBox label="Strength" value="S" icon={Sword} delay={0.7} color="text-red-500" />
              <StatBox label="Intelligence" value="A+" icon={Zap} delay={0.8} color="text-blue-400" />
              <StatBox label="Luck" value="EX" icon={Trophy} delay={0.9} color="text-purple-400" />
            </div>

            {/* Action Buttons */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start mt-8"
            >
              <button 
                onClick={() => {
                  confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
                  setShowGiftModal(true);
                }}
                className="bg-primary hover:bg-primary/80 text-black font-ui font-black text-xl px-8 py-4 rounded-sm uppercase tracking-widest clip-diagonal transform hover:-translate-y-1 transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] flex items-center gap-2"
              >
                <Gift className="w-6 h-6" /> Open Gift
              </button>
            </motion.div>

          </div>
        </div>

        {/* Start Screen Overlay */}
        <AnimatePresence>
          {showStartScreen && (
            <motion.div 
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
              className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-4"
            >
              <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] pointer-events-none" />
              
              <motion.h1 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                className="font-['Press_Start_2P'] text-4xl md:text-6xl text-primary text-center leading-relaxed mb-12 text-glow animate-pulse"
              >
                INSERT COIN<br/>TO START
              </motion.h1>

              <button 
                onClick={startGame}
                className="group relative px-8 py-4 bg-transparent border-4 border-white text-white font-['Press_Start_2P'] text-xl hover:bg-white hover:text-black transition-all duration-300"
              >
                START GAME
                <div className="absolute -inset-2 bg-white/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Gift Modal */}
        <AnimatePresence>
          {showGiftModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
              onClick={() => setShowGiftModal(false)}
            >
              <motion.div
                initial={{ scale: 0.5, y: 100 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.5, y: 100 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-card border-2 border-primary w-full max-w-md p-8 rounded-lg relative overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.4)] text-center"
              >
                <button 
                  onClick={() => setShowGiftModal(false)}
                  className="absolute top-2 right-2 text-muted-foreground hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>

                <h2 className="font-['Orbitron'] text-3xl text-primary mb-6"></h2>
                
                <div className="my-8 relative">
                  <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse" />
                </div>

                <p className="font-ui text-xl text-white mb-6 leading-relaxed">
                  "congratulations ek saal aur mout ke karib aa gya"
                </p>

                <div className="flex justify-center gap-2 text-secondary font-bold font-['Press_Start_2P'] text-xs uppercase tracking-widest">
                  <Heart className="w-4 h-4 text-red-500 fill-red-500" /> 
                  <span>Happy Birthday!</span>
                  <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quest Complete Overlay */}
        <AnimatePresence>
          {showQuest && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
              onClick={() => setShowQuest(false)}
            >
            <motion.div 
              initial={{ scale: 0.5, y: 100 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-card border border-primary w-full max-w-lg p-1 relative overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.2)]"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent animate-pulse" />
              
              <div className="bg-background/90 p-8 text-center flex flex-col items-center gap-6">
                <div className="text-secondary">
                  <Shield className="w-16 h-16" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-ui text-primary tracking-[0.3em] uppercase text-sm">Main Quest Completed</h3>
                  <h2 className="font-comic text-5xl text-white">SURVIVED ANOTHER YEAR</h2>
                </div>

                <div className="w-full bg-muted/50 p-4 rounded text-left font-ui space-y-2 border border-white/5">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Rewards:</span>
                  </div>
                  <div className="flex items-center gap-2 text-yellow-400 font-bold">
                    <span className="text-xl">+ Wisdom</span>
                  </div>
                  <div className="flex items-center gap-2 text-primary font-bold">
                    <span className="text-xl">+ Maturity (Maybe)</span>
                  </div>
                  <div className="flex items-center gap-2 text-secondary font-bold">
                    <span className="text-xl">+ 1 Year Closer to Isekai</span>
                  </div>
                </div>

                <button 
                  onClick={(e) => { e.stopPropagation(); setShowQuest(false); }}
                  className="w-full bg-primary text-black font-bold font-ui py-3 uppercase hover:bg-primary/90 transition-colors"
                >
                  Accept Rewards
                </button>
              </div>
            </motion.div>
          </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function StatBox({ label, value, icon: Icon, delay, color }: { label: string, value: string, icon: any, delay: number, color: string }) {
  return (
    <motion.div 
      initial={{ x: 50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay }}
      className="bg-card/50 border border-white/10 p-4 flex items-center justify-between group hover:border-primary/50 transition-colors cursor-default"
    >
      <div className="flex items-center gap-3">
        <div className={`p-2 bg-white/5 rounded ${color} group-hover:scale-110 transition-transform`}>
          <Icon className="w-5 h-5" />
        </div>
        <span className="font-ui font-medium text-lg text-muted-foreground uppercase tracking-wider">{label}</span>
      </div>
      <span className={`font-comic text-3xl ${color} text-glow`}>{value}</span>
    </motion.div>
  );
}

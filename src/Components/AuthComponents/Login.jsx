import { motion, useAnimation } from "framer-motion";
import { useEffect, useState } from "react";

const SWIPE_THRESHOLD = 120;

export default function UserCards({ user, onSwipe }) {
  const controls = useAnimation();
  const [exitX, setExitX] = useState(0);

  const handleSwipe = async (direction) => {
    const x =
      direction === "right" ? window.innerWidth : -window.innerWidth;

    setExitX(x);

    await controls.start({
      x,
      opacity: 0,
      rotate: direction === "right" ? 20 : -20,
      transition: { duration: 0.35 },
    });

    onSwipe(direction, user);
  };

  const handleDragEnd = (event, info) => {
    if (info.offset.x > SWIPE_THRESHOLD) {
      handleSwipe("right");
    } else if (info.offset.x < -SWIPE_THRESHOLD) {
      handleSwipe("left");
    } else {
      controls.start({ x: 0, rotate: 0 });
    }
  };

  // ✅ Keyboard Support
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") handleSwipe("right");
      if (e.key === "ArrowLeft") handleSwipe("left");
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div className="h-screen w-full flex items-center justify-center overflow-hidden relative bg-black">
      
      {/* 🔥 Blurred Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src={user.photo}
          alt=""
          className="w-full h-full object-cover blur-3xl scale-110 opacity-30"
          onError={(e) => {
            e.target.src =
              "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1200&h=800&fit=crop";
          }}
        />
      </div>

      {/* 🔥 Dark Gradient Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-black/80 via-black/60 to-black/90" />

      {/* 💳 CARD */}
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        onDragEnd={handleDragEnd}
        animate={controls}
        whileTap={{ scale: 1.05 }}
        style={{ rotate: exitX / 20 }}
        className="relative w-[320px] md:w-[380px] h-[480px]
        rounded-3xl overflow-hidden
        bg-white/10 backdrop-blur-lg
        shadow-[0_20px_60px_rgba(0,0,0,0.6)]
        border border-white/10
        cursor-grab active:cursor-grabbing"
      >
        {/* IMAGE */}
        <motion.img
          src={user.photo}
          alt={user.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.4 }}
          onError={(e) => {
            e.target.src =
              "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop";
          }}
        />

        {/* OVERLAY TEXT */}
        <div className="absolute bottom-0 w-full p-5 
        bg-gradient-to-t from-black/90 via-black/40 to-transparent">
          
          <h2 className="text-white text-2xl font-bold tracking-wide">
            {user.name}, {user.age}
          </h2>

          <p className="text-gray-300 text-sm mt-1 opacity-80">
            {user.bio}
          </p>
        </div>

        {/* SWIPE INDICATORS */}
        <motion.div
          className="absolute top-6 left-6 text-red-500 text-3xl font-extrabold drop-shadow-lg"
          animate={{ opacity: exitX < 0 ? 1 : 0 }}
        >
          NOPE
        </motion.div>

        <motion.div
          className="absolute top-6 right-6 text-green-400 text-3xl font-extrabold drop-shadow-lg"
          animate={{ opacity: exitX > 0 ? 1 : 0 }}
        >
          LIKE
        </motion.div>
      </motion.div>

      {/* ACTION BUTTONS */}
      <div className="flex gap-8 absolute bottom-8 left-1/2 -translate-x-1/2">
        
        <button
          onClick={() => handleSwipe("left")}
          className="w-14 h-14 flex items-center justify-center 
          rounded-full bg-white/10 backdrop-blur-md
          text-red-500 text-xl
          hover:scale-110 hover:bg-red-500/20 transition"
        >
          ❌
        </button>

        <button
          onClick={() => handleSwipe("right")}
          className="w-14 h-14 flex items-center justify-center 
          rounded-full bg-white/10 backdrop-blur-md
          text-green-400 text-xl
          hover:scale-110 hover:bg-green-500/20 transition"
        >
          ❤️
        </button>

      </div>
    </div>
  );
}
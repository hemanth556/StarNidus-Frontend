import { motion, useAnimation } from "framer-motion";
import React, { useEffect, useState } from "react";

const SWIPE_THRESHOLD = 120;

function UserCards({ user, onSwipe }) {
  const controls = useAnimation();
  const [exitX, setExitX] = useState(0);

  const fullName = `${user?.firstName || ""} ${user?.lastName || ""}`.trim();

  const role = user?.Role || user?.role || user?.title;
  const location = user?.location;
  const experience = user?.experience;
  const skills = Array.isArray(user?.skills) ? user.skills.slice(0, 4) : [];

  const handleSwipe = async (direction) => {
    const x = direction === "right" ? window.innerWidth : -window.innerWidth;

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

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") handleSwipe("right");
      if (e.key === "ArrowLeft") handleSwipe("left");
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div className="min-h-[calc(100vh-64px)] w-full flex items-center justify-center overflow-hidden relative px-4">
      {/* Blurred Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={user.photoUrl}
          alt=""
          className="w-full h-full object-cover blur-sm scale-105 opacity-35"
          onError={(e) => {
            e.currentTarget.src =
              "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200";
          }}
        />
      </div>

      <div className="absolute inset-0 z-10 bg-black/75" />

      {/* CARD */}
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.18}
        onDragEnd={handleDragEnd}
        animate={controls}
        whileTap={{ scale: 1.03 }}
        className="relative z-20 w-[330px] md:w-[390px] h-[540px]
        rounded-3xl overflow-hidden
        bg-white/10 backdrop-blur-lg
        shadow-[0_25px_80px_rgba(0,0,0,0.75)]
        border border-white/10
        cursor-grab active:cursor-grabbing"
      >
        {/* IMAGE */}
        <motion.img
          src={user.photoUrl}
          alt={fullName || "User"}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.4 }}
          onError={(e) => {
            e.currentTarget.src =
              "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop";
          }}
        />

        {/* DARK GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

        {/* CONTENT */}
        <div className="absolute bottom-0 w-full p-5">
          <div className="mb-3 flex flex-wrap gap-2">
            {role && (
              <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-xs font-medium text-indigo-200">
                {role}
              </span>
            )}

            {experience && (
              <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white/80">
                {experience} exp
              </span>
            )}

            {location && (
              <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white/80">
                {location}
              </span>
            )}
          </div>

          <h2 className="text-white text-2xl font-bold tracking-wide">
            {fullName || "Developer"} 
            {user.age ? <span className="text-white/80">, {user.age}</span> : null}
          </h2>

          {user.about && (
            <p className="mt-2 line-clamp-2 text-sm leading-5 text-gray-300">
              {user.about}
            </p>
          )}

          {/* {skills.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white/80"
                >
                  {skill}
                </span>
              ))}
            </div>
          )} */}
        </div>

        {/* SWIPE INDICATORS */}
        <motion.div
          className="absolute top-6 left-6 rotate-[-12deg] rounded-xl border-2 border-red-500 px-4 py-1 text-red-500 text-2xl font-extrabold drop-shadow-lg"
          animate={{ opacity: exitX < 0 ? 1 : 0 }}
        >
          NOPE
        </motion.div>

        <motion.div
          className="absolute top-6 right-6 rotate-[12deg] rounded-xl border-2 border-green-400 px-4 py-1 text-green-400 text-2xl font-extrabold drop-shadow-lg"
          animate={{ opacity: exitX > 0 ? 1 : 0 }}
        >
          LIKE
        </motion.div>
      </motion.div>

      {/* ACTION BUTTONS */}
      <div className="flex gap-8 absolute bottom-1 left-1/2 -translate-x-1/2 z-20">
        <button
          onClick={() => handleSwipe("left")}
          className="w-14 h-14 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md
          text-red-500 text-xl hover:scale-110 hover:bg-red-500/20 transition"
        >
          ❌
        </button>

        <button
          onClick={() => handleSwipe("right")}
          className="w-14 h-14 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md
          text-green-400 text-xl hover:scale-110 hover:bg-green-500/20 transition"
        >
          ❤️
        </button>
      </div>
    </div>
  );
}

export default React.memo(UserCards);
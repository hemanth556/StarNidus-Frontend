import { useState } from "react";
import { GithubOutlined, LinkedinOutlined, GlobalOutlined } from "@ant-design/icons";
import { motion, AnimatePresence } from "framer-motion";

export default function MyProfile() {
    const [tab, setTab] = useState("posts");
    const [preview, setPreview] = useState(false);

    const user = {
        name: "Hemanth",
        email: "hemanth@gmail.com",
        role: "Full Stack Developer",
        age: 21,
        gender: "male",
        location: "Mumbai",

        photo:
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",

        github: "#",
        linkedin: "#",
        portfolio: "#",

        roles: ["student", "fullstack"],

        skills: ["React", "Node", "MongoDB", "Tailwind"],

        about:
            "I build scalable full-stack applications and love system design.",

        posts: [
            { id: 1, title: "DevTinder Clone", desc: "Swipe based matchmaking app" },
        ],

        saved: [],
        connections: [],
    };

    return (
        <div className="h-[calc(100vh-64px)] bg-base-2 text-white flex justify-center px-4 py-10">

            <div className="w-full max-w-5xl">

                {/* ================= HEADER ================= */}
                <div className="rounded-3xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-lg">

                    <div className="p-6 flex flex-col md:flex-row gap-6 items-center md:items-start">

                        {/* PHOTO */}
                        <img
                            src={user.photo}
                            onClick={() => setPreview(true)}
                            className="w-28 h-28 rounded-full object-cover border border-white/20 cursor-pointer"
                        />

                        {/* INFO */}
                        <div className="flex-1 text-center md:text-left">

                            <h1 className="text-2xl font-bold">{user.name}</h1>
                            <p className="text-gray-400">{user.email}</p>
                            <p className="text-gray-300 mt-1">{user.role}</p>

                            <p className="text-gray-500 text-sm mt-1">
                                {user.age} • {user.gender} • {user.location}
                            </p>

                            {/* ICON LINKS (NO TEXT) */}
                            <div className="flex gap-4 mt-4 justify-center md:justify-start text-xl">

                                <a href={user.github} className="hover:text-white text-gray-400">
                                    <GithubOutlined />
                                </a>

                                <a href={user.linkedin} className="hover:text-white text-gray-400">
                                    <LinkedinOutlined />
                                </a>

                                <a href={user.portfolio} className="hover:text-white text-gray-400">
                                    <GlobalOutlined />
                                </a>

                            </div>
                        </div>

                    </div>
                </div>

                {/* ================= ABOUT (UPDATED) ================= */}
                <div className="mt-6 p-5 rounded-2xl bg-white/5 border border-white/10">

                    <h2 className="text-lg font-semibold mb-2">About</h2>

                    <p className="text-gray-400 mb-3">{user.about}</p>

                    {/* ROLES MOVED HERE */}
                    <div className="flex gap-2 flex-wrap">
                        {user.roles.map((r, i) => (
                            <span
                                key={i}
                                className="px-3 py-1 text-xs rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/20"
                            >
                                {r}
                            </span>
                        ))}
                    </div>

                </div>

                {/* ================= SKILLS ================= */}
                <div className="mt-4 p-5 rounded-2xl bg-white/5 border border-white/10">
                    <h2 className="text-lg font-semibold mb-3">Skills</h2>

                    <div className="flex flex-wrap gap-2">
                        {user.skills.map((s, i) => (
                            <span
                                key={i}
                                className="px-3 py-1 text-sm rounded-full bg-white/10"
                            >
                                {s}
                            </span>
                        ))}
                    </div>
                </div>

                {/* ================= TABS ================= */}
                <div className="mt-6">
                    <div className="flex justify-around border-b border-white/10 pb-2 text-sm">

                        <button
                            onClick={() => setTab("posts")}
                            className={tab === "posts" ? "text-white" : "text-gray-500"}
                        >
                            Posts
                        </button>

                        <button
                            onClick={() => setTab("saved")}
                            className={tab === "saved" ? "text-white" : "text-gray-500"}
                        >
                            Saved
                        </button>

                        <button
                            onClick={() => setTab("connections")}
                            className={tab === "connections" ? "text-white" : "text-gray-500"}
                        >
                            Connections
                        </button>

                    </div>
                </div>

            </div>

            {/* IMAGE PREVIEW */}
            {preview && (
                <AnimatePresence>
                    {preview && (
                        <motion.div
                            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
                            onClick={() => setPreview(false)}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >

                            <motion.img
                                src={user.photo}
                                className="max-w-[90%] max-h-[85%] rounded-2xl border border-white/20 shadow-2xl"
                                onClick={(e) => e.stopPropagation()}
                                initial={{ scale: 0.7, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.7, opacity: 0 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 260,
                                    damping: 20,
                                }}
                            />

                        </motion.div>
                    )}
                </AnimatePresence>
            )}
        </div>
    );
}
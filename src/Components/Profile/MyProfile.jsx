import { useEffect, useState } from "react";
import {
    GithubOutlined,
    LinkedinOutlined,
    GlobalOutlined,
    EditOutlined,
} from "@ant-design/icons";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Button from "../Common/Button";

export default function MyProfile() {
    const [preview, setPreview] = useState(false);
    const [activeExp, setActiveExp] = useState(null);
    const navigate = useNavigate();
    const userData = useSelector((state)=>state.user)
    const [user,setUser]=useState({})


    useEffect(()=>{
        setUser({
        firstName: userData.firstName,
        lastName: userData.lastName,
        emailId: userData.emailId,
        role: userData.role,
        age:userData.age,
        gender: userData.gender,
        location: userData.location,

        photoUrl:
           userData.photoUrl|| "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",

        github: userData.github,
        linkedin: userData.linkedin,
        portfolio:userData.portfolio,

        skills: userData.skills,
        about: userData.about,

        experience: userData.experience
    })
    },[])

    const formatDate = (date) =>
        new Date(date).toLocaleDateString("en-US", {
            month: "short",
            year: "numeric",
        });

    const getDuration = (start, end, isCurrent) => {
        const s = new Date(start);
        const e = isCurrent ? new Date() : new Date(end);

        let months =
            e.getFullYear() * 12 +
            e.getMonth() -
            (s.getFullYear() * 12 + s.getMonth());

        const y = Math.floor(months / 12);
        const m = months % 12;

        return `${y ? y + " yr " : ""}${m ? m + " mo" : ""}`.trim();
    };

    const experiences = [...(user.experience || [])].sort(
        (a, b) => new Date(b.startDate) - new Date(a.startDate)
    );

    const hasAbout = Boolean(user.about?.trim());
    const hasSkills = Array.isArray(user.skills) && user.skills.length > 0;
    const hasExperience =
        Array.isArray(user.experience) && user.experience.length > 0;

    return (
        <div className="min-h-screen overflow-y-auto bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white flex justify-center px-4 py-10">
            <div className="w-full max-w-5xl space-y-6">
                {/* HEADER */}
                <motion.div
                    whileHover={{ y: -4 }}
                    className="rounded-3xl bg-white/5 border border-white/10 backdrop-blur-lg p-6 flex flex-col md:flex-row gap-6 items-center md:items-start hover:border-white/20 transition"
                >
                    <motion.img
                        src={user.photoUrl}
                        onClick={() => setPreview(true)}
                        whileHover={{ scale: 1.05 }}
                        className="w-28 h-28 rounded-full object-cover border border-white/20 cursor-pointer"
                    />

                    <div className="flex-1 text-center md:text-left">
                        <h1 className="text-2xl font-bold">
                            {user.firstName} {user.lastName}
                        </h1>

                        <p className="text-gray-400">{user.emailId}</p>
                        <p className="text-gray-300 mt-1">{user.role}</p>

                        <p className="text-gray-500 text-sm mt-2">
                            {user.age} • {user.gender} • {user.location}
                        </p>

                        <div className="flex gap-4 mt-4 justify-center md:justify-start text-xl">
                            {[
                                { Icon: GithubOutlined, link: user.github },
                                { Icon: LinkedinOutlined, link: user.linkedin },
                                { Icon: GlobalOutlined, link: user.portfolio },
                            ].map(({ Icon, link }, i) => {
                                const isDisabled = !link || link === "#";

                                return (
                                    <motion.div
                                        key={i}
                                        whileHover={!isDisabled ? { scale: 1.2 } : {}}
                                        className={`${isDisabled
                                                ? "text-gray-600 cursor-not-allowed opacity-40"
                                                : "text-gray-400 hover:text-white cursor-pointer"
                                            } transition`}
                                        onClick={() => {
                                            if (!isDisabled) {
                                                window.open(link, "_blank");
                                            }
                                        }}
                                    >
                                        <Icon />
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate("/edit-profile")}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-medium"
                    >
                        <EditOutlined />
                        Edit Profile
                    </motion.button>
                </motion.div>

                {/* ABOUT */}
                {hasAbout && (
                    <motion.div
                        whileHover={{ y: -3 }}
                        className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition"
                    >
                        <h2 className="text-lg font-semibold mb-2">About</h2>
                        <p className="text-gray-400">{user.about}</p>
                    </motion.div>
                )}

                {/* SKILLS */}
                {hasSkills && (
                    <motion.div
                        whileHover={{ y: -3 }}
                        className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition"
                    >
                        <h2 className="text-lg font-semibold mb-3">Skills</h2>

                        <div className="flex flex-wrap gap-2">
                            {user.skills.map((s, i) => (
                                <motion.span
                                    key={i}
                                    whileHover={{ scale: 1.08 }}
                                    className="px-3 py-1 text-sm rounded-full bg-white/10 cursor-default"
                                >
                                    {s}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* EXPERIENCE */}
                {hasExperience && (
                    <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                        <h2 className="text-lg font-semibold mb-4">Experience</h2>

                        <div className="space-y-4">
                            {experiences.map((exp, i) => {
                                const isActive = activeExp === i;

                                return (
                                    <motion.div
                                        key={i}
                                        layout
                                        onClick={() => setActiveExp(isActive ? null : i)}
                                        whileHover={{ y: -4 }}
                                        className={`p-4 rounded-xl border cursor-pointer transition ${isActive
                                                ? "bg-white/10 border-indigo-400/40"
                                                : "bg-white/5 border-white/10 hover:border-white/20"
                                            }`}
                                    >
                                        <div className="flex justify-between items-center flex-wrap">
                                            <h3 className="font-semibold">
                                                {exp.role} • {exp.company}
                                            </h3>

                                            {exp.isCurrent && (
                                                <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded">
                                                    Current
                                                </span>
                                            )}
                                        </div>

                                        <p className="text-sm text-gray-400 mt-1">
                                            {formatDate(exp.startDate)} -{" "}
                                            {exp.isCurrent ? "Present" : formatDate(exp.endDate)} •{" "}
                                            {getDuration(exp.startDate, exp.endDate, exp.isCurrent)}
                                        </p>

                                        <AnimatePresence>
                                            {isActive && (
                                                <motion.p
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: "auto" }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                    className="text-gray-300 mt-3"
                                                >
                                                    {exp.description}
                                                </motion.p>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>

            {/* IMAGE PREVIEW */}
            {preview && (
                <AnimatePresence>
                    <motion.div
                        className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
                        onClick={() => setPreview(false)}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.img
                            src={user.photoUrl}
                            className="max-w-[90%] max-h-[85%] rounded-2xl"
                            initial={{ scale: 0.7 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.7 }}
                            onClick={(e) => e.stopPropagation()}
                        />
                    </motion.div>
                </AnimatePresence>
            )}
        </div>
    );
}
import { useState } from "react";
import {
    GithubOutlined,
    LinkedinOutlined,
    GlobalOutlined,
    CameraOutlined,
    PlusOutlined,
    DeleteOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Select } from "antd";
import Button from "../Common/Button";
import { useSelector } from "react-redux";

export default function EditProfile() {
    const navigate = useNavigate();
      const userData = useSelector((state)=>state.user)
   

    const [data, setData] = useState({
        firstName: userData.firstName,
        lastName: userData.lastName,
        role: userData.role,
        location: userData.location,

        photoUrl:
           userData.photoUrl|| "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",

        github: userData.github,
        linkedin: userData.linkedin,
        portfolio:userData.portfolio,

        skills: userData.skills,
        about: userData.about,

        experience: userData.experience
    });

    const [newSkill, setNewSkill] = useState("");
    const [photoPreview, setPhotoPreview] = useState(data.photoUrl);

    const handleChange = (key, value) => {
        setData((prev) => ({ ...prev, [key]: value }));
    };

    const addSkill = () => {
        const trimmed = newSkill.trim();
        if (!trimmed || data.skills.includes(trimmed)) return;

        setData((prev) => ({
            ...prev,
            skills: [...prev.skills, trimmed],
        }));
        setNewSkill("");
    };

    const removeSkill = (skill) => {
        setData((prev) => ({
            ...prev,
            skills: prev.skills.filter((s) => s !== skill),
        }));
    };

    const addExperience = () => {
        setData((prev) => ({
            ...prev,
            experience: [
                ...prev.experience,
                {
                    company: "",
                    role: "",
                    startDate: "",
                    endDate: "",
                    isCurrent: false,
                    description: "",
                },
            ],
        }));
    };

    const removeExperience = (index) => {
        setData((prev) => ({
            ...prev,
            experience: prev.experience.filter((_, i) => i !== index),
        }));
    };

    const updateExperience = (index, key, value) => {
        setData((prev) => {
            const updated = [...prev.experience];
            updated[index] = {
                ...updated[index],
                [key]: value,
            };

            if (key === "isCurrent" && value) {
                updated[index].endDate = "";
            }

            return { ...prev, experience: updated };
        });
    };

    const handleSave = () => {
        console.log(data);
        // navigate("/profile");
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white">
            <div className="max-w-5xl mx-auto px-4 py-10 pb-28 space-y-8">
                <motion.div
                    whileHover={{ y: -2 }}
                    className="p-6 rounded-3xl bg-white/5 border border-white/10"
                >
                    <div className="flex flex-col md:flex-row items-center md:items-center gap-6">
                        <div className="flex justify-center w-full md:w-auto">
                            <div className="relative group">
                                <img
                                    src={photoPreview}
                                    alt="Profile"
                                    className="w-28 h-28 rounded-full object-cover border border-white/20"
                                />

                                <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-full cursor-pointer transition">
                                    <CameraOutlined />
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (!file) return;
                                            setPhotoPreview(URL.createObjectURL(file));
                                        }}
                                    />
                                </label>
                            </div>
                        </div>

                        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                            <FloatingInput
                                label="First Name"
                                value={data.firstName}
                                onChange={(v) => handleChange("firstName", v)}
                            />

                            <FloatingInput
                                label="Last Name"
                                value={data.lastName}
                                onChange={(v) => handleChange("lastName", v)}
                            />

                           

                            <FloatingInput
                                label="Role"
                                value={data.role}
                                onChange={(v) => handleChange("role", v)}
                            />

                            <FloatingInput
                                label="Location"
                                value={data.location}
                                onChange={(v) => handleChange("location", v)}
                            />





                        </div>
                    </div>
                </motion.div>

                <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                    <h2 className="text-lg font-semibold mb-3">About</h2>
                    <textarea
                        value={data.about}
                        onChange={(e) => handleChange("about", e.target.value)}
                        rows={4}
                        className="w-full bg-white/5 p-3 rounded-lg border border-white/10 outline-none text-white placeholder:text-gray-500 focus:border-indigo-500 transition"
                    />
                </div>

                <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                    <h2 className="text-lg font-semibold mb-3">Skills</h2>

                    <div className="flex flex-wrap gap-2 mb-3">
                        {data.skills.map((skill, i) => (
                            <span
                                key={i}
                                className="px-3 py-1 bg-indigo-500/20 rounded-full flex items-center gap-2 text-sm border border-indigo-500/20"
                            >
                                {skill}
                                <button type="button" onClick={() => removeSkill(skill)}>
                                    <DeleteOutlined />
                                </button>
                            </span>
                        ))}
                    </div>

                    <div className="flex gap-2">
                        <input
                            value={newSkill}
                            onChange={(e) => setNewSkill(e.target.value)}
                            placeholder="Add skill"
                            className="flex-1 bg-white/5 px-3 py-2 rounded-lg border border-white/10 outline-none text-white placeholder:text-gray-500 focus:border-indigo-500"
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    addSkill();
                                }
                            }}
                        />

                        <Button
                            variant="primary"
                            onClick={addSkill}
                            
                        >
                            Add
                        </Button>
                    </div>
                </div>

                <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-semibold">Experience</h2>
                        <Button
                            variant="primary"
                            onClick={addExperience}
                            
                        >
                            <PlusOutlined />
                            Add
                        </Button>
                    </div>

                    <div className="space-y-4">
                        {data.experience.map((exp, i) => (
                            <div
                                key={i}
                                className="p-4 rounded-xl bg-white/5 border border-white/10"
                            >
                                <div className="grid md:grid-cols-2 gap-3">
                                    <FloatingInput
                                        label="Company"
                                        value={exp.company}
                                        onChange={(v) => updateExperience(i, "company", v)}
                                    />

                                    <FloatingInput
                                        label="Role"
                                        value={exp.role}
                                        onChange={(v) => updateExperience(i, "role", v)}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                                    <div className="flex flex-col gap-1">
                                        <label className="text-xs text-gray-400">Start</label>
                                        <input
                                            type="month"
                                            value={exp.startDate || ""}
                                            onChange={(e) =>
                                                updateExperience(i, "startDate", e.target.value)
                                            }
                                            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-indigo-500 transition"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label className="text-xs text-gray-400">End</label>
                                        <input
                                            type="month"
                                            disabled={exp.isCurrent}
                                            value={exp.endDate || ""}
                                            onChange={(e) =>
                                                updateExperience(i, "endDate", e.target.value)
                                            }
                                            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-indigo-500 disabled:opacity-50 transition"
                                        />
                                    </div>
                                </div>

                                <textarea
                                    value={exp.description}
                                    onChange={(e) =>
                                        updateExperience(i, "description", e.target.value)
                                    }
                                    className="w-full mt-3 bg-white/5 p-3 rounded-lg border border-white/10 outline-none text-white placeholder:text-gray-500 focus:border-indigo-500 transition"
                                    placeholder="Description"
                                    rows={4}
                                />

                                <div className="flex justify-between items-center mt-3">
                                    <label className="flex items-center gap-2 text-sm text-gray-400">
                                        <input
                                            type="checkbox"
                                            checked={exp.isCurrent}
                                            onChange={(e) =>
                                                updateExperience(i, "isCurrent", e.target.checked)
                                            }
                                        />
                                        Current
                                    </label>

                                    <button type="button" onClick={() => removeExperience(i)}>
                                        <DeleteOutlined />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                    <InputWithIcon
                        icon={<GithubOutlined />}
                        value={data.github}
                        onChange={(v) => handleChange("github", v)}
                        placeholder="GitHub URL"
                    />
                    <InputWithIcon
                        icon={<LinkedinOutlined />}
                        value={data.linkedin}
                        onChange={(v) => handleChange("linkedin", v)}
                        placeholder="LinkedIn URL"
                    />
                    <InputWithIcon
                        icon={<GlobalOutlined />}
                        value={data.portfolio}
                        onChange={(v) => handleChange("portfolio", v)}
                        placeholder="Portfolio URL"
                    />
                </div>
            </div>

            <div className="fixed bottom-0 left-0 w-full bg-black/30 backdrop-blur border-t border-white/10 p-2 flex justify-center">
                <div className="w-full max-w-5xl flex justify-center gap-3">
                    <Button variant={"default"} onClick={() => navigate("/profile")}>Cancel</Button>
                    <Button variant={"accent"} onClick={handleSave} className="bg-indigo-500">
                       Update Profile
                    </Button>
                </div>
            </div>
        </div>
    );
}

function FloatingInput({ label, value, onChange }) {
    return (
        <div className="relative">
            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="peer w-full bg-white/5 px-3 pt-5 pb-2 rounded-lg border border-white/10 outline-none text-white placeholder:text-gray-500 focus:border-indigo-500 transition"
            />
            <label className="absolute left-3 top-2 text-xs text-gray-400">
                {label}
            </label>
        </div>
    );
}

function InputWithIcon({ icon, value, onChange, placeholder }) {
    return (
        <div className="flex items-center gap-2 bg-white/5 px-3 py-2 rounded-lg border border-white/10">
            {icon}
            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="bg-transparent flex-1 outline-none text-white placeholder:text-gray-500"
            />
        </div>
    );
}
import { useCallback, useEffect, useState } from "react";
import {
  GithubOutlined,
  LinkedinOutlined,
  GlobalOutlined,
  CameraOutlined,
  PlusOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { motion as Motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Button from "../Common/Button";
import InputField from "../Common/Inputs/InputField";
import SelectField from "../Common/Inputs/SelectField";
import DatePicker from "../Common/Inputs/DatePicker";
import IconInput from "../Common/Inputs/IconInput";

import { updateProfile } from "../../api/profile";
import { addUser } from "../../Store/userSlice";
import { useToast } from "../../ContextApi/Toastprovider";
import { getCroppedImageFile } from "../../Utils/imageCrop";
import ImageCropModal from "../Common/ImageCropModal/ImageCropmodal";

const DEFAULT_PROFILE_IMAGE =
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&fit=crop&auto=format";

const GENDER_OPTIONS = [
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
  { label: "Others", value: "others" },
];

const createInitialProfileState = (userData) => ({
  firstName: userData?.firstName || "",
  lastName: userData?.lastName || "",
  role: userData?.role || "",
  location: userData?.location || "",
  dob: userData?.dob ? formatDateForInput(userData.dob) : "",
  gender: userData?.gender || "",
  photoUrl: userData?.photoUrl || DEFAULT_PROFILE_IMAGE,
  github: userData?.github || "",
  linkedin: userData?.linkedin || "",
  portfolio: userData?.portfolio || "",
  skills: Array.isArray(userData?.skills) ? userData.skills : [],
  about: userData?.about || "",
  experience: Array.isArray(userData?.experience)
    ? userData.experience.map((item) => ({
        company: item?.company || "",
        role: item?.role || "",
        startDate: item?.startDate ? formatDateForInput(item.startDate) : "",
        endDate: item?.endDate ? formatDateForInput(item.endDate) : "",
        isCurrent: Boolean(item?.isCurrent),
        description: item?.description || "",
      }))
    : [],
});

export default function EditProfile() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { addToast } = useToast();

  const userData = useSelector((state) => state.user);
  const [isSaving, setIsSaving] = useState(false);

  const [profileData, setProfileData] = useState(() =>
    createInitialProfileState(userData)
  );

  const [newSkill, setNewSkill] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(
    userData?.photoUrl || DEFAULT_PROFILE_IMAGE
  );

  const [cropModalOpen, setCropModalOpen] = useState(false);
  const [rawImageForCrop, setRawImageForCrop] = useState("");

  useEffect(() => {
    setProfileData(createInitialProfileState(userData));
    setPhotoPreview(userData?.photoUrl || DEFAULT_PROFILE_IMAGE);
  }, [userData]);

  const handleFieldChange = useCallback((key, value) => {
    setProfileData((prev) => ({
      ...prev,
      [key]: value,
    }));
  }, []);

  const handlePhotoChange = useCallback((event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    setRawImageForCrop(objectUrl);
    setCropModalOpen(true);

    event.target.value = "";
  }, []);

  const handleCropClose = useCallback(() => {
    if (rawImageForCrop) {
      URL.revokeObjectURL(rawImageForCrop);
    }

    setRawImageForCrop("");
    setCropModalOpen(false);
  }, [rawImageForCrop]);

  const handleCropSave = useCallback(
    async (croppedAreaPixels) => {
      try {
        const croppedFile = await getCroppedImageFile(
          rawImageForCrop,
          croppedAreaPixels,
          "profile-photo.jpg"
        );

        const previewUrl = URL.createObjectURL(croppedFile);

        if (photoPreview && photoPreview.startsWith("blob:")) {
          URL.revokeObjectURL(photoPreview);
        }

        setSelectedFile(croppedFile);
        setPhotoPreview(previewUrl);
        handleCropClose();
      } catch {
        addToast({
          type: "error",
          message: "Failed to crop image",
        });
      }
    },
    [addToast, handleCropClose, photoPreview, rawImageForCrop]
  );

  const handleAddSkill = useCallback(() => {
    const trimmedSkill = newSkill.trim();
    if (!trimmedSkill) return;

    const alreadyExists = profileData.skills.some(
      (skill) => skill.toLowerCase() === trimmedSkill.toLowerCase()
    );

    if (alreadyExists) {
      addToast({
        type: "error",
        message: "Skill already added",
      });
      return;
    }

    setProfileData((prev) => ({
      ...prev,
      skills: [...prev.skills, trimmedSkill],
    }));

    setNewSkill("");
  }, [addToast, newSkill, profileData.skills]);

  const handleRemoveSkill = useCallback((skillToRemove) => {
    setProfileData((prev) => ({
      ...prev,
      skills: prev.skills.filter((skill) => skill !== skillToRemove),
    }));
  }, []);

  const handleAddExperience = useCallback(() => {
    setProfileData((prev) => ({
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
  }, []);

  const handleRemoveExperience = useCallback((indexToRemove) => {
    setProfileData((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, index) => index !== indexToRemove),
    }));
  }, []);

  const handleExperienceChange = useCallback((index, key, value) => {
    setProfileData((prev) => {
      const updatedExperience = [...prev.experience];

      updatedExperience[index] = {
        ...updatedExperience[index],
        [key]: value,
      };

      if (key === "isCurrent" && value) {
        updatedExperience[index].endDate = "";
      }

      return {
        ...prev,
        experience: updatedExperience,
      };
    });
  }, []);

  const handleSave = async () => {
    if (isSaving) return;

    try {
      if (!profileData.firstName.trim() || !profileData.lastName.trim()) {
        addToast({
          type: "error",
          message: "First name and last name are required",
        });
        return;
      }

      const formData = new FormData();

      if (selectedFile) {
        formData.append("photoUrl", selectedFile);
      }

      Object.entries(profileData).forEach(([key, value]) => {
        if (key === "photoUrl") return;

        if (key === "skills" || key === "experience") {
          formData.append(key, JSON.stringify(value));
          return;
        }

        formData.append(key, value ?? "");
      });

      setIsSaving(true);
      const response = await updateProfile(formData);

      dispatch(addUser(response?.data));

      addToast({
        type: "success",
        message: response?.message || "Profile updated successfully",
      });

      navigate("/profile");
    } catch (error) {
      addToast({
        type: "error",
        message:
          error?.response?.data?.message ||
          error?.message ||
          "Failed to update profile",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white">
        <div className="pointer-events-none absolute left-1/2 top-20 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-20 right-10 h-[260px] w-[260px] rounded-full bg-purple-500/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-5xl space-y-6 px-[var(--page-gutter)] pt-6 pb-[calc(7rem+env(safe-area-inset-bottom))] sm:space-y-8 sm:pt-10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-gray-300 backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_18px_rgba(99,102,241,0.8)]" />
              Profile Builder
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Edit Profile
            </h1>

            <p className="mt-2 max-w-2xl text-sm text-gray-400 sm:text-base">
              Keep your developer identity updated so people can connect,
              collaborate, and discover your work.
            </p>
          </div>

          <Motion.section
            whileHover={{ y: -2 }}
            className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:p-6"
          >
            <div className="flex flex-col items-center gap-7 md:flex-row md:items-center">
              <div className="flex w-full justify-center md:w-auto">
                <div className="group relative">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500/40 via-purple-500/30 to-sky-400/30 blur-md" />

                  <img
                    src={photoPreview}
                    alt="Profile"
                    className="relative h-32 w-32 rounded-full border border-white/20 object-cover shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
                  />

                  <label className="absolute inset-x-2 bottom-2 flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-black/75 px-3 text-white transition hover:bg-black focus-within:ring-2 focus-within:ring-indigo-300">
                    <CameraOutlined className="text-xl" />
                    <span className="text-xs">Change</span>
                    <input
                      type="file"
                      accept="image/*"
                      aria-label="Change profile photo"
                      className="sr-only"
                      onChange={handlePhotoChange}
                    />
                  </label>
                </div>
              </div>

              <div className="grid w-full min-w-0 flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
                <InputField
                  label="First Name"
                  value={profileData.firstName}
                  onChange={(value) => handleFieldChange("firstName", value)}
                />

                <InputField
                  label="Last Name"
                  value={profileData.lastName}
                  onChange={(value) => handleFieldChange("lastName", value)}
                />

                <DatePicker
                  label="Date of Birth"
                  value={profileData.dob}
                  onChange={(value) => handleFieldChange("dob", value)}
                  type="date"
                />

                <SelectField
                  label="Gender"
                  value={profileData.gender}
                  onChange={(value) => handleFieldChange("gender", value)}
                  options={GENDER_OPTIONS}
                  placeholder="Select Gender"
                />

                <InputField
                  label="Role"
                  value={profileData.role}
                  onChange={(value) => handleFieldChange("role", value)}
                />

                <InputField
                  label="Location"
                  value={profileData.location}
                  onChange={(value) => handleFieldChange("location", value)}
                />
              </div>
            </div>
          </Motion.section>

          <Motion.section
            whileHover={{ y: -2 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
          >
            <div className="mb-4">
              <h2 className="text-lg font-semibold">About</h2>
              <p className="mt-1 text-sm text-gray-400">
                Tell others what you build, what you like, and what you are
                looking for.
              </p>
            </div>

            <textarea
              value={profileData.about}
              onChange={(event) => handleFieldChange("about", event.target.value)}
              rows={4}
              maxLength={300}
              className="w-full resize-none rounded-xl border border-white/10 bg-white/5 p-4 text-white outline-none transition placeholder:text-gray-500 focus:border-indigo-500"
              placeholder="Write something about yourself"
            />

            <div className="mt-2 text-right text-xs text-gray-500">
              {profileData.about.length}/300
            </div>
          </Motion.section>

          <Motion.section
            whileHover={{ y: -2 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">Skills</h2>
                <p className="mt-1 text-sm text-gray-400">
                  Add the technologies and tools you are confident with.
                </p>
              </div>

              <span className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-300">
                {profileData.skills.length} skills
              </span>
            </div>

            {profileData.skills.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-2">
                {profileData.skills.map((skill) => (
                  <span
                    key={skill}
                    className="group flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/15 px-3 py-1.5 text-sm text-indigo-100"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className="text-indigo-200 transition hover:text-red-300"
                      aria-label={`Remove ${skill}`}
                    >
                      <DeleteOutlined />
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                value={newSkill}
                onChange={(event) => setNewSkill(event.target.value)}
                placeholder="Add skill e.g. React, Node.js"
                className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:border-indigo-500"
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === ",") {
                    event.preventDefault();
                    handleAddSkill();
                  }
                }}
              />

              <Button variant="primary" onClick={handleAddSkill}>
                <PlusOutlined />
                Add
              </Button>
            </div>
          </Motion.section>

          <Motion.section
            whileHover={{ y: -2 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
          >
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">Experience</h2>
                <p className="mt-1 text-sm text-gray-400">
                  Add your internships, jobs, freelance work, or project roles.
                </p>
              </div>

              <Button variant="primary" onClick={handleAddExperience}>
                <PlusOutlined />
                Add
              </Button>
            </div>

            <div className="space-y-4">
              {profileData.experience.length === 0 && (
                <div className="rounded-2xl border border-dashed border-white/10 bg-black/20 p-6 text-center text-sm text-gray-400">
                  No experience added yet.
                </div>
              )}

              {profileData.experience.map((experienceItem, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-white/10 bg-black/20 p-4"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300">
                      Experience #{index + 1}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleRemoveExperience(index)}
                      className="rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-300 transition hover:bg-red-500/20"
                      aria-label={`Remove experience ${index + 1}`}
                    >
                      <DeleteOutlined />
                    </button>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2">
                    <InputField
                      label="Company"
                      value={experienceItem.company}
                      onChange={(value) =>
                        handleExperienceChange(index, "company", value)
                      }
                    />

                    <InputField
                      label="Role"
                      value={experienceItem.role}
                      onChange={(value) =>
                        handleExperienceChange(index, "role", value)
                      }
                    />
                  </div>

                  <div className="mt-3 grid gap-3 md:grid-cols-2">
                    <DatePicker
                      label="Start Date"
                      value={experienceItem.startDate}
                      onChange={(value) =>
                        handleExperienceChange(index, "startDate", value)
                      }
                      type="month"
                    />

                    <DatePicker
                      label="End Date"
                      value={experienceItem.endDate}
                      onChange={(value) =>
                        handleExperienceChange(index, "endDate", value)
                      }
                      type="month"
                      disabled={experienceItem.isCurrent}
                    />
                  </div>

                  <textarea
                    value={experienceItem.description}
                    onChange={(event) =>
                      handleExperienceChange(
                        index,
                        "description",
                        event.target.value
                      )
                    }
                    className="mt-3 w-full resize-none rounded-xl border border-white/10 bg-white/5 p-4 text-white outline-none transition placeholder:text-gray-500 focus:border-indigo-500"
                    placeholder="Describe your role, work, or achievements"
                    rows={4}
                  />

                  <div className="mt-3 flex items-center justify-between">
                    <label className="flex items-center gap-2 text-sm text-gray-400">
                      <input
                        type="checkbox"
                        checked={experienceItem.isCurrent}
                        onChange={(event) =>
                          handleExperienceChange(
                            index,
                            "isCurrent",
                            event.target.checked
                          )
                        }
                        className="checkbox checkbox-sm border-white/20"
                      />
                      Currently working here
                    </label>

                    {experienceItem.isCurrent && (
                      <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
                        Present
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Motion.section>

          <Motion.section
            whileHover={{ y: -2 }}
            className="space-y-3 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
          >
            <div className="mb-4">
              <h2 className="text-lg font-semibold">Social Links</h2>
              <p className="mt-1 text-sm text-gray-400">
                Add links that help others verify and explore your work.
              </p>
            </div>

            <IconInput
              label="GitHub URL"
              icon={<GithubOutlined />}
              value={profileData.github}
              onChange={(value) => handleFieldChange("github", value)}
              placeholder="https://github.com/username"
            />

            <IconInput
              label="LinkedIn URL"
              icon={<LinkedinOutlined />}
              value={profileData.linkedin}
              onChange={(value) => handleFieldChange("linkedin", value)}
              placeholder="https://linkedin.com/in/username"
            />

            <IconInput
              label="Portfolio URL"
              icon={<GlobalOutlined />}
              value={profileData.portfolio}
              onChange={(value) => handleFieldChange("portfolio", value)}
              placeholder="https://yourportfolio.com"
            />
          </Motion.section>
        </div>

        <div className="fixed inset-x-0 bottom-0 z-40 flex justify-center border-t border-white/10 bg-black/40 px-[var(--page-gutter)] pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-xl">
          <div className="flex w-full max-w-5xl justify-center gap-3">
            <Button variant="default" className="min-h-11 flex-1 sm:flex-none" onClick={() => navigate("/profile")}>
              Cancel
            </Button>

            <Button
              variant="accent"
              className="min-h-11 flex-1 bg-indigo-500 sm:flex-none"
              onClick={handleSave}
              loading={isSaving}
              disabled={isSaving}
            >
              Update Profile
            </Button>
          </div>
        </div>
      </div>

      <ImageCropModal
        image={rawImageForCrop}
        open={cropModalOpen}
        onClose={handleCropClose}
        onSave={handleCropSave}
        aspect={1}
        cropShape="round"
      />
    </>
  );
}

function formatDateForInput(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().split("T")[0];
}

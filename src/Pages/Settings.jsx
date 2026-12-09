import { useMemo, useState } from "react";
import {
    LockOutlined,
    DeleteOutlined,
    EyeInvisibleOutlined,
    EyeOutlined,
    ArrowLeftOutlined,
} from "@ant-design/icons";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import Button from "../Components/Common/Button";
import ConfirmModal from "../Components/Common/ConfirmationModal";
import Loader from "../Components/Common/Loader/Loader";
import { useToast } from "../ContextApi/Toastprovider";
import { updatePassword, deleteAccount } from "../api/profile";
import { useDispatch } from "react-redux";
import { removeUser } from "../Store/userSlice";
import PasswordField from "../Components/Common/Inputs/PasswordField";

const initialPasswordState = {
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
};

export default function Settings() {
    const navigate = useNavigate();
    const { addToast } = useToast();

    const [passwordData, setPasswordData] = useState(initialPasswordState);
    const [showPassword, setShowPassword] = useState({
        currentPassword: false,
        newPassword: false,
        confirmPassword: false,
    });

    const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
    const [isDeletingAccount, setIsDeletingAccount] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [deletePassword, setDeletePassword] = useState("");
    const [showDeletePassword, setShowDeletePassword] = useState(false);
    const dispatch = useDispatch()

    const passwordsMatch =
        passwordData.newPassword &&
        passwordData.confirmPassword &&
        passwordData.newPassword === passwordData.confirmPassword;

    const isPasswordValid = useMemo(() => {
        return (
            passwordData.currentPassword.trim() &&
            passwordData.newPassword.trim() &&
            passwordData.confirmPassword.trim() &&
            passwordsMatch &&
            passwordData.newPassword !== passwordData.currentPassword
        );
    }, [passwordData, passwordsMatch]);

    const handlePasswordChange = (key, value) => {
        setPasswordData((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const togglePasswordVisibility = (key) => {
        setShowPassword((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    const handleUpdatePassword = async (event) => {
        event.preventDefault();
        if (isUpdatingPassword) return;

        if (!isPasswordValid) {
            addToast({
                type: "error",
                message: "Please check your password inputs",
            });
            return;
        }

        setIsUpdatingPassword(true);
        try {
            const res = await updatePassword({
                oldPassword: passwordData.currentPassword,
                newPassword: passwordData.newPassword,
            });

            addToast({
                type: "success",
                message: res?.data?.message || "Password updated successfully",
            });

            setPasswordData(initialPasswordState);
        } catch (error) {
            addToast({
                type: "error",
                message:
                    error?.response?.data?.message ||
                    error?.message ||
                    "Failed to update password",
            });
        } finally {
            setIsUpdatingPassword(false);
        }
    };

    const handleDeleteAccount = async () => {
        if (!deletePassword || isDeletingAccount) return;

        setIsDeletingAccount(true);
        try {
            const res = await deleteAccount({ password: deletePassword });

            addToast({
                type: "success",
                message: res?.data?.message || "Account deleted successfully",
            });

            setIsDeleteModalOpen(false);
            dispatch(removeUser())


            navigate("/welcome");
        } catch (error) {
            addToast({
                type: "error",
                message:
                    error?.response?.data?.message ||
                    error?.message ||
                    "Failed to delete account",
            });
            setIsDeleteModalOpen(false);
        } finally {
            setIsDeletingAccount(false);
        }
    };

    return (
        <>
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black px-4 py-10 text-white">
                <div className="mx-auto max-w-4xl space-y-6">
                    <div className="flex items-center justify-between">
                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 transition hover:border-white/20 hover:text-white"
                        >
                            <ArrowLeftOutlined />
                            Settings
                        </button>


                    </div>

                    <motion.div
                        whileHover={{ y: -2 }}
                        className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg"
                    >
                        <div className="mb-6 flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-400">
                                <LockOutlined />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold">Update Password</h2>
                                <p className="text-sm text-gray-400">
                                    Keep your account secure by using a strong password.
                                </p>
                            </div>
                        </div>

                        <form onSubmit={handleUpdatePassword} className="space-y-4">
                            <PasswordField
                                label="Current Password"
                                value={passwordData.currentPassword}
                                onChange={(value) =>
                                    handlePasswordChange("currentPassword", value)
                                }
                                visible={showPassword.currentPassword}
                                onToggle={() => togglePasswordVisibility("currentPassword")}
                            />

                            <PasswordField
                                label="New Password"
                                value={passwordData.newPassword}
                                onChange={(value) => handlePasswordChange("newPassword", value)}
                                visible={showPassword.newPassword}
                                onToggle={() => togglePasswordVisibility("newPassword")}
                            />

                            <PasswordField
                                label="Confirm New Password"
                                value={passwordData.confirmPassword}
                                onChange={(value) =>
                                    handlePasswordChange("confirmPassword", value)
                                }
                                visible={showPassword.confirmPassword}
                                onToggle={() => togglePasswordVisibility("confirmPassword")}
                            />

                            <div className="space-y-1 text-sm">
                                {!passwordsMatch &&
                                    passwordData.confirmPassword.trim().length > 0 && (
                                        <p className="text-red-400">Passwords do not match</p>
                                    )}

                                {passwordData.newPassword &&
                                    passwordData.newPassword.length < 6 && (
                                        <p className="text-yellow-400">
                                            New password must be at least 6 characters
                                        </p>
                                    )}

                                {passwordData.currentPassword &&
                                    passwordData.newPassword &&
                                    passwordData.currentPassword === passwordData.newPassword && (
                                        <p className="text-yellow-400">
                                            New password must be different from current password
                                        </p>
                                    )}
                            </div>

                            <div className="pt-2">
                                <Button
                                    type="submit"
                                    variant="accent"
                                    className="bg-indigo-500"
                                    disabled={isUpdatingPassword || !isPasswordValid}
                                >
                                    {isUpdatingPassword ? (
                                        <Loader type="button" text="Updating..." />
                                    ) : (
                                        "Update Password"
                                    )}
                                </Button>
                            </div>
                        </form>
                    </motion.div>

                    <motion.div
                        whileHover={{ y: -2 }}
                        className="rounded-3xl border border-red-500/20 bg-red-500/5 p-6 backdrop-blur-lg"
                    >
                        <div className="mb-6 flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-500/15 text-red-400">
                                <DeleteOutlined />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-red-400">
                                    Danger Zone
                                </h2>
                                <p className="text-sm text-gray-400">
                                    Permanently delete your account and all associated data.
                                </p>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                            <p className="mb-4 text-sm text-gray-300">
                                Deleting your account is irreversible. Your profile, connections,
                                and related data will be removed permanently.
                            </p>

                            <PasswordField
                                label="Enter Current Password"
                                value={deletePassword}
                                onChange={setDeletePassword}
                                visible={showDeletePassword}
                                onToggle={() => setShowDeletePassword((prev) => !prev)}
                            />

                            <div className="mt-4">
                                <Button
                                    variant="error"
                                    onClick={() => setIsDeleteModalOpen(true)}
                                    disabled={!deletePassword.trim() || isDeletingAccount}
                                >
                                    {isDeletingAccount ? (
                                        <Loader type="button" text="Deleting..." />
                                    ) : (
                                        "Delete Account"
                                    )}
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <ConfirmModal
                isOpen={isDeleteModalOpen}
                title="Delete Account?"
                message="This action cannot be undone. Are you sure you want to permanently delete your account?"
                confirmText="Delete"
                cancelText="Cancel"
                onConfirm={handleDeleteAccount}
                onCancel={() => {
                    if (!isDeletingAccount) {
                        setIsDeleteModalOpen(false);
                    }
                }}
                loading={isDeletingAccount}
            />
        </>
    );
}


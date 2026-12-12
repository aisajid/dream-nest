
import { useContext } from "react";
import AuthContext from "../../Provider/AuthContext";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { ToastContainer, toast } from "react-toastify";
import { Helmet } from "react-helmet-async";

const UpdateProfile = () => {

    const {
        user,
        handleProfileUpdate,
        handleUpdateEmail,
        handleUpdatePassWord,
        handleReauthenticate
    } = useContext(AuthContext);

    // Check Email/Password Provider
    const isPasswordUser = user?.providerData?.some(
        provider => provider.providerId === "password"
    );

    // Zod Schema
    const formSchema = z.object({

        name: z.string()
            .min(3, "Minimum 3 characters")
            .max(20, "Maximum 20 characters"),

        photoURL: z.string()
            .url("Please provide a valid URL"),

        email: z.string()
            .min(1, "Email is required")
            .email("Invalid email"),

        currentPassword: z.string().optional(),

        newPassword: z.string().optional()

    })

        // New Password Validation
        .refine((data) => {
            if (!data.newPassword) return true;
            return data.newPassword.length >= 6;
        }, {
            message: "Password must be at least 6 characters",
            path: ["newPassword"]
        })

        .refine((data) => {
            if (!data.newPassword) return true;
            return data.newPassword.length <= 32;
        }, {
            message: "Password must be maximum 32 characters",
            path: ["newPassword"]
        })

        .refine((data) => {
            if (!data.newPassword) return true;
            return /[A-Z]/.test(data.newPassword);
        }, {
            message: "Must contain an uppercase letter",
            path: ["newPassword"]
        })

        .refine((data) => {
            if (!data.newPassword) return true;
            return /[a-z]/.test(data.newPassword);
        }, {
            message: "Must contain a lowercase letter",
            path: ["newPassword"]
        })

        .refine((data) => {
            if (!data.newPassword) return true;
            return data.newPassword !== data.currentPassword;
        }, {
            message: "New password must be different from current password",
            path: ["newPassword"]
        })

        // Current Password Required When Needed
        .refine((data) => {

            if (!isPasswordUser) return true;

            const emailChanged = data.email !== user.email;
            const passwordChanged = Boolean(data.newPassword);

            if (emailChanged || passwordChanged) {
                return Boolean(data.currentPassword);
            }

            return true;

        }, {
            message: "Current password is required",
            path: ["currentPassword"]
        });

    // React Hook Form
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({

        resolver: zodResolver(formSchema),

        defaultValues: {
            name: user?.displayName || "",
            photoURL: user?.photoURL || "",
            email: user?.email || "",
            currentPassword: "",
            newPassword: ""
        }

    });

    // Submit Function
    const submitForm = async (data) => {

        try {

            const emailChanged = data.email !== user.email;

            const passwordChanged = Boolean(data.newPassword);

            const profileChanged =
                data.name !== user.displayName ||
                data.photoURL !== user.photoURL;

            // Social Provider: Email update disabled for now
            if (!isPasswordUser && emailChanged) {
                toast.error(
                    "Email update is not available for social login users."
                );
                return;
            }

            // Re-authentication
            if (isPasswordUser && (emailChanged || passwordChanged)) {

                await handleReauthenticate(data.currentPassword);

            }

            // Update Name and Photo
            if (profileChanged) {

                await handleProfileUpdate(
                    data.name,
                    data.photoURL
                );

            }

            // Update Email
            if (emailChanged) {

                await handleUpdateEmail(data.email);

            }

            // Update Password
            if (isPasswordUser && passwordChanged) {

                await handleUpdatePassWord(data.newPassword);

            }

            toast.success("Profile Updated Successfully!");

        }

        catch (error) {

            console.error("Update Error:", error.code, error.message);

            if (
                error.code === "auth/wrong-password" ||
                error.code === "auth/invalid-credential"
            ) {

                toast.error("Your current password is incorrect.");

            }

            else if (error.code === "auth/requires-recent-login") {

                toast.error("Please login again to update your profile.");

            }

            else if (error.code === "auth/email-already-in-use") {

                toast.error("This email is already in use.");

            }

            else if (error.code === "auth/invalid-email") {

                toast.error("Please provide a valid email.");

            }

            else if (error.code === "auth/weak-password") {

                toast.error("Your new password is too weak.");

            }

            else {

                toast.error(error.message || "Something went wrong.");

            }

        }

    };

    // Loading State
    if (!user) {
        return <p>Loading profile...</p>;
    }

    return (

        <div className="px-7 md:px-0 md:max-w-2xl mx-auto">
            <Helmet>
                <title>Dream Nest | Profile Update</title>
            </Helmet>

            <form
                className="space-y-6 my-16"
                onSubmit={handleSubmit(
                    submitForm,
                    (errors) => console.log("Validation Errors:", errors)
                )}
            >

                {/* Name */}
                <div>

                    <label
                        htmlFor="name"
                        className="font-bold text-textBrand"
                    >
                        Name:
                    </label>

                    <input
                        type="text"
                        id="name"
                        className="outline-hidden border-b-2 border-textBrandLight w-full text-black p-3"
                        {...register("name")}
                    />

                    {errors.name && (
                        <p className="text-red-600 text-sm">
                            {errors.name.message}
                        </p>
                    )}

                </div>

                {/* Photo URL */}
                <div>

                    <label
                        htmlFor="photoURL"
                        className="font-bold text-textBrand"
                    >
                        Photo URL:
                    </label>

                    <input
                        type="text"
                        id="photoURL"
                        className="outline-hidden border-b-2 border-textBrandLight w-full text-black p-3"
                        {...register("photoURL")}
                    />

                    {errors.photoURL && (
                        <p className="text-red-600 text-sm">
                            {errors.photoURL.message}
                        </p>
                    )}

                </div>

                {/* Email */}
                <div>

                    <label
                        htmlFor="email"
                        className="font-bold text-textBrand"
                    >
                        Email:
                    </label>

                    <input
                        type="email"
                        id="email"
                        disabled={!isPasswordUser}
                        className="outline-hidden border-b-2 border-textBrandLight w-full text-black p-3 disabled:opacity-50"
                        {...register("email")}
                    />

                    {errors.email && (
                        <p className="text-red-600 text-sm">
                            {errors.email.message}
                        </p>
                    )}

                    {!isPasswordUser && (
                        <p className="text-sm text-gray-500">
                            Email cannot be changed using social login.
                        </p>
                    )}

                </div>

                {/* Password Fields */}
                {isPasswordUser && (

                    <>
                        <div>
                            <label
                                htmlFor="currentPassword"
                                className="font-bold text-textBrand">
                                Current Password:
                            </label>
                            <input
                                type="password"
                                id="currentPassword"
                                className="outline-hidden border-b-2 border-textBrandLight w-full text-black p-3"
                                {...register("currentPassword")}
                            />
                            {errors.currentPassword && (
                                <p className="text-red-600 text-sm">
                                    {errors.currentPassword.message}
                                </p>
                            )}

                        </div>
                        <div>
                            <label
                                htmlFor="newPassword"
                                className="font-bold text-textBrand">
                                New Password:
                            </label>

                            <input
                                type="password"
                                id="newPassword"
                                className="outline-hidden border-b-2 border-textBrandLight w-full text-black p-3"
                                {...register("newPassword")} />

                            {errors.newPassword && (
                                <p className="text-red-600 text-sm">
                                    {errors.newPassword.message}
                                </p>
                            )}

                        </div>

                    </>

                )}

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-btnLogin w-full text-black font-medium p-3 md:p-4 mb-4 rounded-md disabled:opacity-50"
                >

                    {isSubmitting ? "Updating..." : "Update Profile"}

                </button>

            </form>

            <ToastContainer />

        </div>

    );

};

export default UpdateProfile;

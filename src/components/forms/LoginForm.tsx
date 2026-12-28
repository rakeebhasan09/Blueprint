"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Building2, Eye, EyeOff, X, AlertTriangle } from "lucide-react";
import { Button } from "../ui/button";
import { useForm } from "react-hook-form";
import SocialLogin from "../shared/SocialLogin/SocialLogin";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import Swal from "sweetalert2";

type LoginFormData = {
    email: string;
    password: string;
};

type DemoType = "user" | "admin" | null;

// Demo Credentials
const demoCredentials = {
    user: {
        email: "amidemouser@gmail.com",
        password: "AmiDemoUser@27",
    },
    admin: {
        email: "amiadmin@gmail.com",
        password: "AmiAdmin@26",
    },
};

const LoginForm = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [activeDemo, setActiveDemo] = useState<DemoType>(null);

    const params = useSearchParams();

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<LoginFormData>({
        defaultValues: {
            email: "",
            password: "",
        },
    });

    // Normal Login
    const handleLoginForm = async (data: LoginFormData) => {
        try {
            setLoading(true);

            const result = await signIn("credentials", {
                email: data.email,
                password: data.password,
                redirect: false,
            });

            if (result?.ok) {
                await Swal.fire({
                    title: "Login Successful",
                    text: "You have been logged in successfully.",
                    icon: "success",
                });

                window.location.href = params.get("callbackUrl") || "/";
            } else {
                await Swal.fire({
                    title: "Login Failed",
                    text: "Invalid email or password.",
                    icon: "error",
                });
            }
        } catch {
            await Swal.fire({
                title: "Something went wrong!",
                text: "Please try again later.",
                icon: "error",
            });
        } finally {
            setLoading(false);
        }
    };

    // Demo Modal Content
    const demoContent = {
        user: {
            title: "User Demo Account",
            description:
                "You are about to access the application as a demo user.",
            warnings: [
                "This account is provided for demonstration purposes only.",
                "Do not change the account password or personal information.",
                "Do not share sensitive or personal information.",
                "Your actions may be visible to other demo users.",
                "Some features may be limited.",
            ],
        },

        admin: {
            title: "Admin Demo Account",
            description:
                "You are about to access the application with administrator privileges.",
            warnings: [
                "This account is provided for demonstration purposes only.",
                "Do not change the account password or personal information.",
                "Do not delete or modify existing data.",
                "Do not change user roles or permissions.",
                "Use administrator privileges responsibly.",
            ],
        },
    };

    const selectedDemo = activeDemo ? demoContent[activeDemo] : null;

    // Auto Fill Demo Credentials
    const handleDemoConfirm = () => {
        if (!activeDemo) return;

        const credentials = demoCredentials[activeDemo];

        setValue("email", credentials.email, {
            shouldValidate: true,
            shouldDirty: true,
        });

        setValue("password", credentials.password, {
            shouldValidate: true,
            shouldDirty: true,
        });

        setActiveDemo(null);
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                {/* Header */}
                <div className="text-center mb-8">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 mb-6"
                    >
                        <Building2 className="h-8 w-8 text-primary" />

                        <span className="font-display text-2xl font-bold text-foreground">
                            Blueprint
                        </span>
                    </Link>

                    <h1 className="font-display text-2xl font-bold text-foreground">
                        Welcome Back
                    </h1>

                    <p className="text-sm text-muted-foreground mt-1">
                        Sign in to your account
                    </p>
                </div>

                {/* Login Card */}
                <div className="p-8 rounded-2xl bg-card shadow-card border border-border/50">
                    <form
                        onSubmit={handleSubmit(handleLoginForm)}
                        className="space-y-4"
                    >
                        {/* Email */}
                        <div>
                            <label className="text-sm font-medium text-foreground mb-1.5 block">
                                Email
                            </label>

                            <input
                                type="email"
                                className="w-full h-11 px-4 rounded-xl border bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-primary"
                                placeholder="john@example.com"
                                {...register("email", {
                                    required: "Email is required!",
                                })}
                            />

                            {errors.email && (
                                <p className="text-xs text-destructive mt-1">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="text-sm font-medium text-foreground mb-1.5 block">
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    className="w-full h-11 px-4 pr-11 rounded-xl border bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="********"
                                    {...register("password", {
                                        required: "Password is required!",
                                    })}
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            </div>

                            {errors.password && (
                                <p className="text-xs text-destructive mt-1">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Login Button */}
                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-xl h-11"
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                                    Signing in...
                                </span>
                            ) : (
                                "Sign In"
                            )}
                        </Button>
                    </form>

                    {/* Social Login */}
                    <div className="mt-6">
                        <div className="relative mb-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-border" />
                            </div>

                            <div className="relative flex justify-center">
                                <span className="bg-card px-3 text-xs text-muted-foreground">
                                    Or continue with
                                </span>
                            </div>
                        </div>

                        <SocialLogin />

                        {/* Demo Buttons */}
                        <div className="grid grid-cols-2 gap-3 mt-5">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setActiveDemo("user")}
                                className="rounded-xl h-11 text-sm border-secondary text-secondary hover:bg-secondary/10"
                            >
                                User Demo
                            </Button>

                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setActiveDemo("admin")}
                                className="rounded-xl h-11 text-sm border-accent text-accent hover:bg-accent/10"
                            >
                                Admin Demo
                            </Button>
                        </div>
                    </div>

                    {/* Register Link */}
                    <p className="text-center text-sm text-muted-foreground mt-6">
                        Don&apos;t have an account?{" "}
                        <Link
                            href="/register"
                            className="text-primary font-medium hover:underline"
                        >
                            Sign Up
                        </Link>
                    </p>
                </div>
            </motion.div>

            {/* Demo Warning Modal */}
            <AnimatePresence>
                {activeDemo && selectedDemo && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setActiveDemo(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                    >
                        <motion.div
                            initial={{
                                opacity: 0,
                                scale: 0.95,
                                y: 20,
                            }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                                y: 0,
                            }}
                            exit={{
                                opacity: 0,
                                scale: 0.95,
                                y: 20,
                            }}
                            transition={{ duration: 0.2 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-md rounded-2xl bg-card border border-border p-6 shadow-2xl"
                        >
                            {/* Modal Header */}
                            <div className="flex items-center justify-between mb-5">
                                <div className="flex items-center gap-3">
                                    <div className="h-11 w-11 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                                        <AlertTriangle className="h-6 w-6 text-yellow-500" />
                                    </div>

                                    <div>
                                        <h2 className="text-lg font-bold text-foreground">
                                            {selectedDemo.title}
                                        </h2>

                                        <p className="text-xs text-muted-foreground">
                                            Demo Account Information
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setActiveDemo(null)}
                                    className="p-2 rounded-lg text-muted-foreground hover:bg-muted"
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            </div>

                            {/* Warning Box */}
                            <div className="rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-4 mb-5">
                                <h3 className="text-sm font-semibold text-yellow-600 mb-3">
                                    Important Warning
                                </h3>

                                <ul className="space-y-2">
                                    {selectedDemo.warnings.map(
                                        (warning, index) => (
                                            <li
                                                key={index}
                                                className="flex gap-2 text-sm text-muted-foreground"
                                            >
                                                <span className="text-yellow-500">
                                                    •
                                                </span>

                                                <span>{warning}</span>
                                            </li>
                                        ),
                                    )}
                                </ul>
                            </div>

                            <p className="text-sm text-muted-foreground mb-6">
                                {selectedDemo.description} Please use this
                                account responsibly.
                            </p>

                            {/* Modal Actions */}
                            <div className="flex gap-3">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setActiveDemo(null)}
                                    className="flex-1 rounded-xl"
                                >
                                    Cancel
                                </Button>

                                <Button
                                    type="button"
                                    onClick={handleDemoConfirm}
                                    className="flex-1 rounded-xl"
                                >
                                    I Understand
                                </Button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default LoginForm;

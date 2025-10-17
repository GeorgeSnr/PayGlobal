// app/open-account/page.tsx
"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

// Define the form schema with zod
const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

// Animation variants for the container
const containerVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      when: "beforeChildren",
      staggerChildren: 0.2,
    },
  },
};

// Animation variants for form elements
const inputVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

// Animation variants for the button
const buttonVariants: Variants = {
  hover: { scale: 1.05, transition: { duration: 0.2 } },
  tap: { scale: 0.95 },
};

export default function OpenAccount() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: { name: string; email: string; password: string }) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Mock delay
      console.log("Form submitted:", data);
      alert("Account created successfully!");
    } catch (err) {
      alert("Failed to create account. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-md w-full space-y-8 bg-white p-8 rounded-3xl shadow-lg"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="text-center" variants={inputVariants}>
          <h2 className="text-3xl font-extrabold text-gray-900">
            Open Your Gopay Account
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Join Gopay to experience seamless digital banking.
          </p>
        </motion.div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
          <div className="space-y-4">
            {/* Name Input */}
            <motion.div variants={inputVariants}>
              <label htmlFor="name" className="sr-only">
                Full Name
              </label>
              <input
                id="name"
                {...register("name")}
                type="text"
                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 rounded-xl placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Full Name"
              />
              {errors.name && (
                <motion.p
                  className="mt-1 text-sm text-red-500"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {errors.name.message}
                </motion.p>
              )}
            </motion.div>

            {/* Email Input */}
            <motion.div variants={inputVariants}>
              <label htmlFor="email" className="sr-only">
                Email Address
              </label>
              <input
                id="email"
                {...register("email")}
                type="email"
                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 rounded-xl placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Email Address"
              />
              {errors.email && (
                <motion.p
                  className="mt-1 text-sm text-red-500"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {errors.email.message}
                </motion.p>
              )}
            </motion.div>

            {/* Password Input */}
            <motion.div variants={inputVariants}>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                {...register("password")}
                type="password"
                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 rounded-xl placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Password"
              />
              {errors.password && (
                <motion.p
                  className="mt-1 text-sm text-red-500"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {errors.password.message}
                </motion.p>
              )}
            </motion.div>
          </div>

          <motion.div className="flex items-center justify-between" variants={inputVariants}>
            <div className="text-sm">
              <Link
                href="/login"
                className="font-medium text-indigo-600 hover:text-indigo-500"
              >
                Already have an account? Sign in
              </Link>
            </div>
          </motion.div>

          <motion.div variants={inputVariants}>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl text-sm font-medium text-white bg-[#0d3b2b] hover:bg-[#0d3b2b]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
            >
              <motion.span
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                {isSubmitting ? "Creating Account..." : "Create Account"}
              </motion.span>
            </button>
          </motion.div>
        </form>

        <motion.div className="text-center" variants={inputVariants}>
          <Link
            href="/"
            className="text-sm text-indigo-600 hover:text-indigo-500"
          >
            Back to Home
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
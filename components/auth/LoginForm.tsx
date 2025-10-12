"use client";

import Link from "next/link";
import { FiExternalLink, FiEye, FiEyeOff } from "react-icons/fi";
import { FaFacebookF, FaGoogle } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useState } from "react";
import { LoginFormType, loginSchema } from "@/schemas/auth-schemas";

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormType>({
    resolver: zodResolver(loginSchema),
  });

  const [showPassword, setShowPassword] = useState(false);

  // Handle form submission
  const onSubmit = (data: LoginFormType) => {
    console.log("Login Data:", data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white w-full px-6 py-6 sm:p-8 md:p-10 lg:px-12 lg:py-20 shadow-md rounded-lg"
    >
      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-5">
        Welcome back
      </h2>
      <p className="mt-2 text-sm sm:text-base text-gray-600">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="text-blue-600 hover:underline">
          Sign up for free
        </Link>
      </p>
      <div className="mt-6 mb-2 relative">
        <input
          type="email"
          id="login-email"
          placeholder=" " // 👈 important: blank placeholder enables :placeholder-shown
          className={`peer w-full px-4 py-5 sm:py-6 border-2 rounded-lg bg-white focus:outline-none focus:ring-1
      ${errors.email ? "border-red-500" : "border-gray-300"}`}
          {...register("email")}
          autoComplete="email"
        />
        <label
          htmlFor="login-email"
          className="
      absolute left-4 text-gray-500 bg-white px-1
      transition-all duration-200 pointer-events-none

      // default (when empty)
      top-1/2 -translate-y-1/2 text-base

      // on focus
      peer-focus:top-2 peer-focus:-translate-y-0 peer-focus:text-sm peer-focus:text-blue-600 peer-focus:font-semibold

      // when has value (i.e., NOT placeholder-shown)
      peer-[&:not(:placeholder-shown)]:top-2
      peer-[&:not(:placeholder-shown)]:-translate-y-0
      peer-[&:not(:placeholder-shown)]:text-sm
      peer-[&:not(:placeholder-shown)]:text-blue-600
      peer-[&:not(:placeholder-shown)]:font-semibold
    "
        >
          Email
        </label>
      </div>{" "}
      {errors.email && (
        <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
      )}
      {/* Password with floating label + show/hide */}
      <div className="mt-4 relative">
        <input
          type={showPassword ? "text" : "password"}
          id="login-password"
          placeholder=" " // 👈 same trick here
          className={`peer w-full pr-12 px-4 py-5 sm:py-6 border-2 rounded-lg bg-white focus:outline-none focus:ring-1
      ${errors.password ? "border-red-500" : "border-gray-300"}`}
          {...register("password")}
          autoComplete="current-password"
        />
        <label
          htmlFor="login-password"
          className="
      absolute left-4 text-gray-500 bg-white px-1
      transition-all duration-200 pointer-events-none

      // default (when empty)
      top-1/2 -translate-y-1/2 text-base

      // on focus
      peer-focus:top-2 peer-focus:-translate-y-0 peer-focus:text-sm peer-focus:text-blue-600 peer-focus:font-semibold

      // when has value (i.e., NOT placeholder-shown)
      peer-[&:not(:placeholder-shown)]:top-2
      peer-[&:not(:placeholder-shown)]:-translate-y-0
      peer-[&:not(:placeholder-shown)]:text-sm
      peer-[&:not(:placeholder-shown)]:text-blue-600
      peer-[&:not(:placeholder-shown)]:font-semibold
    "
        >
          Password
        </label>

        {/* Eye Icon */}
        <button
          type="button"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
          onClick={() => setShowPassword((prev) => !prev)}
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
        </button>
      </div>
      {errors.password && (
        <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
      )}
      <p className="pt-6 text-sm text-blue-600 cursor-pointer hover:underline">
        Forgot your password?
      </p>
      {/* Submit */}
      <button
        type="submit"
        className="w-full mt-6 bg-[#3554d1] text-white py-4 sm:py-5 rounded-lg hover:bg-black transition"
      >
        <span className="flex justify-center items-center gap-2">
          Sign In <FiExternalLink />
        </span>
      </button>
      {/* Social Login */}
      <p className="text-center my-8  font-light">or sign in with</p>
      <div className=" flex flex-col md:flex-row gap-3">
        <button
          type="button"
          className="flex-1 flex items-center justify-center gap-3 border border-gray-300 py-3 rounded-lg hover:bg-gray-100 transition"
        >
          <FaFacebookF className="text-[#1877F2]" />
          <span className="text-lg text-gray-700">Facebook</span>
        </button>

        <button
          type="button"
          className="flex-1 flex items-center justify-center gap-3 border border-red-400 py-3 rounded-lg hover:bg-red-50 transition"
        >
          <FaGoogle className="text-[#DB4437]" />
          <span className="text-lg text-gray-700">Google</span>
        </button>
      </div>
      <p className="mt-6  text-center font-light">
        By creating an account, you agree to our{" "}
        <Link href="#" className="text-blue-600 hover:underline">
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link href="#" className="text-blue-600 hover:underline">
          Privacy Statement
        </Link>
        .
      </p>
    </form>
  );
};

export default LoginForm;

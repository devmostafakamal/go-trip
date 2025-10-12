"use client";

import Link from "next/link";
import { FaApple } from "react-icons/fa6";
import { FiArrowUpRight, FiEye, FiEyeOff } from "react-icons/fi";
import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { SignUpFormData, signUpSchema } from "@/schemas/auth-schemas";

const SignUpForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const onSubmit = (data: SignUpFormData) => {
    console.log("Form Submitted ", data);
    // TODO: send data to backend
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full bg-white shadow-md rounded-lg p-8 sm:p-12"
    >
      {/* Header */}
      <h1 className="text-2xl font-semibold text-gray-800">Sign Up</h1>
      <p className="mt-2 text-lg text-gray-600">
        Already have an account?{" "}
        <Link href="/login" className="text-blue-600 hover:underline">
          Log in
        </Link>
      </p>

      {/* First Name with floating label */}
      <div className="mt-6 relative">
        <input
          type="text"
          id="signup-firstName"
          placeholder=" "
          className={`peer w-full px-6 py-4 text-lg border rounded-lg bg-white focus:outline-none focus:ring-2 ${
            errors.firstName ? "border-red-500" : "border-gray-300"
          }`}
          {...register("firstName")}
          autoComplete="given-name"
        />
        <label
          htmlFor="signup-firstName"
          className="absolute left-6 text-gray-500 bg-white px-1 transition-all duration-200 pointer-events-none top-1/2 -translate-y-1/2 text-base peer-focus:top-2 peer-focus:-translate-y-0 peer-focus:text-sm peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:-translate-y-0 peer-[&:not(:placeholder-shown)]:text-sm"
        >
          First Name
        </label>
        {errors.firstName && (
          <p className="text-red-500 text-sm mt-1">
            {errors.firstName.message}
          </p>
        )}
      </div>
      {/* Last Name with floating label */}
      <div className="mt-4 relative">
        <input
          type="text"
          id="signup-lastName"
          placeholder=" "
          className={`peer w-full px-6 py-4 text-lg border rounded-lg bg-white focus:outline-none focus:ring-2 ${
            errors.lastName ? "border-red-500" : "border-gray-300"
          }`}
          {...register("lastName")}
          autoComplete="family-name"
        />
        <label
          htmlFor="signup-lastName"
          className="absolute left-6 text-gray-500 bg-white px-1 transition-all duration-200 pointer-events-none top-1/2 -translate-y-1/2 text-base peer-focus:top-2 peer-focus:-translate-y-0 peer-focus:text-sm peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:-translate-y-0 peer-[&:not(:placeholder-shown)]:text-sm"
        >
          Last Name
        </label>
        {errors.lastName && (
          <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>
        )}
      </div>

      {/* Email with floating label */}
      <div className="mt-4 relative">
        <input
          type="email"
          id="signup-email"
          placeholder=" "
          className={`peer w-full px-6 py-4 text-lg border rounded-lg bg-white focus:outline-none focus:ring-2 ${
            errors.email ? "border-red-500" : "border-gray-300"
          }`}
          {...register("email")}
          autoComplete="email"
        />
        <label
          htmlFor="signup-email"
          className="absolute left-6 text-gray-500 bg-white px-1 transition-all duration-200 pointer-events-none top-1/2 -translate-y-1/2 text-base peer-focus:top-2 peer-focus:-translate-y-0 peer-focus:text-sm peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:-translate-y-0 peer-[&:not(:placeholder-shown)]:text-sm"
        >
          Email
        </label>
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      {/* Password with floating label */}
      <div className="mt-4 relative">
        <input
          type={showPassword ? "text" : "password"}
          id="signup-password"
          placeholder=" "
          className={`peer w-full pr-12 px-6 py-4 text-lg border rounded-lg bg-white focus:outline-none focus:ring-2 ${
            errors.password ? "border-red-500" : "border-gray-300"
          }`}
          {...register("password")}
          autoComplete="new-password"
        />
        <label
          htmlFor="signup-password"
          className="absolute left-6 text-gray-500 bg-white px-1 transition-all duration-200 pointer-events-none top-1/2 -translate-y-1/2 text-base peer-focus:top-2 peer-focus:-translate-y-0 peer-focus:text-sm peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:-translate-y-0 peer-[&:not(:placeholder-shown)]:text-sm"
        >
          Password
        </label>
        <button
          type="button"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
          onClick={() => setShowPassword((prev) => !prev)}
        >
          {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
        </button>
        {errors.password && (
          <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
        )}
      </div>

      {/* Confirm Password with floating label */}
      <div className="mt-4 relative">
        <input
          type={showConfirmPassword ? "text" : "password"}
          id="signup-confirmPassword"
          placeholder=" "
          className={`peer w-full pr-12 px-6 py-4 text-lg border rounded-lg bg-white focus:outline-none focus:ring-2 ${
            errors.confirmPassword ? "border-red-500" : "border-gray-300"
          }`}
          {...register("confirmPassword")}
          autoComplete="new-password"
        />
        <label
          htmlFor="signup-confirmPassword"
          className="absolute left-6 text-gray-500 bg-white px-1 transition-all duration-200 pointer-events-none top-1/2 -translate-y-1/2 text-base peer-focus:top-2 peer-focus:-translate-y-0 peer-focus:text-sm peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:-translate-y-0 peer-[&:not(:placeholder-shown)]:text-sm"
        >
          Confirm Password
        </label>
        <button
          type="button"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
          onClick={() => setShowConfirmPassword((prev) => !prev)}
        >
          {showConfirmPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
        </button>
        {errors.confirmPassword && (
          <p className="text-red-500  text-sm mt-1">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      {/* Checkbox */}
      <label className="flex items-start space-x-2 cursor-pointer mt-6">
        <input
          type="checkbox"
          className="h-5 w-5 accent-blue-600 rounded-sm border border-gray-300"
          {...register("promo")}
        />
        <span className="text-sm text-gray-600 leading-5">
          Email me exclusive promotions. I can opt out later as stated in the
          Privacy Policy.
        </span>
      </label>

      {/* Submit Button */}
      <button
        type="submit"
        className="mt-6 w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-gray-800 transition flex items-center justify-center space-x-2"
      >
        <span className="font-medium">Sign Up</span>
        <FiArrowUpRight className="text-xl" />
      </button>

      {/* Divider */}
      <div className="my-8 flex justify-center font-light">
        <span className="mx-2  text-lg">or sign in with</span>
      </div>

      {/* Social Login */}
      <div className="flex space-x-6">
        <button className="flex-1 flex items-center justify-center border border-blue-600 text-blue-600 py-4 rounded-lg hover:bg-blue-600 hover:text-white transition">
          <FaApple className="text-lg" />
          <span className="ml-2 font-medium">Facebook</span>
        </button>

        <button className="flex-1 flex items-center justify-center border border-red-500 text-red-500 py-4 rounded-lg hover:bg-red-500 hover:text-white transition">
          <FaApple className="text-lg" />
          <span className="ml-2 font-medium">Google</span>
        </button>
      </div>

      <p className="px-7 pt-6 text-center leading-relaxed font-light">
        By creating an account, you agree to our Terms of Service and Privacy
        Statement.
      </p>
    </form>
  );
};

export default SignUpForm;

"use client";

import Link from "next/link";
import Image from "next/image";

const LoginPage = () => {
  return (
    <div className="grid min-h-svh">
      <div className="flex flex-col justify-center items-center relative w-full max-w-full">
        <div className="absolute top-[40px] left-[40px] max-[767px]:left-1/2 max-[767px]:-translate-x-1/2">
          <Link href="/" title="Helpsite">
            <Image
              src="/images/logos/helpsite-logo.svg"
              alt="Logo"
              width={94}
              height={24}
            />
          </Link>
        </div>

        <div className="w-full max-w-sm text-center">
          <p className="mb-3">📨</p>
          <p className="text-xl font-semibold text-gray-900">
            Check Your Email
          </p>
          <p className="text-sm text-gray-500 mt-2">
            We've sent you a confirmation email. Please check your inbox and
            click the confirmation link to activate your account.
          </p>

          <p className="text-sm mt-6">
            <Link
              href="/"
              className="w-full bg-blue-500 text-white py-2 rounded-md flex justify-center items-center hover:bg-blue-600 transition-colors"
            >
              Return to Home Page
            </Link>
          </p>
        </div>

        <p className="grid justify-center text-center mt-5 space-y-5">
          <Link
            href="/"
            className="text-[#3B82F6] text-sm leading-5 font-medium font-sans"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="text-[#3B82F6] text-sm leading-5 font-medium font-sans"
          >
            Sign up
          </Link>
          <Link
            href="/forgot_password"
            className="text-[#3B82F6] text-sm leading-5 font-medium font-sans"
          >
            Forgot your password?
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;

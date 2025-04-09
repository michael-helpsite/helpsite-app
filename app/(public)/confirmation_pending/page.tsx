"use client";

import Link from "next/link";
import Image from "next/image";

const LoginPage = () => {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[1fr_475px]">
      {/* Left Section */}
      <div className="flex flex-col justify-center items-center relative w-full px-6">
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
          <p className="text-xl font-semibold text-gray-900">
            Check Your Email
          </p>
          <p className="text-sm text-gray-500 mt-2">
            We've sent you a confirmation email. Please check your inbox and
            click the confirmation link to activate your account.
          </p>

          <p className="text-sm mt-6">
            <Link href="/" className="text-link-blue">
              Homepage
            </Link>
          </p>
        </div>
      </div>

      {/* Right Image Section */}
      <div className="relative hidden lg:block h-full w-full ml-auto">
        <Image
          src="/images/sections/login-cover.svg"
          alt="Login Cover"
          fill
          className="absolute inset-0 object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  );
};

export default LoginPage;

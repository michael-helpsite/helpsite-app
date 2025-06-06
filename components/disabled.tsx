"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Disabled() {
  return (
    <div className="bg-white min-h-screen flex flex-col">
      <header className="container mx-auto pt-10">
        <div className="flex justify-center lg:justify-start items-center">
          <Image
            src="/images/logos/helpsite-logo.svg"
            alt="HelpSite"
            width={94}
            height={24}
            priority
          />
        </div>
      </header>

      <main className="container mx-auto px-4 lg:px-0 flex flex-1 flex-col lg:flex-row items-center justify-between py-12 gap-8">
        <div className="flex flex-col items-start text-left max-w-xl space-y-4">
          <p className="text-[24px] leading-[32px] font-normal text-[color:var(--HelpSite-foreground,#18181B)] mb-3">
            Your account has been flagged for suspicious activity and has been
            disabled. If this is a mistake, please contact support.
          </p>
          <Link href="https://help.helpsite.com/contact" title="Contact Us">
            <Button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md flex justify-center items-center transition-colors">
              Contact Us
            </Button>
          </Link>
        </div>

        <div className="flex justify-center items-center">
          <Image
            src="/images/sections/error-cat.png"
            alt="Cat"
            width={480}
            height={480}
            className="max-w-full h-auto aspect-square object-contain"
            priority
          />
        </div>
      </main>
    </div>
  );
}

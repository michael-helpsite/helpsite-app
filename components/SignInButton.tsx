"use client";

import { signIn, signOut, useSession } from "next-auth/react";

const SignInButton = () => {
  const { data: session } = useSession();

  return session ? (
    <button onClick={() => signOut()} className="btn">
      Sign out
    </button>
  ) : (
    <button onClick={() => signIn()} className="btn">
      Sign in
    </button>
  );
};

export default SignInButton;

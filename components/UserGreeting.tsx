"use client";

import { useSession } from "next-auth/react";

export function UserGreeting() {
  const { data: session } = useSession();
  const user = session?.user;

  if (!user) return null;

  return (
    <p className="mb-4 text-lg font-medium">
      {user.name ? `Welcome, ${user.name}!` : "Welcome!"}
    </p>
  );
}
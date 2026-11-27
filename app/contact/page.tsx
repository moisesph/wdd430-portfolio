import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
};

export default function Contact() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">
        Contact Me
      </h1>
      <p className="text-gray-600 dark:text-gray-300">
        This is the contact page placeholder. You can add a contact form or your
        contact information here.
      </p>
    </main>
  );
}
import Navbar from "@/components/Navbar";
import PostersShowcase from "@/components/PostersShowcase";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Creative Posters & Brand Identity | Manify Media",
  description:
    "Cinema-quality promotional creatives, key visuals, and marketing posters designed to stop the scroll.",
};

export default function PostersPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#050505] selection:bg-[#F00016] selection:text-white">
      <Navbar />
      <div className="pt-24 sm:pt-28">
        <PostersShowcase />
      </div>
      <Footer />
    </main>
  );
}

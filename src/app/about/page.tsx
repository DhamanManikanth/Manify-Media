import Navbar from "@/components/Navbar";
import Founders from "@/components/Founders";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Manify Media",
  description:
    "We are two young creators passionate about AI, technology, storytelling, and building creative solutions.",
};

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#050505] selection:bg-[#F00016] selection:text-white">
      <Navbar activeTab="About" />
      <div className="pt-24 sm:pt-28">
        <Founders isPage={true} />
      </div>
      <Footer />
    </main>
  );
}

import Navbar from "@/components/Navbar";
import BrandCinemaPortfolio from "@/components/BrandCinemaPortfolio";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Long-Form Brand Cinema | Manify Media",
  description:
    "Immersive stories. Powerful visuals. Built to make your brand unforgettable.",
};

export default function WorkPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#050505] selection:bg-[#F00016] selection:text-white">
      <Navbar activeTab="Our Work" />
      <div className="pt-24 sm:pt-28">
        <BrandCinemaPortfolio isPage={true} />
      </div>
      <Footer />
    </main>
  );
}

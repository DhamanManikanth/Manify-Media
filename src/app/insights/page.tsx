import Navbar from "@/components/Navbar";
import IdeationProcess from "@/components/IdeationProcess";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Ideation Process | Manify Media",
  description:
    "A lean, frictionless production sprint engineered to take your brand from raw concept to viral execution in days.",
};

export default function InsightsPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#050505] selection:bg-[#F00016] selection:text-white">
      <Navbar activeTab="Insights" />
      <div className="pt-24 sm:pt-28">
        <IdeationProcess isPage={true} />
      </div>
      <Footer />
    </main>
  );
}

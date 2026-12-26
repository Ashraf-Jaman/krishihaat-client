import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import MissionBanner from "@/components/home/MissionBanner";
import OpenBatchesSection from "@/components/home/OpenBatchesSection";
import WhyKrishiHaat from "@/components/home/WhyKrishiHaat";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-[#f7faf2]">
      <Hero />
      <OpenBatchesSection />
      <HowItWorks />
      <WhyKrishiHaat />
      <MissionBanner />
    </div>
  );
}

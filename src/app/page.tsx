import Hero from "@/components/home/Hero";
import WhoWeAre from "@/components/home/WhoWeAre";
import FocusAreas from "@/components/home/FocusAreas";
import RecentImpact from "@/components/home/RecentImpact";
import MissionSection from "@/components/home/MissionSection";
import WhoWeSupport from "@/components/home/WhoWeSupport";
import GetInvolvedTeaser from "@/components/home/GetInvolvedTeaser";
import DonationCTA from "@/components/home/DonationCTA";
import WhatsAppCTA from "@/components/home/WhatsAppCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <FocusAreas />
      <RecentImpact />
      <MissionSection />
      <WhoWeSupport />
      <GetInvolvedTeaser />
      <DonationCTA />
      <WhatsAppCTA />
    </>
  );
}
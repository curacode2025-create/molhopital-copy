import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import EyeCheckSection from "@/components/EyeCheckSection";
import FindDoctorSection from "@/components/FindDoctorSection";
import AboutSection from "@/components/AboutSection";
import ChatBubble from "@/components/ChatBubble";
import DisclaimerBanner from "@/components/DisclaimerBanner";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Fixed Header */}
      <Header />
      
      {/* Main Content */}
      <main>
        <HeroSection />
        <EyeCheckSection />
        <FindDoctorSection />
        <AboutSection />
      </main>
      
      {/* Floating Chat Bubble */}
      <ChatBubble />
      
      {/* Bottom Disclaimer Banner */}
      <DisclaimerBanner />
    </div>
  );
};

export default Index;

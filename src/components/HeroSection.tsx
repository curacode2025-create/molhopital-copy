import { Button } from "@/components/ui/button";
import { Eye, Users, MessageCircle, ArrowDown } from "lucide-react";

const HeroSection = () => {
  const scrollToEyeCheck = () => {
    document.getElementById('eye-check')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="pt-16 min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-medical-light relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-medical-blue/5 to-medical-teal/5"></div>
      
      <div className="container mx-auto px-4 lg:px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main heading */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-medical-blue to-medical-teal bg-clip-text text-transparent">
            Welcome to MoLhopital
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            AI-powered assistant for basic eye checks and connecting users to local doctors
          </p>
          
          {/* Description */}
          <p className="text-lg text-foreground/80 mb-10 max-w-3xl mx-auto leading-relaxed">
            Get preliminary eye health insights with our AI technology and easily find qualified 
            ophthalmologists in your area. Your vision health is our priority.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              variant="medical" 
              size="lg" 
              onClick={scrollToEyeCheck}
              className="text-lg px-8 py-6"
            >
              <Eye className="mr-2 h-5 w-5" />
              Start Eye Check
            </Button>
            <Button 
              variant="medical_outline" 
              size="lg"
              onClick={() => document.getElementById('find-doctor')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-lg px-8 py-6"
            >
              <Users className="mr-2 h-5 w-5" />
              Find a Doctor
            </Button>
          </div>

          {/* Features grid */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            <div className="bg-card rounded-xl p-6 shadow-card border border-border/50 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-medical-blue to-medical-teal rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Eye className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">AI Eye Analysis</h3>
              <p className="text-muted-foreground">Advanced AI technology for preliminary eye health assessment</p>
            </div>
            
            <div className="bg-card rounded-xl p-6 shadow-card border border-border/50 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-medical-blue to-medical-teal rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Doctor Network</h3>
              <p className="text-muted-foreground">Connect with qualified eye specialists in your area</p>
            </div>
            
            <div className="bg-card rounded-xl p-6 shadow-card border border-border/50 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-medical-blue to-medical-teal rounded-lg flex items-center justify-center mb-4 mx-auto">
                <MessageCircle className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">24/7 Chat Support</h3>
              <p className="text-muted-foreground">Get instant answers to your eye health questions</p>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="flex justify-center">
            <ArrowDown className="h-6 w-6 text-medical-blue animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
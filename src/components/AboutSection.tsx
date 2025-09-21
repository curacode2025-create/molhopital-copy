import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Shield, Users, Eye, AlertTriangle, Mail, MapPin, Phone } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-medical-light to-background">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-medical-blue to-medical-teal bg-clip-text text-transparent">
              About MoLhopital
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Revolutionizing eye care through artificial intelligence and connecting patients 
              with qualified professionals for comprehensive vision health.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Mission */}
            <Card className="shadow-card hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Heart className="h-6 w-6 text-medical-blue" />
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  At MoLhopital, we believe that quality eye care should be accessible to everyone. 
                  Our AI-powered platform provides preliminary eye health assessments and seamlessly 
                  connects users with qualified ophthalmologists in their area. We're committed to 
                  making vision health screening more convenient while maintaining the highest 
                  standards of medical accuracy.
                </p>
              </CardContent>
            </Card>

            {/* Values */}
            <Card className="shadow-card hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Shield className="h-6 w-6 text-medical-blue" />
                  Our Values
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Eye className="h-5 w-5 text-medical-teal mt-0.5" />
                    <div>
                      <h4 className="font-semibold">Accuracy First</h4>
                      <p className="text-sm text-muted-foreground">Advanced AI technology for reliable preliminary assessments</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-medical-teal mt-0.5" />
                    <div>
                      <h4 className="font-semibold">Patient-Centered</h4>
                      <p className="text-sm text-muted-foreground">Putting patient needs and accessibility at the center of everything we do</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-medical-teal mt-0.5" />
                    <div>
                      <h4 className="font-semibold">Privacy & Security</h4>
                      <p className="text-sm text-muted-foreground">Your health data is protected with industry-leading security measures</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <Card className="shadow-card mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Contact Information</CardTitle>
              <CardDescription className="text-center">
                Get in touch with our team for support or inquiries
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="space-y-2">
                  <div className="w-12 h-12 bg-gradient-to-r from-medical-blue to-medical-teal rounded-full flex items-center justify-center mx-auto">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="font-semibold">Email</h4>
                  <p className="text-sm text-muted-foreground">info@molhopital.com</p>
                  <p className="text-sm text-muted-foreground">support@molhopital.com</p>
                </div>
                <div className="space-y-2">
                  <div className="w-12 h-12 bg-gradient-to-r from-medical-blue to-medical-teal rounded-full flex items-center justify-center mx-auto">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="font-semibold">Phone</h4>
                  <p className="text-sm text-muted-foreground">+1 (555) 123-EYES</p>
                  <p className="text-sm text-muted-foreground">24/7 Support Available</p>
                </div>
                <div className="space-y-2">
                  <div className="w-12 h-12 bg-gradient-to-r from-medical-blue to-medical-teal rounded-full flex items-center justify-center mx-auto">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="font-semibold">Address</h4>
                  <p className="text-sm text-muted-foreground">123 Medical Plaza</p>
                  <p className="text-sm text-muted-foreground">Healthcare District, HC 12345</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Medical Disclaimer */}
          <Card className="border-2 border-yellow-200 bg-yellow-50 shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-yellow-800">
                <AlertTriangle className="h-6 w-6" />
                Important Medical Disclaimer
              </CardTitle>
            </CardHeader>
            <CardContent className="text-yellow-700">
              <p className="leading-relaxed">
                <strong>This is NOT a medical diagnosis tool.</strong> MoLhopital's AI technology is designed 
                for preliminary screening purposes only and should not be used as a substitute for professional 
                medical advice, diagnosis, or treatment. Always seek the advice of qualified eye care 
                professionals for any questions or concerns regarding your vision health. Never disregard 
                professional medical advice or delay seeking treatment based on information provided by this platform.
              </p>
              <p className="mt-4 leading-relaxed">
                If you are experiencing a medical emergency or acute vision problems, please contact your 
                local emergency services immediately or visit the nearest emergency room.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
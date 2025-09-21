import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, Camera, AlertTriangle } from "lucide-react";

const EyeCheckSection = () => {
  const handleUploadClick = () => {
    // TODO: Integrate Teachable Machine TF.js model here
    alert("AI model coming soon — this will analyze your eye photo once ready.");
  };

  return (
    <section id="eye-check" className="py-20 bg-gradient-to-br from-medical-light to-background">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-medical-blue to-medical-teal bg-clip-text text-transparent">
            AI Eye Health Check
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Upload a photo of your eye for preliminary AI analysis. Our advanced technology can help 
            identify potential concerns that may require professional attention.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Upload Section */}
          <Card className="shadow-card hover:shadow-lg transition-all duration-300">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <Camera className="h-6 w-6 text-medical-blue" />
                Upload Eye Photo
              </CardTitle>
              <CardDescription>
                Take a clear photo of your eye in good lighting for best results
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="border-2 border-dashed border-medical-blue/30 rounded-lg p-8 text-center bg-medical-light/20 hover:bg-medical-light/40 transition-colors duration-200">
                <Upload className="h-12 w-12 text-medical-blue mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">
                  Drag and drop your image here, or click to browse
                </p>
                <Button 
                  variant="medical" 
                  onClick={handleUploadClick}
                  className="w-full sm:w-auto"
                >
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Eye Photo
                </Button>
              </div>

              {/* Instructions */}
              <div className="bg-card rounded-lg p-4 border border-border/50">
                <h4 className="font-semibold mb-2 text-medical-blue">Photo Guidelines:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Ensure good lighting without flash</li>
                  <li>• Keep the eye open and focused</li>
                  <li>• Avoid shadows and reflections</li>
                  <li>• Use the rear camera for better quality</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Results Section */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-2xl">Analysis Results</CardTitle>
              <CardDescription>
                AI analysis results will appear here after uploading your photo
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* TODO: This div will be populated by the TF.js model predictions */}
              <div 
                id="eye-result" 
                className="min-h-64 bg-muted/30 rounded-lg flex items-center justify-center text-center p-8"
              >
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-medical-blue to-medical-teal rounded-full flex items-center justify-center mx-auto">
                    <Camera className="h-8 w-8 text-white" />
                  </div>
                  <p className="text-muted-foreground">
                    Upload an eye photo to see AI analysis results here
                  </p>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-yellow-800 mb-1">Important Notice</h4>
                    <p className="text-sm text-yellow-700">
                      This AI analysis is for preliminary screening only and should not replace 
                      professional medical consultation. Always consult with a qualified eye care 
                      professional for proper diagnosis and treatment.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default EyeCheckSection;
import { AlertTriangle } from "lucide-react";

const DisclaimerBanner = () => {
  return (
    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-t-4 border-yellow-400">
      <div className="container mx-auto px-4 lg:px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-yellow-800" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-yellow-800 mb-2">
                Important Medical Disclaimer
              </h3>
              <p className="text-yellow-700 text-lg leading-relaxed">
                <strong>This is NOT a medical diagnosis tool.</strong> Please consult a qualified 
                doctor for any health concerns. MoLhopital provides preliminary screening tools 
                and doctor connections for informational purposes only and should never replace 
                professional medical advice, diagnosis, or treatment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisclaimerBanner;
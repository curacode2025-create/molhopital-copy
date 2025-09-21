import { MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ChatBubble = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isOpen && (
          <Button
            onClick={() => setIsOpen(true)}
            className="h-14 w-14 rounded-full shadow-floating hover:shadow-xl transition-all duration-300 transform hover:scale-110"
            variant="medical"
            size="icon"
          >
            <MessageCircle className="h-6 w-6" />
          </Button>
        )}
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-80 sm:w-96">
          <Card className="shadow-floating border-2 border-medical-blue/20">
            <CardHeader className="bg-gradient-to-r from-medical-blue to-medical-teal text-white p-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold">
                  MoLhopital Assistant
                </CardTitle>
                <Button
                  onClick={() => setIsOpen(false)}
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-white hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              {/* TODO: Integrate Dialogflow Messenger widget here */}
              <div 
                id="chatbot-placeholder" 
                className="min-h-64 bg-muted/30 rounded-lg flex items-center justify-center text-center p-6"
              >
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-medical-blue to-medical-teal rounded-full flex items-center justify-center mx-auto">
                    <MessageCircle className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Chat Assistant Coming Soon</h3>
                    <p className="text-muted-foreground text-sm">
                      Our AI-powered chat assistant will be available here to answer your 
                      eye health questions and provide guidance 24/7.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 p-3 bg-medical-light/20 rounded-lg border border-medical-blue/20">
                <p className="text-xs text-muted-foreground">
                  <strong>Integration Note:</strong> This section will be powered by Dialogflow 
                  Messenger for intelligent conversation capabilities.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
};

export default ChatBubble;
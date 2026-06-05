import { MessageCircle } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce hover:animate-none">
      <Tooltip>
        <TooltipTrigger asChild>
          <a
            href="https://wa.me/917554700385"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl hover:bg-[#128C7E] transition-colors hover:scale-110 duration-200"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle className="w-8 h-8" />
          </a>
        </TooltipTrigger>
        <TooltipContent side="left" className="bg-gray-900 text-white font-medium px-3 py-1.5 rounded-lg mr-2">
          Chat on WhatsApp
        </TooltipContent>
      </Tooltip>
    </div>
  );
}
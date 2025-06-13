import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X, ArrowRight } from "lucide-react";

interface ContextualTooltipProps {
  targetElement: string;
  title: string;
  description: string;
  position: "top" | "bottom" | "left" | "right";
  isVisible: boolean;
  onDismiss: () => void;
  onNext?: () => void;
  isLastTip?: boolean;
}

export default function ContextualTooltip({
  targetElement,
  title,
  description,
  position,
  isVisible,
  onDismiss,
  onNext,
  isLastTip = false
}: ContextualTooltipProps) {
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (isVisible && targetElement) {
      const element = document.querySelector(targetElement);
      if (element) {
        const rect = element.getBoundingClientRect();
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

        let top = 0;
        let left = 0;

        switch (position) {
          case "top":
            top = rect.top + scrollTop - 120;
            left = rect.left + scrollLeft + rect.width / 2 - 150;
            break;
          case "bottom":
            top = rect.bottom + scrollTop + 10;
            left = rect.left + scrollLeft + rect.width / 2 - 150;
            break;
          case "left":
            top = rect.top + scrollTop + rect.height / 2 - 60;
            left = rect.left + scrollLeft - 320;
            break;
          case "right":
            top = rect.top + scrollTop + rect.height / 2 - 60;
            left = rect.right + scrollLeft + 10;
            break;
        }

        setTooltipPosition({ top, left });

        // Add highlight to target element
        element.classList.add("tooltip-highlight");
      }
    }

    return () => {
      if (targetElement) {
        const element = document.querySelector(targetElement);
        if (element) {
          element.classList.remove("tooltip-highlight");
        }
      }
    };
  }, [isVisible, targetElement, position]);

  if (!isVisible) return null;

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black bg-opacity-30 z-40" onClick={onDismiss} />
      
      {/* Tooltip */}
      <div
        className="fixed z-50 w-80"
        style={{
          top: `${tooltipPosition.top}px`,
          left: `${tooltipPosition.left}px`,
        }}
      >
        <Card className="shadow-lg border-2 border-blue-200">
          <CardContent className="p-4">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-gray-900">{title}</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={onDismiss}
                className="h-6 w-6 p-0 text-gray-500 hover:text-gray-700"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-sm text-gray-600 mb-4">{description}</p>
            <div className="flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={onDismiss}>
                Got it
              </Button>
              {onNext && (
                <Button size="sm" onClick={onNext} className="flex items-center gap-1">
                  {isLastTip ? "Finish" : "Next"}
                  <ArrowRight className="w-3 h-3" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
        
        {/* Arrow pointer */}
        <div
          className={`absolute w-0 h-0 ${
            position === "top"
              ? "bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full border-l-8 border-r-8 border-t-8 border-transparent border-t-white"
              : position === "bottom"
              ? "top-0 left-1/2 transform -translate-x-1/2 -translate-y-full border-l-8 border-r-8 border-b-8 border-transparent border-b-white"
              : position === "left"
              ? "right-0 top-1/2 transform translate-x-full -translate-y-1/2 border-t-8 border-b-8 border-l-8 border-transparent border-l-white"
              : "left-0 top-1/2 transform -translate-x-full -translate-y-1/2 border-t-8 border-b-8 border-r-8 border-transparent border-r-white"
          }`}
        />
      </div>
    </>
  );
}
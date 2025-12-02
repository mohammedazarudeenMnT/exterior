"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

interface FacadeComparisonProps {
  beforeImage: string;
  afterImage: string;
  title?: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
  enableHover?: boolean;
  showLabels?: boolean;
  showResetButton?: boolean;
}

export function FacadeComparison({
  beforeImage,
  afterImage,
  title,
  beforeLabel = "Before",
  afterLabel = "After",
  className = "",
  enableHover = false,
  showLabels = true,
  showResetButton = true,
}: FacadeComparisonProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let newPosition = (x / rect.width) * 100;

    // Clamp the position between 0 and 100
    newPosition = Math.max(0, Math.min(100, newPosition));
    setSliderPosition(newPosition);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if ((!isDragging && !enableHover) || (!isDragging && enableHover && !isHovered)) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleInteractionStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
  };

  const handleInteractionEnd = () => {
    setIsDragging(false);
  };

  const resetSlider = () => {
    setSliderPosition(50);
  };

  // Add global event listeners for dragging
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        handleMove(e.clientX);
      }
    };

    const handleGlobalTouchMove = (e: TouchEvent) => {
      if (isDragging) {
        handleMove(e.touches[0].clientX);
      }
    };

    const handleGlobalEnd = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener("mousemove", handleGlobalMouseMove);
      document.addEventListener("touchmove", handleGlobalTouchMove);
      document.addEventListener("mouseup", handleGlobalEnd);
      document.addEventListener("touchend", handleGlobalEnd);
      document.body.style.cursor = "ew-resize";
    } else {
      document.body.style.cursor = "";
    }

    return () => {
      document.removeEventListener("mousemove", handleGlobalMouseMove);
      document.removeEventListener("touchmove", handleGlobalTouchMove);
      document.removeEventListener("mouseup", handleGlobalEnd);
      document.removeEventListener("touchend", handleGlobalEnd);
      document.body.style.cursor = "";
    };
  }, [isDragging]);

  return (
    <div className={`relative group ${className}`}>
      {title && (
        <h3 className="text-2xl font-bold text-center mb-4 text-slate-900">{title}</h3>
      )}
      
      <div
        ref={containerRef}
        className="relative w-full aspect-video overflow-hidden rounded-xl shadow-2xl cursor-ew-resize select-none"
        onMouseMove={handleMouseMove}
        onMouseDown={handleInteractionStart}
        onMouseUp={handleInteractionEnd}
        onTouchMove={handleTouchMove}
        onTouchStart={handleInteractionStart}
        onTouchEnd={handleInteractionEnd}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          handleInteractionEnd();
          setIsHovered(false);
        }}
      >
        {/* After Image (Background) */}
        <img
          src={afterImage}
          alt={afterLabel}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          draggable={false}
        />
        
        {/* Before Image (Clipped) */}
        <div
          className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
          style={{ 
            clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` 
          }}
        >
          <img
            src={beforeImage}
            alt={beforeLabel}
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>

        {/* Slider Handle and Divider */}
        <div
          className="absolute top-0 h-full w-1 cursor-ew-resize z-10"
          style={{ left: `calc(${sliderPosition}% - 2px)` }}
        >
          {/* Divider Line */}
          <div className="absolute inset-y-0 w-1 bg-white/80 backdrop-blur-sm shadow-lg"></div>
          
          {/* Handle */}
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-12 w-12 flex items-center justify-center rounded-full bg-white shadow-2xl cursor-ew-resize"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              scale: isDragging ? 1.1 : 1,
              boxShadow: isDragging 
                ? "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" 
                : "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)"
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="flex items-center text-slate-600">
              <ChevronLeft className="h-4 w-4" />
              <ChevronRight className="h-4 w-4" />
            </div>
          </motion.div>
        </div>

        {/* Labels */}
        {showLabels && (
          <>
            <motion.div
              className="absolute top-4 left-4 bg-red-500/90 backdrop-blur-sm text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              {beforeLabel}
            </motion.div>
            <motion.div
              className="absolute top-4 right-4 bg-green-500/90 backdrop-blur-sm text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              {afterLabel}
            </motion.div>
          </>
        )}

        {/* Reset Button */}
        {showResetButton && (
          <motion.button
            onClick={resetSlider}
            className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm text-slate-700 p-3 rounded-full shadow-lg hover:bg-white transition-colors duration-200 opacity-0 group-hover:opacity-100"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Reset to center"
          >
            <RotateCcw className="h-4 w-4" />
          </motion.button>
        )}

        {/* Instruction Text */}
        <motion.div
          className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
        >
          {enableHover ? "Hover to compare" : "Drag to compare"}
        </motion.div>
      </div>

      {/* Progress Indicator */}
      <div className="mt-4 flex items-center justify-center space-x-4">
        <span className="text-sm text-slate-500 font-medium">{beforeLabel}</span>
        <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden max-w-xs">
          <motion.div
            className="h-full bg-gradient-to-r from-red-500 to-green-500 rounded-full"
            style={{ width: `${sliderPosition}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        </div>
        <span className="text-sm text-slate-500 font-medium">{afterLabel}</span>
      </div>
    </div>
  );
}
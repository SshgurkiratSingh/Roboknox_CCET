"use client";

import React, { useState, useEffect } from "react";

const CHARS = "!<>-_\\\\/[]{}—=+*^?#________";

export function GlitchText({ 
  originalText, 
  targetText, 
  delay = 2000, 
  duration = 3000,
  className = ""
}: { 
  originalText: string; 
  targetText: string;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const [displayText, setDisplayText] = useState(originalText);

  useEffect(() => {
    // Wait for the initial delay
    const startTimer = setTimeout(() => {
      let iteration = 0;
      const maxLength = Math.max(originalText.length, targetText.length);
      const iterationsTotal = duration / 40; // approx 40ms per frame

      const interval = setInterval(() => {
        setDisplayText((prev) => {
          return Array.from({ length: maxLength })
            .map((_, i) => {
              // If we've passed the threshold for this letter, show the target letter
              if (i < (iteration / iterationsTotal) * maxLength) {
                return targetText[i] || "";
              }
              // Otherwise show a random character
              return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
            .join("");
        });
        
        iteration++;
        
        if (iteration >= iterationsTotal) {
          clearInterval(interval);
          setDisplayText(targetText);
        }
      }, 40);
      
      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(startTimer);
  }, [originalText, targetText, delay, duration]);

  return (
    <span className={className}>
      {displayText}
    </span>
  );
}

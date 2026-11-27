"use client";

import { useState, useEffect } from "react";

const ROTATING_WORDS = [
  "Cost.",
  "Turnaround Time.",
  "Traditional Budget.",
];

export default function HeadlineDigitalReveal() {
  // Typewriter + backspace state
  const [wordIndex, setWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("Cost.");
  const [isDeleting, setIsDeleting] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);

  // Typewriter backspacing logic
  useEffect(() => {
    const targetWord = ROTATING_WORDS[wordIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting) {
      if (currentText.length < targetWord.length) {
        timeout = setTimeout(() => {
          setCurrentText(targetWord.slice(0, currentText.length + 1));
        }, 80);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 2600);
      }
    } else {
      if (currentText.length > 0) {
        timeout = setTimeout(() => {
          setCurrentText(targetWord.slice(0, currentText.length - 1));
        }, 45);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, wordIndex]);

  // Cursor blink interval
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setCursorVisible((v) => !v);
    }, 530);
    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <div className="relative w-full text-left select-none">
      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] xl:text-[4.75rem] font-black tracking-tight leading-[1.05] text-white">
        <span className="block text-white">Cinema-Grade</span>
        <span className="block text-white">Brand Videos</span>
        <span className="block text-white">
          at a Fraction of the{" "}
          <span className="inline-block relative">
            <span className="text-[#F00016] drop-shadow-[0_0_35px_rgba(240,0,22,0.5)]">
              {currentText}
            </span>
            {/* Pulsing red playhead cursor */}
            <span
              className={`inline-block ml-1 w-[3px] h-[0.82em] align-middle bg-[#F00016] shadow-[0_0_12px_#F00016] transition-opacity duration-100 ${
                cursorVisible ? "opacity-100" : "opacity-0"
              }`}
            />
          </span>
        </span>
      </h1>
    </div>
  );
}

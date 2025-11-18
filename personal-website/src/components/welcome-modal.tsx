//TODO: Ensure that the welcome modal only appears once
'use client';

import { Button } from '../components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

export default function WelcomeModal({ onDismiss = () => {} }: { onDismiss?: () => void }) {
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    const timer = setTimeout(() => {
      try {
        const hasSeenWelcome = localStorage.getItem("welcome-modal-seen");
        if (!hasSeenWelcome) {
          setIsVisible(true);
        } else {
          // If already seen, immediately show main content
          setTimeout(() => onDismiss (), 0);
        }
      } catch (error) {
        console.warn("localStorage not available:", error);
        setIsVisible(true); // Show modal if localStorage fails
      }
    }, 100);

    return () => {
      clearTimeout(timer);
    };
  }, []); // Remove isVisible from dependencies

  const handleDismiss = () => {
    try {
      localStorage.setItem("welcome-modal-seen", "true");
    } catch (error) {
      console.warn("Could not save to localStorage:", error);
    }
    setIsVisible(false);
    // Call onDismiss after animation completes
    setTimeout(() => {
      onDismiss();
    }, 300);
  };

  const handleContactMe = () => {
    try {
      localStorage.setItem("welcome-modal-seen", "true");
    } catch (error) {
      console.warn("Could not save to localStorage:", error);
    }
    setIsVisible(false);
    setTimeout(() => {
      onDismiss();
      window.location.href = '/chat?query=How%20can%20I%20contact%20you%3F';
    }, 300);
  };

  if (!isMounted || !isVisible) {
    return null;
  }

  return createPortal(
    <Dialog open={isVisible} onOpenChange={(open) => {
      if (!open) handleDismiss();
    }}>
      <DialogContent className="bg-background z-52 max-h-[90vh] w-[95vw] overflow-auto rounded-2xl border-none p-4 py-6 shadow-xl sm:max-w-[85vw] md:max-w-[80vw] lg:max-w-[1000px]">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex h-full flex-col"
        >
          {/* Header */}
          <DialogHeader className="relative text-center items-center pt-4 pb-4 sm:pt-8 sm:pb-6">
            <div>
              <DialogTitle className="text-2xl sm:text-3xl md:text-4xl text-center font-bold tracking-tight">
                Welcome •ᴗ•
              </DialogTitle>
              <DialogDescription className="mt-2 text-center text-base sm:text-lg px-2">
                I'm ready to answer any kind of questions you have :)
              </DialogDescription>
            </div>
          </DialogHeader>

          {/* Content area */}
          <div className="space-y-4 sm:space-y-6 overflow-y-auto px-2 py-2 sm:py-4 md:px-8">
            <section className="bg-accent w-full space-y-4 sm:space-y-8 rounded-2xl p-4 sm:p-6 md:p-8">
              {/* What section */}
              <div className="space-y-2 sm:space-y-3">
                <h3 className="text-primary flex items-center gap-2 text-lg sm:text-xl md:text-2xl italic font-semibold">
                  What is this about ?
                </h3>
                <p className="text-accent-foreground text-sm sm:text-base leading-relaxed">
                  I'm so excited to present my{' '}
                  <strong>Interactive Portfolio. </strong> This portofolio is supported by AI.
                  <br />Whether you're a recruiter, a friend, family member,
                  or just curious, feel free to ask anything you want!
                </p>
              </div>

              {/* Why section */}
              <div className="space-y-2 sm:space-y-3">
                <h3 className="text-primary flex items-center gap-2 text-lg sm:text-xl md:text-2xl italic font-semibold">
                  Why must be interactive?
                </h3>
                <p className="text-accent-foreground text-sm sm:text-base leading-relaxed">
                  Traditional portfolios can be limiting. They can't
                  adapt to every visitor's specific needs. <br /> My portfolio
                  becomes{' '}
                  <strong>
                    exactly what you're interested in knowing about me and my
                    work.
                  </strong>
                </p>
              </div>
            </section>
          </div>

          {/* Footer */}
          <div className="flex flex-col items-center px-4 sm:px-8 pt-4 pb-2 sm:pb-4 md:pb-8">
            <Button
              onClick={handleDismiss}
              className="h-auto w-full sm:w-auto rounded-full px-6 sm:px-8 py-3 text-base sm:text-sm"
              size="sm"
            >
              Start Chatting
            </Button>
            <div
              className="mt-4 sm:mt-6 flex cursor-pointer flex-wrap gap-1 text-center text-xs sm:text-sm px-2"
              onClick={handleContactMe}
            >
              <p className="text-muted-foreground">
                If you love it, please share it! Feedback is always welcome.
              </p>
              <div className="flex cursor-pointer items-center text-blue-500 hover:underline">
                Contact me.
              </div>
            </div>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>,
    document.body
  );
}
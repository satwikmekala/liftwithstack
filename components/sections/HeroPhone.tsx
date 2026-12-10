"use client";

import { useState } from "react";
import { Phone } from "@/components/phone/Phone";
import { TrainScreen } from "@/components/phone/TrainScreen";
import { useDemoJourney } from "@/components/stack/DemoJourney";

/**
 * The app beside the Stack: Train, with today's workout ready. Sliding the handle starts the
 * same demo workout the lift chapter carries on with, so the hero's invitation is a real one.
 * Hidden on phones, where the Stack alone is the picture and the link below the button does the same job.
 */
export function HeroPhone() {
  const { begin } = useDemoJourney();
  const [resetKey, setResetKey] = useState(0);
  return (
    <div className="hero__phone">
      <Phone className="hero__device" label="Stack on iPhone: today’s workout, ready to start">
        <TrainScreen resetKey={resetKey} onStart={() => {
          begin();
          // Put the handle back once the page has moved on to the logger.
          setTimeout(() => setResetKey((key) => key + 1), 1600);
        }} />
      </Phone>
      <p className="hero__phone-hint"><span className="story__hint-dot" />Slide to start a workout</p>
    </div>
  );
}

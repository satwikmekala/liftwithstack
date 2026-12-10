"use client";

import { useState, type CSSProperties } from "react";
import { useScene } from "@/components/ui/useScene";

/**
 * Real Instagram Stories made with Stack's share cards (Build 22: copy a card in the share sheet,
 * then paste it onto a photo in a Story). Supplied by the founder and shown exactly as posted;
 * the site only resizes them. Stack does not place cards on photos itself.
 */
const STORIES = [
  { id: "chest", src: "/share/story-chest-triceps", alt: "An Instagram Story: a mirror selfie in the gym with Stack’s Chest and Triceps card, the 3D figure lighting upper chest, chest and triceps, and 6,617 kg moved." },
  { id: "arms", src: "/share/story-shoulders-arms", alt: "An Instagram Story: a gym selfie with Stack’s Shoulders and Arms card, front and back figures and a muscle list from triceps to front delts, 6,846 kg moved over 18 sets." },
  { id: "legs", src: "/share/story-legs", alt: "An Instagram Story taken on a leg machine with Stack’s Legs card: glutes, quads, hamstrings and calves lit on the figure, 8,432 kg moved." },
] as const;

export function ShareShowcase() {
  const scene = useScene<HTMLElement>(1);
  const [front, setFront] = useState<string>("arms");
  return (
    <section ref={scene} className="share" id="share" aria-labelledby="share-title">
      <div className="share__copy">
        <p className="eyebrow">SHARE YOUR STACK</p>
        <h2 id="share-title" className="share__title">For the workouts you’re proud of.</h2>
        <p className="share__body">A new personal record, a great week at the gym, or a workout you really enjoyed. Share it your way.</p>
      </div>
      <ul className="share__gallery" aria-label="Stories shared with Stack’s cards">
        {STORIES.map((story, index) => (
          <li key={story.id} className={`share__story share__story--${index}${front === story.id ? " is-front" : ""}`} style={{ "--i": index } as CSSProperties}
            onPointerEnter={() => setFront(story.id)} onFocus={() => setFront(story.id)} tabIndex={0}>
            <img src={`${story.src}-900.webp`} srcSet={`${story.src}-540.webp 540w, ${story.src}-900.webp 900w`} sizes="(max-width: 860px) 76vw, 360px"
              width={900} height={1600} alt={story.alt} loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
      <p className="share__how">Copy a card in Stack, then paste it onto your photo in an Instagram Story. Shown here on our own gym photos.</p>
    </section>
  );
}

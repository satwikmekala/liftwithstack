import { ChapterHead } from "@/components/ui/Chapter";
import { Circle } from "./Circle";
import { Moments } from "./Moments";

/**
 * Chapter 06, Better together. The story carries on: the block from the demo is on the
 * visitor's Stack in their circle, and a friend answers it. Private and invite only throughout.
 */
export function Together({ cheers, sharing }: { cheers: boolean; sharing: boolean }) {
  return (
    <div className="chapter together" id="together" data-chapter="together">
      <ChapterHead number="06" label="BETTER TOGETHER" id="together-title" title="Your people. Your progress.">
        A private circle for the friends you train with. Invite only, and you decide what they see.
      </ChapterHead>
      <Circle cheers={cheers} />
      <Moments sharing={sharing} />
    </div>
  );
}

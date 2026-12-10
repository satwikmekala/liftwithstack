import { ChapterHead } from "@/components/ui/Chapter";
import { Progress } from "./Progress";
import { ShareShowcase } from "./ShareShowcase";

/**
 * Chapter 05, Your progress. The Progress tab itself is the chapter: its grid comes alive as it
 * arrives (figure, lift graph, highlight, week), and Your lifts opens each lift's graph. Then
 * sharing: real Stories made with Stack's cards.
 */
export function Stronger() {
  return (
    <div className="chapter stronger" id="progress" data-chapter="progress">
      <ChapterHead number="05" label="YOUR PROGRESS" id="progress-title" title="There’s a lot to discover in your progress.">
        Explore the muscles you’ve trained, follow your lifts and see how your training has changed over time.
      </ChapterHead>
      <Progress />
      <ShareShowcase />
    </div>
  );
}

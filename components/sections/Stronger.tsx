import { Illuminated } from "./Illuminated";
import { Progress } from "./Progress";
import { Recap } from "./Recap";

/**
 * Chapter 05, Your training, illuminated. It opens as one scene (the workout, its muscles on the
 * full-size figure, the lift and its PR), then hands over to the real Progress tab to explore and
 * the summary of the workout the page has been following.
 */
export function Stronger() {
  return (
    <div className="chapter stronger" id="progress" data-chapter="progress">
      <Illuminated />
      <div className="lit-bridge">
        <p className="lit-bridge__label mono">IN THE PROGRESS TAB</p>
        <p className="lit-bridge__title">Tap a muscle. Open a lift. Read your week.</p>
      </div>
      <Progress />
      <Recap />
    </div>
  );
}

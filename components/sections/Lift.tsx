import { ChapterHead } from "@/components/ui/Chapter";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Story } from "./Story";

/** What else is in the logger, kept behind one tap so the chapter stays one phone and five moments. */
const MORE: { icon: IconName; title: string; body: string }[] = [
  { icon: "link", title: "Supersets", body: "Pair two exercises and alternate their sets." },
  { icon: "history", title: "Exercise history", body: "Your last five workouts for any lift, one tap from the set you’re on." },
  { icon: "trophy", title: "Personal records", body: "Beat your best and Stack marks it in gold, there and then." },
  { icon: "message", title: "Notes", body: "Leave yourself a cue on any exercise. It’s there next time." },
  { icon: "arrowLeftRight", title: "Kilos or pounds", body: "Switch units right where you log, per exercise." },
  { icon: "calendarPlus", title: "Past workouts", body: "Forgot to log one? Add it after, on the right day." },
  { icon: "pencil", title: "Edit anything", body: "Fix a set, rename a workout or delete it from its summary." },
  { icon: "cloud", title: "Offline first", body: "Workouts live on your iPhone and log without a signal. Sign in for Cloud Sync." },
];

/**
 * Chapter 03, Experience the lift. One headline, then the working phone: start, log, check form,
 * log from the Lock Screen, and watch the workout become a block. The smaller things sit in a
 * disclosure below it rather than in sections of their own.
 */
export function Lift() {
  return (
    <div className="chapter lift" id="lift" data-chapter="lift">
      <ChapterHead number="03" label="EXPERIENCE THE LIFT" id="lift-title" title="More lifting. Less looking at your phone.">
        This is the real logger, running here. Start the workout, log a set, and carry on down the page with it.
      </ChapterHead>
      <Story />
      <details className="more">
        <summary><span>Also in every workout</span><Icon name="chevronDown" size={18} /></summary>
        <ul className="more__list">
          {MORE.map((item) => (
            <li key={item.title}>
              <span className="toolkit__icon"><Icon name={item.icon} size={20} stroke={1.8} /></span>
              <span><b>{item.title}</b><span>{item.body}</span></span>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

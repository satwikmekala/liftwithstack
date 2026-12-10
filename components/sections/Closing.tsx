import { ClosingStack, Pricing } from "@/components/sections/ClosingParts";
import { Download } from "@/components/ui/Download";
import { ChapterHead } from "@/components/ui/Chapter";
import { Icon, StackMark } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { HOME_FAQ, FOUNDER_NOTE } from "@/lib/facts";
import { ACQUISITION, INSTAGRAM_URL } from "@/lib/site";

/**
 * Chapter 07, Start your journey. The page ends where a Stack begins: one block. Then the
 * reasons to trust the invitation (who makes it and why, what it costs once that is confirmed,
 * the questions people ask, privacy and support) and one clear way to get the app.
 */
export function Closing({ pricing = false }: { pricing?: boolean }) {
  const faq = HOME_FAQ.filter((item) => pricing || !item.pricing);
  return (
    <section className="chapter closing2" id="start" data-chapter="start" aria-labelledby="start-title">
      <div className="closing2__lead">
        <ClosingStack />
        <ChapterHead number="08" label="GET STARTED" id="start-title" title="It starts with one workout." />
        <div className="closing2__cta">
          <Download location="closing" />
          <p className="closing__access">{ACQUISITION.note}</p>
        </div>
      </div>

      <Reveal className="founder" aria-labelledby="founder-title">
        <p className="eyebrow">WHY I BUILT STACK</p>
        <h3 id="founder-title" className="founder__title">{FOUNDER_NOTE.title}</h3>
        <div className="founder__body">
          {FOUNDER_NOTE.body.map((text) => <p key={text}>{text}</p>)}
          <p className="founder__close">{FOUNDER_NOTE.close}</p>
        </div>
        <p className="founder__sign"><StackMark size={18} />{FOUNDER_NOTE.sign}</p>
      </Reveal>

      {pricing && <Pricing />}

      <div className="faq" id="questions" aria-labelledby="faq-title">
        <h3 id="faq-title" className="faq__title">Questions, answered.</h3>
        <div className="faq__list">
          {faq.map((item) => (
            <details key={item.q}>
              <summary><span>{item.q}</span><Icon name="plus" size={18} stroke={2} /></summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
        <p className="faq__more">More in <a href="/about">What is Stack?</a> and <a href="/support">Support</a>.</p>
      </div>

      <ul className="trust">
        <li><Icon name="lock" size={17} stroke={1.8} /><span><b>Private by default.</b> Your training stays yours unless you choose to share it. <a href="/privacy">Privacy Policy</a></span></li>
        <li><Icon name="cloud" size={18} stroke={1.8} /><span><b>Yours to keep.</b> Works offline, no account needed to start, and you can export or delete your data.</span></li>
        <li><Icon name="message" size={17} stroke={1.8} /><span><b>Real support.</b> Write to us from <a href="/support">Support</a> and we’ll get back to you.</span></li>
      </ul>

      <div className="closing2__end">
        <p className="closing2__line">Every workout stacks up.</p>
        <Download location="closing_end" />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer footer--v2">
      <span className="footer__brand"><StackMark size={18} />Stack</span>
      <nav className="footer__cols" aria-label="Footer">
        <div>
          <p className="footer__head mono">LEARN</p>
          {/* A plain anchor: next/link pulls a second React into the vinext dev bundle. */}
          {/* eslint-disable @next/next/no-html-link-for-pages */}
          <a href="/about">What is Stack?</a>
          <a href="/science">The science</a>
          <a href="/guides">Guides</a>
          <a href="/guides/switch-from-hevy">Switching to Stack</a>
        </div>
        <div>
          <p className="footer__head mono">HELP</p>
          <a href="/support">Support</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms of Use</a>
          {/* eslint-enable @next/next/no-html-link-for-pages */}
        </div>
        <div>
          <p className="footer__head mono">FOLLOW</p>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
      </nav>
      <p className="footer__legal-line">© 2026 Stack · Made for iPhone. iPhone, Lock Screen and Dynamic Island are trademarks of Apple Inc.</p>
    </footer>
  );
}

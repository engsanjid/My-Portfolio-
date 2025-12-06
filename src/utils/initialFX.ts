// src/utils/initialFX.ts  (replace your function body with this)
import setSplitText from "../../src/components/utils/splitText";
import TextSplitter from "./textSplitter";

import gsap from "gsap";
import { lenis } from "../components/Navbar";

export function initialFX() {
  document.body.style.overflowY = "auto";
  if (lenis) {
    lenis.start();
  }
  const mainEl = document.getElementsByTagName("main")[0];
  if (mainEl) mainEl.classList.add("main-active");

  gsap.to("body", {
    backgroundColor: "#0b080c",
    duration: 0.5,
    delay: 1,
  });

  // helper to safely create TextSplitter from selector(s)
  const safeCreateSplitter = (selectors: string | string[] | Element[] | NodeListOf<Element> | null, props?: any) => {
    try {
      let elements: Element[] = [];
      if (!selectors) return null;
      if (typeof selectors === "string") {
        elements = Array.from(document.querySelectorAll(selectors));
      } else if (Array.isArray(selectors)) {
        // could be Element[] or string[] — if string[] try query
        if (selectors.length && selectors[0] instanceof Element) {
          elements = selectors as Element[];
        } else {
          elements = (selectors as string[]).flatMap(sel => Array.from(document.querySelectorAll(sel)));
        }
      } else if ((selectors as NodeListOf<Element>).length !== undefined) {
        elements = Array.from(selectors as NodeListOf<Element>);
      }

      if (!elements || elements.length === 0) return null;
      return new TextSplitter(elements, props);
    } catch (err) {
      // fail silently — prevents errors from bubbling into other libs
      // console.error("TextSplitter creation failed:", err);
      return null;
    }
  };

  const selectors = [".landing-info h3", ".landing-intro h2", ".landing-intro h1"];
  const landingText = safeCreateSplitter(selectors, { type: "chars,lines", linesClass: "split-line" });

  if (landingText && landingText.chars && landingText.chars.length) {
    gsap.fromTo(
      landingText.chars,
      { opacity: 0, y: 80, filter: "blur(5px)" },
      {
        opacity: 1,
        duration: 1.2,
        filter: "blur(0px)",
        ease: "power3.inOut",
        y: 0,
        stagger: 0.025,
        delay: 0.3,
      }
    );
  }

  let TextProps = { type: "chars,lines", linesClass: "split-h2" };

  const landingText2 = safeCreateSplitter(".landing-h2-info", TextProps);
  if (landingText2 && landingText2.chars && landingText2.chars.length) {
    gsap.fromTo(
      landingText2.chars,
      { opacity: 0, y: 80, filter: "blur(5px)" },
      {
        opacity: 1,
        duration: 1.2,
        filter: "blur(0px)",
        ease: "power3.inOut",
        y: 0,
        stagger: 0.025,
        delay: 0.3,
      }
    );
  }

  gsap.fromTo(
    ".landing-info-h2",
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      y: 0,
      delay: 0.8,
    }
  );
  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );

  const landingText3 = safeCreateSplitter(".landing-h2-info-1", TextProps);
  const landingText4 = safeCreateSplitter(".landing-h2-1", TextProps);
  const landingText5 = safeCreateSplitter(".landing-h2-2", TextProps);

  // LoopText only if both text splitters were created
  if (landingText2 && landingText3) LoopText(landingText2, landingText3);
  if (landingText4 && landingText5) LoopText(landingText4, landingText5);
}

function LoopText(Text1: any, Text2: any) {
  if (!Text1 || !Text2 || !Text1.chars || !Text2.chars) return;
  var tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
  const delay = 4;
  const delay2 = delay * 2 + 1;

  tl.fromTo(
    Text2.chars,
    { opacity: 0, y: 80 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power3.inOut",
      y: 0,
      stagger: 0.1,
      delay: delay,
    },
    0
  )
    .fromTo(
      Text1.chars,
      { y: 80 },
      {
        duration: 1.2,
        ease: "power3.inOut",
        y: 0,
        stagger: 0.1,
        delay: delay2,
      },
      1
    )
    .fromTo(
      Text1.chars,
      { y: 0 },
      {
        y: -80,
        duration: 1.2,
        ease: "power3.inOut",
        stagger: 0.1,
        delay: delay,
      },
      0
    )
    .to(
      Text2.chars,
      {
        y: -80,
        duration: 1.2,
        ease: "power3.inOut",
        stagger: 0.1,
        delay: delay2,
      },
      1
    );
}

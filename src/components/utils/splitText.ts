import TextSplitter from "../../utils/textSplitter";  
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function setSplitText() {
  const paras = document.querySelectorAll(".para");
  const titles = document.querySelectorAll(".title");

  const TriggerStart = window.innerWidth <= 1024 ? "top 60%" : "20% 60%";
  const ToggleAction = "play pause resume reverse";

  paras.forEach((para) => {
    const splitter = new TextSplitter(para, {
      type: "words,chars,lines",
      linesClass: "split-line",
    });

    gsap.fromTo(
      splitter.words,
      { autoAlpha: 0, y: 80 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        stagger: 0.02,
        scrollTrigger: {
          trigger: para.parentElement?.parentElement,
          start: TriggerStart,
          toggleActions: ToggleAction,
        },
      }
    );
  });

  titles.forEach((title) => {
    const splitter = new TextSplitter(title, {
      type: "chars,lines",
      linesClass: "split-line",
    });

    gsap.fromTo(
      splitter.chars,
      { autoAlpha: 0, y: 80, rotate: 10 },
      {
        autoAlpha: 1,
        y: 0,
        rotate: 0,
        duration: 0.8,
        stagger: 0.03,
        scrollTrigger: {
          trigger: title.parentElement?.parentElement,
          start: TriggerStart,
          toggleActions: ToggleAction,
        },
      }
    );
  });
}

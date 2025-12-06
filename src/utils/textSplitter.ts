export default class TextSplitter {
  chars: Element[] = [];
  words: Element[] = [];
  lines: Element[] = [];
  elements: Element[] = [];
  selector: string | undefined;
  private originalHTML: Map<Element, string> = new Map();

  constructor(
    target: string | Element | NodeListOf<Element> | Element[],
    vars?: { type?: string; linesClass?: string }
  ) {
    const type = vars?.type || "chars,words,lines";
    const linesClass = vars?.linesClass || "split-line";

    this.elements = this.normalizeTargets(target);
    this.selector = typeof target === "string" ? target : undefined;

    this.elements.forEach((element) => {
      if (!element) return;
      this.originalHTML.set(element, element.innerHTML);

      if (type.includes("words")) this.splitWords(element);
      if (type.includes("chars")) this.splitCharsFromWords(element);
      if (type.includes("lines")) this.splitLines(element, linesClass);
    });
  }

  private normalizeTargets(
    target: string | Element | NodeListOf<Element> | Element[]
  ): Element[] {
    if (typeof target === "string") return Array.from(document.querySelectorAll(target));
    if (target instanceof NodeList) return Array.from(target as NodeListOf<Element>);
    if (Array.isArray(target)) return target;
    if (target) return [target as Element];
    return [];
  }

  private splitWords(element: Element) {
    const text = element.textContent ?? "";
    const parts = text.split(/(\s+)/); // preserve whitespace
    element.innerHTML = "";

    parts.forEach((part) => {
      // whitespace → append as text node (NO SPAN)
      if (/^\s+$/.test(part)) {
        element.appendChild(document.createTextNode(part));
        return;
      }

      // normal word → wrap inside span
      const span = document.createElement("span");
      span.className = "split-word";
      span.textContent = part;
      element.appendChild(span);
    });

    this.words.push(...Array.from(element.querySelectorAll(".split-word")));
  }

  private splitCharsFromWords(element: Element) {
    const words = Array.from(element.querySelectorAll(".split-word"));

    words.forEach((word) => {
      const text = word.textContent ?? "";
      if (text.length === 0) return;

      // create char spans but preserve spaces inside a word (if any)
      word.innerHTML = text
        .split("")
        .map((ch) => `<span class="split-char">${ch}</span>`)
        .join("");

      this.chars.push(...Array.from(word.querySelectorAll(".split-char")));
    });
  }

  private splitLines(element: Element, linesClass: string) {
    // run on next repaint but guard the callback to avoid bubbling exceptions
    requestAnimationFrame(() => {
      try {
        // only consider elements that are still in the document
        if (!document.contains(element)) return;

        const itemsNodeList = element.querySelectorAll(".split-word, .split-char");
        const items = Array.from(itemsNodeList) as Element[];
        if (!items.length) return;

        let currentTop = 0;
        let line: Element[] = [];
        let lines: Element[][] = [];

        items.forEach((item) => {
          // skip detached nodes
          if (!item.isConnected) return;
          const rect = item.getBoundingClientRect();

          if (!currentTop) currentTop = rect.top;

          if (Math.abs(rect.top - currentTop) > 4) {
            if (line.length) lines.push([...line]);
            line = [item];
            currentTop = rect.top;
          } else {
            line.push(item);
          }
        });

        if (line.length) lines.push(line);

        lines.forEach((lineItems) => {
          const wrap = document.createElement("span");
          wrap.className = linesClass;
          wrap.style.display = "block";

          const first = lineItems[0];
          const last = lineItems[lineItems.length - 1];
          const parent = first.parentNode;
          if (!parent) return;

          // Insert wrapper before the first item, then move the entire node range
          // from first to last (including intervening text nodes) into the wrapper.
          parent.insertBefore(wrap, first);

          let node: Node | null = first;
          while (node) {
            const next = node.nextSibling;
            wrap.appendChild(node);
            if (node === last) break;
            node = next;
          }
        });

        this.lines.push(...Array.from(element.querySelectorAll(`.${linesClass}`)));
      } catch (err) {
        // swallow errors here so they don't bubble into unrelated render loops (Three.js etc.)
        // If you need debugging info, temporarily uncomment the next line:
        // console.error('TextSplitter splitLines error:', err);
      }
    });
  }

  revert() {
    this.elements.forEach((element) => {
      const original = this.originalHTML.get(element);
      if (original !== undefined) element.innerHTML = original;
    });

    this.chars = [];
    this.words = [];
    this.lines = [];
    this.originalHTML.clear();
  }
}

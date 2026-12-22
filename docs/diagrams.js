/* ============================================================
   Diagrams.

   Mermaid is bundled in vendor/ rather than loaded from a CDN,
   so diagrams still draw with the wifi off -- same reason the
   markdown renderer is hand-written.

   Write one in any document like this:

       ```mermaid
       flowchart LR
         A[your device] <--> B[server]
       ```
   ============================================================ */

(function () {
  if (typeof mermaid === "undefined") return;

  mermaid.initialize({
    startOnLoad: false,
    theme: "base",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    themeVariables: {
      background: "#faf7f2",
      primaryColor: "#fff",
      primaryTextColor: "#1c1b19",
      primaryBorderColor: "#e8e2d9",
      lineColor: "#8a8178",
      secondaryColor: "#f3f1ed",
      tertiaryColor: "#faf7f2",
      fontSize: "14px",
      // sequence diagrams
      actorBkg: "#fff",
      actorBorder: "#e8e2d9",
      actorTextColor: "#1c1b19",
      signalColor: "#8a8178",
      signalTextColor: "#1c1b19",
      labelBoxBkgColor: "#fff",
      labelBoxBorderColor: "#e8e2d9",
      noteBkgColor: "#fdeceb",
      noteBorderColor: "#e0594b",
      noteTextColor: "#1c1b19",
    },
    flowchart: { curve: "basis", padding: 14 },
    sequence: { actorMargin: 48, width: 150, mirrorActors: false },
  });

  // Draw every diagram on the page, then again whenever new
  // markdown is swapped in.
  window.drawDiagrams = async function (root) {
    const blocks = (root || document).querySelectorAll(
      "pre.mermaid:not([data-drawn])"
    );
    if (!blocks.length) return;

    blocks.forEach(b => b.setAttribute("data-drawn", "1"));
    try {
      await mermaid.run({ nodes: blocks });
    } catch (e) {
      // A broken diagram should not take the page down with it.
      blocks.forEach(b => {
        if (!b.querySelector("svg")) {
          b.removeAttribute("data-drawn");
        }
      });
      console.warn("A diagram could not be drawn:", e.message);
    }
  };

  document.addEventListener("DOMContentLoaded", () => window.drawDiagrams());
})();

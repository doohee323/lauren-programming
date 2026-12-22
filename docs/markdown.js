/* ============================================================
   A small Markdown renderer.

   Deliberately not a library: no CDN means this still works
   with the wifi off. It handles exactly the syntax these
   documents use.

   Shared by docs/index.html and learn/index.html.
   ============================================================ */

/* A small Markdown renderer. Deliberately not a library:
   no CDN means this still works with the wifi off. It handles
   exactly the syntax these four documents use. */

function escapeHtml(s) {
  return s.replace(/&(?![a-zA-Z]+;|#\d+;)/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;");
}

// Inline: code first, so its contents are not processed further.
function inline(s) {
  const code = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => {
    code.push("<code>" + escapeHtml(c) + "</code>");
    return "\u0000" + (code.length - 1) + "\u0000";
  });

  s = escapeHtml(s);
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, href) => {
    // Point .md links at this viewer instead of the raw file
    const m = href.match(/^(\d\d-[a-z]+)\.md$/);
    if (m) return '<a href="#' + m[1] + '">' + text + "</a>";

    // A demo folder or an outside site: open in a new tab so this
    // document stays put
    if (href.startsWith("../") || href.startsWith("http")) {
      return '<a href="' + href + '" target="_blank" rel="noopener">' +
             text + "</a>";
    }
    return '<a href="' + href + '">' + text + "</a>";
  });

  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => code[i]);
}

function render(md) {
  const lines = md.split("\n");
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // A mermaid block becomes a diagram, not a code box.
    if (line.startsWith("```mermaid")) {
      const body = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        body.push(lines[i]); i++;
      }
      i++;
      out.push('<pre class="mermaid">' + escapeHtml(body.join("\n")) + "</pre>");
      continue;
    }

    // A youtube block becomes an embedded player.
    //
    // Only an id goes in -- never a whole URL, never raw HTML.
    // Anything that isn't a plain id is dropped, so a document
    // can't smuggle markup through this.
    if (line.startsWith("```youtube")) {
      const body = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        body.push(lines[i]); i++;
      }
      i++;
      const id = body.join("").trim();
      if (/^[A-Za-z0-9_-]{6,20}$/.test(id)) {
        out.push(
          '<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' +
          id + '" title="YouTube video" loading="lazy" allowfullscreen ' +
          'referrerpolicy="strict-origin-when-cross-origin" ' +
          'allow="accelerometer; clipboard-write; encrypted-media; ' +
          'gyroscope; picture-in-picture"></iframe></div>'
        );
      }
      continue;
    }

    // fenced code
    if (line.startsWith("```")) {
      const body = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        body.push(lines[i]); i++;
      }
      i++;
      out.push("<pre><code>" + escapeHtml(body.join("\n")) + "</code></pre>");
      continue;
    }

    // table: a header row followed by a |---| separator
    if (line.startsWith("|") && (lines[i + 1] || "").match(/^\|[\s:|-]+\|$/)) {
      const cells = r => r.split("|").slice(1, -1).map(c => inline(c.trim()));
      let html = "<table><thead><tr>" +
        cells(line).map(c => "<th>" + c + "</th>").join("") +
        "</tr></thead><tbody>";
      i += 2;
      while (i < lines.length && lines[i].startsWith("|")) {
        html += "<tr>" + cells(lines[i]).map(c => "<td>" + c + "</td>").join("") + "</tr>";
        i++;
      }
      out.push(html + "</tbody></table>");
      continue;
    }

    // blockquote
    if (line.startsWith(">")) {
      const body = [];
      while (i < lines.length && lines[i].startsWith(">")) {
        body.push(lines[i].replace(/^>\s?/, "")); i++;
      }
      out.push("<blockquote>" + render(body.join("\n")) + "</blockquote>");
      continue;
    }

    // headings
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      const n = h[1].length;
      out.push("<h" + n + ">" + inline(h[2]) + "</h" + n + ">");
      i++;
      continue;
    }

    if (line.match(/^---+\s*$/)) { out.push("<hr />"); i++; continue; }

    // lists, including - [ ] checkboxes
    if (line.match(/^\s*([-*]|\d+\.)\s+/)) {
      const ordered = /^\s*\d+\./.test(line);
      let html = ordered ? "<ol>" : "<ul>";
      while (i < lines.length && lines[i].match(/^\s*([-*]|\d+\.)\s+/)) {
        let item = lines[i].replace(/^\s*([-*]|\d+\.)\s+/, "");
        let cls = "";
        const task = item.match(/^\[([ xX])\]\s*(.*)$/);
        if (task) {
          cls = ' class="task"';
          item = '<input type="checkbox" disabled' +
                 (task[1] !== " " ? " checked" : "") + " />" + task[2];
          html += "<li" + cls + ">" + inline(item).replace(/&lt;input/, "<input")
                    .replace(/\/&gt;/, "/>") + "</li>";
        } else {
          html += "<li>" + inline(item) + "</li>";
        }
        i++;
      }
      out.push(html + (ordered ? "</ol>" : "</ul>"));
      continue;
    }

    if (line.trim() === "") { i++; continue; }

    // paragraph
    const para = [];
    while (i < lines.length && lines[i].trim() !== "" &&
           !lines[i].match(/^(#{1,4}\s|```|\||>|---+\s*$)/) &&
           !lines[i].match(/^\s*([-*]|\d+\.)\s+/)) {
      para.push(lines[i]); i++;
    }
    if (para.length) out.push("<p>" + inline(para.join(" ")) + "</p>");
  }

  return out.join("\n");
}

window.renderMarkdown = render;

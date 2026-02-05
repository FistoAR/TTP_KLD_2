const input = document.getElementById("svgInput");
const content = document.getElementById("content");
const exportBtn = document.getElementById("exportSvg");
const rootSvg = document.getElementById("rootSvg");

input.addEventListener("change", () => {
  const file = input.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    content.innerHTML = "";

    const parser = new DOMParser();
    const doc = parser.parseFromString(reader.result, "image/svg+xml");
    const svg = doc.documentElement;

    // Normalize uploaded SVG
    svg.removeAttribute("width");
    svg.removeAttribute("height");
    svg.setAttribute("x", "0");
    svg.setAttribute("y", "0");
    svg.setAttribute("width", "837");
    svg.setAttribute("height", "244");
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");

    content.appendChild(svg);
  };

  reader.readAsText(file);
});

exportBtn.addEventListener("click", () => {
  const serializer = new XMLSerializer();
  let output = serializer.serializeToString(rootSvg);

  if (!output.startsWith("<?xml")) {
    output = '<?xml version="1.0" standalone="no"?>\n' + output;
  }

  const blob = new Blob([output], {
    type: "image/svg+xml;charset=utf-8"
  });

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "label.kld.svg";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

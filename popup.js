function convertToVue(svg) {
  const svgWithClass = svg.replace("<svg", '<svg class="icon"');
  return `<template>
${svgWithClass}
</template>`;
}
document.getElementById("saveBtn").onclick = () => {
  const svg = document.getElementById("svgInput").value.trim();
  if (!svg.startsWith("<svg")) return alert("Invalid SVG");

  const vueTemplate = convertToVue(svg);

  chrome.storage.local.get({ icons: [] }, (res) => {
    const updated = [...res.icons, vueTemplate];
    chrome.storage.local.set({ icons: updated }, () => {
      loadIcons();
    });
  });

  document.getElementById("svgInput").value = "";
};

function loadIcons() {
  chrome.storage.local.get({ icons: [] }, (res) => {
    const grid = document.getElementById("iconGrid");
    grid.innerHTML = "";

    res.icons.forEach((template, index) => {
      const div = document.createElement("div");
      div.className = "icon-box";
      div.innerHTML = template.match(/<svg[\s\S]*?<\/svg>/)[0];
      div.onclick = () => {
        navigator.clipboard.writeText(template);
      };
      grid.appendChild(div);
    });
  });
}

loadIcons();

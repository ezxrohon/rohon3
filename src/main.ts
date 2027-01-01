import "./styles/main.css";
import { site } from "./config/site";

declare global { interface Window { SITE: typeof site } }
window.SITE = site;
document.querySelector("h1")!.textContent = site.name;

const scripts: string[] = ["https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js", "/engine/scene.js", "/engine/tab-scroll.js", "/engine/icon-labels.js", "/engine/sparks.js", "/engine/bubbles.js", "/engine/copy-email.js", "/engine/keys.js", "/engine/skills.js", "/engine/character.js", "/engine/warp.js"];
for (const src of scripts) {
  const el = document.createElement("script");
  el.src = src;
  el.async = false;
  document.body.appendChild(el);
}

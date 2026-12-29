// Shared helpers. Settings live in config.js. No outside libraries are needed.
"use strict";
const site = window.PROPERTY_SITE;
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const peso = number => "₱" + number.toLocaleString("en-PH", { maximumFractionDigits: 2 });
const make = (tag, text = "") => {
  const el = document.createElement(tag);
  el.textContent = text;
  return el;
};
function external(url) {
  const a = make("a");
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
}
const glyphs = {
  whatsapp:'<path d="M4 17.1a9.5 9.5 0 1 1 3.4 3.2L2.5 22Z"/><path fill="currentColor" stroke="none" d="M8.6 6.8c.4-.1.8.1 1 .5l1 2.2c.1.3.1.5-.1.8l-.9 1.1a8.4 8.4 0 0 0 3.6 3.2l.9-1.2c.2-.3.5-.4.9-.2l2.3 1.1c.4.2.4.5.3 1-.3 1.6-1.9 2.4-3.6 2-3.2-.9-6-3.4-7.1-6.5-.5-1.5.1-3.5 1.7-4Z"/>',
  pin:'<path d="M20 10c0 5.8-8 12-8 12S4 15.8 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  play:'<path d="M5 3.5Q5 2 6.4 2.9l14 8.2q1.4.9 0 1.8l-14 8.2Q5 22 5 20.5Z"/>',
  chat:'<path d="M20.8 11.5a8.9 8.9 0 0 1-9 8.6 10 10 0 0 1-3.6-.7l-5.3 1.5 1.5-4.8a8 8 0 0 1-1.5-4.6 9 9 0 0 1 17.9 0Z"/><path d="M8 11.6h.15m3.75 0h.15m3.75 0h.15" stroke-width="2.3"/>',
  left:'<path d="m15 5-7 7 7 7"/>',
  right:'<path d="m9 5 7 7-7 7"/>',
  down:'<path d="M12 3v18m-7-7 7 7 7-7"/>',
  up:'<path d="M12 21V3M5 10l7-7 7 7"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  close:'<path d="M5 5l14 14M5 19 19 5"/>',
  mute:'<path d="M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m0-5-5 5"/>',
  audio:'<path d="M3 9h4l5-4v14l-5-4H3Zm13 0q3 3 0 6m3-9q6 6 0 12"/>',
  calculator:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8m-8 5h.1m3.9 0h.1m3.9 0h.1m-8.1 4h.1m3.9 0h.1m3.9 0v4m-8 0h4"/>',
  land:'<path d="m2 18 7-12 5 8 2.5-4L22 18Zm1 3h18M7 10l2 1 2-1"/><circle cx="18.5" cy="5" r="2.5"/>',
  lots:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2Zm6-2v16m6-14v16"/>',
  doc:'<path d="M5 2h9l5 5v15H5Zm9 0v5h5M9 12h6m-6 5h6"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M8 15l3 3 5-5"/>',
  expand:'<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',
  email:'<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
  facebook:'<path d="M14 22v-9h3l.6-3.7H14V7.6c0-1.3.5-2 2-2h2V2.4l-3-.3q-5 0-5 5.2v2H7V13h3v9"/>',
  phone:'<path d="M4 3h4l2 5-2.5 2a15 15 0 0 0 6.5 6.5l2-2.5 5 2v3c0 1.2-1 2.5-3 2C10 20 4 14 3 6q-.5-3 1-3Z"/>'
};
function icon(name, el = make("i")) {
  el.dataset.icon = name;
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = '<svg viewBox="0 0 24 24" focusable="false">' + glyphs[name] + '</svg>';
  return el;
}
all("[data-icon]").forEach(el => icon(el.dataset.icon, el));
all("[data-logo]").forEach(el => el.src = site.logo);
all("[data-brand]").forEach(el => el.textContent = site.brand);
all("[data-location]").forEach(el => el.textContent = site.location);
all("[data-base]").forEach(el => el.textContent = peso(site.lots[0].rate));
all("[data-sample]").forEach(el => el.hidden = !site.samplePhotos);
$("#year").textContent = new Date().getFullYear();
document.documentElement.style.setProperty("--first", 'url("' + site.panoramas[0] + '")');

// ===== 01 · Cinematic introduction. A click or either arrow key enters the page. =====
const intro = $("#intro");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const reviewIntro = new URLSearchParams(location.search).get("intro") === "1";
let timer, closeTimer, sound, remaining, startedAt;
function syncIntroClock() {
  if (!intro.open || intro.classList.contains("leaving")) return;
  // Hidden tabs shouldn't spend the visitor's time or play the opening off-screen.
  intro.classList.toggle("suspended", document.hidden);
  if (document.hidden && timer !== undefined) {
    remaining = Math.max(0, remaining - (performance.now() - startedAt));
    clearTimeout(timer);
    timer = undefined;
  }
  if (!document.hidden && timer === undefined && remaining !== null) {
    startedAt = performance.now();
    timer = setTimeout(enterSite, remaining);
  }
}
document.addEventListener("visibilitychange", syncIntroClock);
function beginIntro(manual = false) {
  if (intro.open) return;
  remaining = null;
  intro.classList.remove("leaving", "suspended");
  document.body.classList.remove("arrive");
  intro.showModal();
  syncIntroClock();
}
function enterSite() {
  if (!intro.open || intro.classList.contains("leaving")) return;
  clearTimeout(timer);
  timer = undefined;
  intro.classList.add("leaving");
  document.body.classList.add("arrive");
  closeTimer = setTimeout(() => intro.close(), reduced.matches ? 0 : 450);
}
intro.addEventListener("close", () => {
  clearTimeout(timer);
  timer = undefined;
  clearTimeout(closeTimer);
  if (sound) {
    sound.pause();
    sound.currentTime = 0;
    updateSound();
  }
  try { sessionStorage.setItem("hg-intro-seen", "yes"); } catch {}
});
function updateSound() {
  icon(sound.paused ? "mute" : "audio", $("#sound i"));
  $("#sound").setAttribute("aria-label", sound.paused ? "Turn on intro sound" : "Mute intro");
}
if (site.introSound) {
  sound = new Audio();
  sound.preload = "none";
  sound.src = site.introSound;
  $("#sound").hidden = false;
  $("#sound").onclick = async () => {
    try { if (sound.paused) await sound.play(); else sound.pause(); }
    catch { $("#sound").hidden = true; }
    updateSound();
  };
}
$("#enter").onclick = enterSite;
$(".skip-intro")?.remove();
intro.addEventListener("cancel", e => e.preventDefault());
$("#replay").onclick = () => {
  window.scrollTo({top: 0, behavior: "instant"});
  $("#header .brand").focus({preventScroll:true});
  beginIntro(true);
};
let seen = false;
try { seen = !!sessionStorage.getItem("hg-intro-seen"); } catch {}
// The review link and footer replay wait for the arrow or Skip intro.
if (site.showIntro && !location.hash && (reviewIntro || (!seen && !reduced.matches))) {
  beginIntro(reviewIntro);
}

// ===== 02 · Hero controls and mobile navigation =====
let visibleScene = 0;
const two = n => String(n).padStart(2,"0");
const scenes = site.panoramas.map((src, index) => {
  const img = new Image();
  img.alt = "";
  img.fetchPriority = index === 0 ? "high" : "low";
  img.src = src;
  $("#scenes").append(img);
  return img;
});
function showScene(next) {
  visibleScene = (next + scenes.length) % scenes.length;
  scenes.forEach((img,i) => img.classList.toggle("show", i === visibleScene));
  $("#current").textContent = two(visibleScene + 1);
  $(".track span").style.width = (visibleScene + 1) * 100 / scenes.length + "%";
}
$("#count").textContent = two(scenes.length);
$(".scene-controls").hidden = scenes.length < 2;
showScene(0);
$("#scene-prev").onclick = () => showScene(visibleScene - 1);
$("#scene-next").onclick = () => showScene(visibleScene + 1);
function swipe(el, next, prev) {
  let start;
  el.addEventListener("touchstart", e => start = e.touches.length === 1 ? e.touches[0] : null, {passive:true});
  el.addEventListener("touchend", e => {
    if (!start || e.touches.length) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.6) dx<0 ? next() : prev();
  }, {passive:true});
}
swipe($("#home"), () => showScene(visibleScene + 1), () => showScene(visibleScene - 1));
const header = $("#header");
const toggle = $("#toggle");
function showMenu(open) {
  header.classList.toggle("expanded",open);
  toggle.setAttribute("aria-expanded",String(open));
  toggle.setAttribute("aria-label",open ? "Close menu" : "Open menu");
  icon(open ? "close" : "menu",$("#toggle i"));
}
toggle.onclick = () => {
  const open = toggle.getAttribute("aria-expanded") !== "true";
  showMenu(open);
  if (open) $("#menu a").focus({preventScroll:true});
};
document.addEventListener("click",e => {
  if (header.classList.contains("expanded") && (!e.composedPath().includes(header) || e.target.closest("a"))) showMenu(false);
});
document.addEventListener("keydown",e => {
  if (e.key==="Escape" && header.classList.contains("expanded")) { showMenu(false); toggle.focus(); }
});
const menuItems = all("#menu a");
const stops = menuItems.map(link => $(link.hash));
function onScroll() {
  const y = header.offsetHeight + 60;
  header.classList.toggle("solid",window.scrollY > 30);
  document.body.classList.toggle("past-hero", $("#home").getBoundingClientRect().bottom < window.innerHeight * .75);
  const form = $("#inquiry").getBoundingClientRect();
  document.body.classList.toggle("in-form",form.top < window.innerHeight*.65 && form.bottom > y);
  const active = stops.filter(el => el.getBoundingClientRect().top <= y).pop();
  menuItems.forEach((link,i) => {
    if (stops[i] === active) link.setAttribute("aria-current","location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll",onScroll,{passive:true});
window.addEventListener("resize",() => {
  if (innerWidth>990 && header.classList.contains("expanded")) showMenu(false);
  onScroll();
});
window.addEventListener("load",onScroll);

// ===== 03 · Separate lot cards populated from config.js =====
site.lots.forEach((lot,index) => {
  const card = $("#lot-template").content.cloneNode(true);
  card.querySelector("img").src = lot.image;
  card.querySelector("h3").textContent = lot.name;
  card.querySelector("strong").textContent = peso(lot.rate);
  card.querySelector(".lot-info").textContent = lot.description;
  const link = card.querySelector("a");
  link.dataset.intent = "Property details";
  link.dataset.lot = index;
  link.setAttribute("aria-label","Inquire about "+lot.name);
  $("#lot-list").append(card);
});

// ===== 04 · Photo viewer, swipe and keyboard controls =====
let currentPhoto = 0;
const lightbox = $("#lightbox");
function photo(index) {
  currentPhoto = (site.gallery.length + index) % site.gallery.length;
  const [src,alt] = site.gallery[currentPhoto];
  $("#large-photo").src = src;
  $("#large-photo").alt = alt;
  $("#caption").textContent = (currentPhoto+1)+" / "+site.gallery.length+"  ·  "+alt+(site.samplePhotos ? "  ·  Sample photo" : "");
}
site.gallery.forEach(([src,alt],i) => {
  const button = make("button");
  const img = new Image();
  img.alt = alt;
  img.loading = "lazy";
  img.src = src;
  button.append(img,icon("expand"));
  button.setAttribute("aria-label","Enlarge photo of "+alt.toLowerCase());
  button.onclick = () => { photo(i); lightbox.showModal(); };
  $("#gallery-grid").append(button);
});
const nextPhoto = () => photo(currentPhoto+1);
const prevPhoto = () => photo(currentPhoto-1);
$(".next").onclick = nextPhoto;
$(".previous").onclick = prevPhoto;
swipe($(".picture"),nextPhoto,prevPhoto);
lightbox.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") nextPhoto();
  if (e.key === "ArrowLeft") prevPhoto();
});
all(".media").forEach(dialog => {
  dialog.querySelector(".dismiss").onclick = () => dialog.close();
  dialog.addEventListener("click",e => { if (e.target === dialog) dialog.close(); });
});

// ===== 05 · MP4 or YouTube. No video bytes are requested before the first click. =====
const film = $("#cinema");
const player = $("#player");
$("#poster").src = site.videoPoster;
if (site.droneVideo) {
  all("[data-watch-label]").forEach(el => el.textContent = "Watch Drone Tour");
  $("#film-label").textContent = "Drone tour";
}
function playFilm() {
  const src = site.droneVideo || site.sampleReel;
  const yt = src.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?.*?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/);
  const media = make(yt ? "iframe" : "video");
  player.replaceChildren(media);
  $("#film-info").textContent = site.droneVideo ? "Drone tour · "+site.location : "Illustrative photo slideshow · The sample landscapes do not show the property.";
  film.showModal();
  if (yt) {
    media.title = "Property drone tour";
    media.allow = "autoplay; fullscreen; picture-in-picture";
    media.src = "https://www.youtube-nocookie.com/embed/" + yt[1] + "?autoplay=1";
  } else {
    media.controls = true;
    media.playsInline = true;
    media.poster = site.videoPoster;
    media.addEventListener("error", () => {
      const link = external(src);
      link.textContent = "Open the video file";
      link.style.textDecoration = "underline";
      $("#film-info").replaceChildren("Your browser couldn’t play this video. ",link);
    });
    media.src = src;
    media.play().catch(() => {}); // Native controls remain if autoplay is restricted.
  }
}
all("[data-watch]").forEach(btn => btn.onclick = playFilm);
film.addEventListener("close",() => {
  const video = player.querySelector("video");
  if (video) video.pause();
  player.replaceChildren();
});

// ===== 06 · Location. Show the municipality until the exact pin is verified. =====
$("#directions").href = site.directions || "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(site.location+", Philippines");
if (site.directions) {
  $("#directions span").textContent = "Get Directions";
  $("#map-caption").textContent = "Check the route and confirm your visit before traveling.";
}
if (site.mapEmbed) {
  const frame = make("iframe");
  frame.title = "Location map of "+site.location;
  frame.loading = "lazy";
  frame.allowFullscreen = true;
  frame.referrerPolicy = "no-referrer-when-downgrade";
  frame.src = site.mapEmbed;
  $("#map-frame").replaceChildren(frame);
}
site.landmarks.forEach(item => $("#landmarks").append(make("li",item)));

// ===== 07 · Frequently asked questions =====
// Only expose a public Calendly scheduling link. An empty or invalid entry keeps the placeholder.
function getCalendlyLink(value) {
  if (!value) return "";
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || !["calendly.com","www.calendly.com"].includes(url.hostname)
        || url.username || url.password || url.port || !url.pathname.split("/").some(Boolean)) return "";
    return url.href;
  } catch { return ""; }
}
const calendlyURL = getCalendlyLink(site.calendly);
const visitHelp = calendlyURL
  ? "Choose a time on Calendly and complete your booking there. Confirm the meeting point before traveling."
  : "Calendly booking is coming soon. You can prepare a site visit request now. Wait for the team to confirm the date and meeting point before traveling.";
const a = site.answers;
const questions = [
  ["Where is the property located?", "The lots are in "+site.location+", Philippines. Ask for the exact map pin and meeting point when arranging a visit."],
  ["How much does each lot type cost?",site.lots.map(lot=>lot.name+" — "+peso(lot.rate)+" per sqm").join(". ")+". The calculator above can compare total land prices."],
  ["What lot sizes are available?",a.area || "Lot sizes vary by parcel. Include your preferred area in an inquiry and request the latest list of sizes and available lots."],
  ["Are installment plans available?",a.terms || "Payment terms are unconfirmed. Request a written breakdown of the down payment, installment amounts and payment dates."],
  ["How much is the reservation fee?",a.reservation || "Choose “Reservation” in the inquiry form to ask for the current fee and written refund terms. An inquiry alone doesn’t reserve a lot."],
  ["Are the lots titled?",a.titles || "Title details have not been provided. Request the title and parcel documents for the specific lot you are considering."],
  ["Is there electricity and water on site?",a.utilities || "Utility access needs to be checked for each parcel. Ask which connections are in place and what installation would cost."],
  ["How do I schedule a site visit?", "Select “Request a Site Visit”. "+visitHelp],
  ["Are there other fees?",a.fees || "The calculator only includes the land price. Ask for an itemized quotation covering any taxes, transfer charges and documentation fees."]
];
questions.forEach(([q,answer]) => {
  const details = make("details");
  details.append(make("summary",q),make("p",answer));
  $("#questions").append(details);
});

// ===== 08 · Clickable contact information and safe empty states =====
const phoneUrl = site.phone ? "tel:"+site.phone.replace(/[^+0-9]/g,"") : "";
const emailUrl = site.email ? "mailto:"+site.email : "";
// WhatsApp is independent of the phone field. Only use an explicitly supplied number.
function whatsappLink(message) {
  const number = (site.whatsapp || "").trim().replace(/[\s()-]/g,"").replace(/^\+/,"");
  if (!/^[1-9]\d{6,14}$/.test(number)) return "";
  return "https://wa.me/"+number+"?text="+encodeURIComponent(message);
}
const whatsappUrl = whatsappLink("Hello "+site.brand+"! I’m interested in your lots in "+site.location+". Could you send me the latest details?");
const contacts = [
  ["email","Email",site.email,emailUrl],
  ["facebook","Facebook",site.facebook && "View Facebook page",site.facebook],
  ["phone","Phone",site.phone,phoneUrl],
  ["whatsapp","WhatsApp","Chat on WhatsApp",whatsappUrl]
];
contacts.forEach(([symbol,label,text,url]) => {
  const row = url ? external(url) : make("div");
  if (url && !url.startsWith("https:")) row.removeAttribute("target");
  row.append(icon(symbol),make("strong",label),make("span",url ? text : "Coming soon"));
  $("#contacts").append(row);
});
$("#office").textContent = [site.office,site.hours].filter(Boolean).join(" · ");
if (phoneUrl) $("[data-call]").href = phoneUrl;
else $("[data-call] span").textContent = "Contact";
if (whatsappUrl) {
  const shortcut = $("[data-whatsapp]");
  shortcut.href = whatsappUrl;
  shortcut.target = "_blank";
  shortcut.rel = "noopener noreferrer";
  shortcut.setAttribute("aria-label","Chat on WhatsApp");
}
onScroll();
// Main CTA: Book a Call through Calendly.
if (calendlyURL) {
  const secondary = $(".final .actions .outline");
  if (secondary) {
    secondary.href = "#inquiry";
    secondary.textContent = "Ask a Question";
    secondary.removeAttribute("data-intent");
  }

  all(
    '#header .nav-cta, #home .actions > a.btn, ' +
    '.mobile-bar > a.btn, .final .actions > a:first-child, ' +
    'a[data-intent="Site visit"]'
  ).forEach(link => {
    link.href = calendlyURL;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Book a Call";
link.onclick = function (event) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (typeof window.Calendly?.initPopupWidget !== "function") return;
  event.preventDefault();
  window.Calendly.initPopupWidget({ url: calendlyURL });
};
    link.removeAttribute("data-intent");
  });
}

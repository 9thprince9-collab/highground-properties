// ===== Virtual assistant · preset answers only, no API key or data collection =====
"use strict";
const chatButton = $(".chat-open");
const chat = $("#chat");
const reply = $("#reply");
function showChat(open) {
  chat.hidden = !open;
  chatButton.hidden = open;
  chatButton.setAttribute("aria-expanded",String(open));
  if (open) {
    showMenu(false);
    chat.scrollTop = 0;
    $("#chat button").focus({preventScroll:true});
  } else chatButton.focus({preventScroll:true});
}
chatButton.onclick = () => showChat(true);
$("#chat button").onclick = () => showChat(false);
document.addEventListener("keydown",e => {
  if (!chat.hidden && e.key === "Escape") showChat(false);
});
document.addEventListener("click", e => {
  if (!chat.hidden && !e.target.closest("#chat, .chat-open")) showChat(false);
});
const agent = whatsappUrl || site.facebook || phoneUrl || emailUrl;
const topics = [
  ["Lot prices", site.lots.map(lot => lot.name+"\n"+peso(lot.rate)+" / sqm").join("\n\n"),"Compare lots","#properties"],
  ["Location","Our lots are in "+site.location+". Please confirm the precise meeting point before visiting.","See location","#location"],
  ["Lot types","We offer two inner lot categories, corner lots and commercial lots. Ask for the current lot plan to check the dimensions of a specific parcel.","See lot options","#properties"],
  ["Reservation","Choose your preferred lot type and area to ask about availability, reservation fees and requirements. Your inquiry won’t place a hold on a lot.","Request a Reservation","#reservation","Reservation"],
  ["Site visit",visitHelp,"Request a Site Visit","#site-visit","Site visit"],
  ["Talk to an agent",agent ? "Use the link below to reach the team directly." : "WhatsApp is coming soon. You can prepare an inquiry to share with the property team.",
    whatsappUrl ? "Chat on WhatsApp" : agent ? "Contact the team" : "Prepare an inquiry",agent || "#inquiry","Property details"]
];
reply.textContent = "Welcome to "+site.brand+"! What would you like to know about the lots in "+site.location+"?";
topics.forEach(([label,answer,action,target,intent]) => {
  const button = make("button",label);
  button.type = "button";
  button.setAttribute("aria-pressed","false");
  button.onclick = () => {
    all(".topics button").forEach(el => el.setAttribute("aria-pressed",String(el===button)));
    const link = make("a",action);
    link.href = target;
    if (target.startsWith("https://")) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
    link.onclick = () => {
      if (intent && target.startsWith("#")) prepareInquiry(intent);
      showChat(false);
    };
    reply.replaceChildren(document.createTextNode(answer),link);
    chat.scrollTop = 0;
  };
  $(".topics").append(button);
});

// ===== 01 · Live price calculator =====
"use strict";
const calcType = $("#calc-type");
const calcArea = $("#calc-area");
const reason = $("#purpose");
const choice = $("#interest");
const preferred = $("#preferred-area");
const inquiryForm = $("#inquiry-form");
const formSlot = $("#form-slot");
site.lots.forEach((lot,index) => {
  calcType.add(new Option(lot.name,index));
  choice.add(new Option(lot.name,index));
});
function estimate() {
  const lot = site.lots[calcType.value];
  const sqm = calcArea.valueAsNumber;
  const valid = calcArea.validity.valid && Number.isSafeInteger(Math.round(sqm * lot.rate * 100));
  $("#calc-total").textContent = valid ? peso(lot.rate * sqm) : "—";
  $("#calculation").textContent = valid ? sqm.toLocaleString("en-PH")+" sqm × "+peso(lot.rate)+" / sqm" : "";
  $("#area-error").textContent = valid ? "" : "Enter a positive area with up to two decimal places.";
  calcArea.setAttribute("aria-invalid",String(!valid));
  $("#request-reservation").disabled = !valid;
}
calcType.addEventListener("change",estimate);
calcArea.addEventListener("input",estimate);
estimate();

// ===== 02 · Carry selections into the inquiry =====
const visitPanel = $("#visit-panel");
if (calendlyURL) {
  const booking = $("#calendly-link");
  booking.href = calendlyURL;
  booking.hidden = false;
  $("#visit-status").textContent = "Choose a time and finish booking on Calendly. For questions about the lot, use the inquiry form below.";
}
function displayInquiryOptions() {
  const isReservation = reason.value === "Reservation";
  visitPanel.hidden = reason.value !== "Site visit";
  $("#reservation-note").hidden = !isReservation;
  if (isReservation) reason.setAttribute("aria-describedby","reservation-note");
  else reason.removeAttribute("aria-describedby");
  if (!site.jotform) {
    $("#form-action").textContent = isReservation ? "Prepare Reservation Inquiry"
      : reason.value === "Site visit" ? "Prepare Visit Request" : "Prepare My Inquiry";
  }
}
reason.addEventListener("change", displayInquiryOptions);
function editInquiry() {
  inquiryForm.hidden = false;
  $("#inquiry-result").hidden = true;
  $("#copy-status").textContent = "";
  formSlot.replaceChildren();
}
function prepareInquiry(intent,lot = "",area = "") {
  // Keep a partly filled form open unless the visitor chooses Edit preferences.
  if (formSlot.querySelector("iframe")) {
    visitPanel.hidden = intent !== "Site visit";
    $("#copy-status").textContent = "Your current form is still open. To start with different preferences, choose Edit preferences.";
    return;
  }
  editInquiry();
  reason.value = intent;
  choice.value = String(lot);
  preferred.value = area;
  displayInquiryOptions();
}
$("#edit-choice").onclick = () => {
  if (formSlot.querySelector("iframe") && !window.confirm("Editing preferences will clear the current form. Continue?")) return;
  editInquiry();
  displayInquiryOptions();
  reason.focus({preventScroll:true});
};
$("#request-reservation").onclick = () => {
  prepareInquiry("Reservation",calcType.value,calcArea.value);
  location.hash = "reservation";
  $("#reservation").scrollIntoView();
};
all("[data-intent]").forEach(link => link.addEventListener("click",() => {
  prepareInquiry(link.dataset.intent,link.dataset.lot);
}));
function openInquiryLink() {
  if (location.hash === "#site-visit" && reason.value !== "Site visit") prepareInquiry("Site visit");
  if (location.hash === "#reservation" && reason.value !== "Reservation") prepareInquiry("Reservation");
}
window.addEventListener("hashchange",openInquiryLink);
openInquiryLink();
displayInquiryOptions();

// ===== 03 · Build the Jotform address. Never add a buyer's personal data to a URL. =====
function buildFormURL(lot,area) {
  const url = new URL(site.jotform);
  const fields = site.fields;
  const set = (key,value) => { if (key && value) url.searchParams.set(key,value); };
  set(fields.lot,lot?.name);
  set(fields.area,area);
  set(fields.reason,reason.value);
  if (lot && area) set(fields.price,String(Math.round(lot.rate * Number(area) * 100)/100));
  if (site.forwardUTM) {
    const campaign = new URLSearchParams(location.search);
    for (const key of ["utm_source","utm_medium","utm_campaign","utm_content","utm_term"]) {
      set(key,campaign.get(key)?.slice(0,180));
    }
  }
  return url.href;
}
if (site.jotform) {
  $("#form-mode").textContent = "Continue to our Jotform to enter your contact information and send your inquiry.";
  $("#form-action").textContent = "Continue to Inquiry Form";
} else {
  $("#form-mode").textContent = "Online submissions aren’t connected yet. You can prepare and copy a message here. Nothing is sent or saved.";
}
inquiryForm.addEventListener("submit",e => {
  e.preventDefault();
  const lot = site.lots[choice.value];
  const area = preferred.value;
  formSlot.replaceChildren();
  if (site.jotform) {
    try {
      const url = buildFormURL(lot,area);
      if (!url.startsWith("https://")) throw new Error("Use an HTTPS form link");
      const frame = make("iframe");
      frame.title = "HighGroundProperties inquiry form";
      frame.src = url;
      frame.referrerPolicy = "no-referrer";
      const link = external(url);
      link.textContent = "Open Jotform in a new tab";
      link.className = "text-link";
      formSlot.append(frame,link);
    } catch {
      formSlot.append(make("p","The inquiry form link needs updating. Please contact the team directly."));
      copyableMessage(lot,area);
    }
  } else copyableMessage(lot,area);
  inquiryForm.hidden = true;
  $("#inquiry-result").hidden = false;
  $("#edit-choice").focus({preventScroll:true});
  $(".inquiry-box").scrollIntoView({block:"start"});
});

// ===== 04 · Copyable draft when no Jotform is configured =====
function copyableMessage(lot,area) {
  const request = {
    "Property details":"Please send me availability, photos and payment terms.",
    "Site visit":"I’d like to arrange a site visit. Could you share possible dates and the meeting point?",
    "Reservation":"I’d like to request a reservation. Could you confirm lot availability and share the reservation fee, required documents and next steps?"
  };
  let message = "Hello "+site.brand+"! I’m interested in "+(lot ? "a "+lot.name : "land")+" in "+site.location+". ";
  if (area) message += "My preferred area is "+area+" sqm. ";
  if (lot && area) message += "My estimated land price is "+peso(Number(area)*lot.rate)+". ";
  message += request[reason.value];
  const draft = make("textarea");
  draft.readOnly = true;
  draft.value = message;
  draft.setAttribute("aria-label","Your inquiry draft");
  const copy = make("button","Copy Inquiry");
  copy.type = "button";
  copy.className = "btn primary";
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(message);
      $("#copy-status").textContent = "Copied. Paste this into a message to send it.";
    } catch {
      draft.focus();
      draft.select();
      $("#copy-status").textContent = "Select Copy on your device, then paste the text into a message.";
    }
  };
  formSlot.append(make("p","Your draft is ready. No message has been sent."),draft,copy);
  if (whatsappUrl) {
    const action = external(whatsappLink(message));
    action.textContent = "Open WhatsApp Draft";
    action.className = "btn line";
    formSlot.append(action);
  }
  if (site.email || phoneUrl) {
    const action = make("a",site.email ? "Open Email Draft" : "Call the Team");
    action.href = site.email ? emailUrl+"?subject=Property%20inquiry&body="+encodeURIComponent(message) : phoneUrl;
    action.className = "btn line";
    formSlot.append(action);
  }
}

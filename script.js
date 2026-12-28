"use strict";

/** Validate a booking request. Pure and testable (see tests/booking.test.js).
 *  @returns {{ok:true, days:number} | {ok:false, error:string}} */
function validateBooking(name, from, to, today) {
  if (!name || name.trim().length < 2) return { ok: false, error: "Please enter your full name." };
  const parse = (value) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return null;
    const [y, m, d] = value.split("-").map(Number);
    const date = new Date(Date.UTC(y, m - 1, d));
    // Reject impossible calendar dates such as 2026-02-30.
    if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) return null;
    return date;
  };
  const start = parse(from), end = parse(to);
  if (!start || !end) return { ok: false, error: "Please use real dates in yyyy-mm-dd format." };
  const todayUtc = today ? parse(today) : (() => { const n = new Date(); return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())); })();
  if (start < todayUtc) return { ok: false, error: "The start date cannot be in the past." };
  if (end < start) return { ok: false, error: "The end date must be on or after the start date." };
  const days = Math.max(1, Math.round((end - start) / 86400000));
  return { ok: true, days };
}

function selectItem(btn) {
  const li = btn.parentElement;
  document.getElementById("formTitle").textContent = `Book: ${li.getAttribute("data-name")}`;
  document.getElementById("itemType").value = li.getAttribute("data-type");
  document.getElementById("itemName").value = li.getAttribute("data-name");
  document.getElementById("customerName").value = "";
  document.getElementById("dateFrom").value = "";
  document.getElementById("dateTo").value = "";
  document.getElementById("bookingError").textContent = "";
  document.getElementById("bookingFormContainer").style.display = "flex";
  document.getElementById("customerName").focus();
}

function closeForm() {
  document.getElementById("bookingFormContainer").style.display = "none";
}

function submitBooking(event) {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const from = document.getElementById("dateFrom").value;
  const to = document.getElementById("dateTo").value;
  const type = document.getElementById("itemType").value;
  const itemName = document.getElementById("itemName").value;
  const result = validateBooking(name, from, to);
  if (!result.ok) {
    document.getElementById("bookingError").textContent = result.error;
    return;
  }
  const li = document.createElement("li");
  li.textContent = `${type}: ${itemName} | Name: ${name} | From: ${from} To: ${to} (${result.days} day${result.days === 1 ? "" : "s"})`;
  document.getElementById("bookingsList").appendChild(li);
  closeForm();
}

if (typeof document !== "undefined") {
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeForm();
  });
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { validateBooking };
}

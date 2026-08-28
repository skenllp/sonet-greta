(function () {
  "use strict";

  /* ---------- Opening invitation ---------- */
  var opening = document.getElementById("cover");
  var openBtn = document.getElementById("openInvitationBtn");
  var site = document.getElementById("site");

  function openInvitation() {
    document.documentElement.classList.remove("no-scroll");
    document.body.classList.remove("no-scroll");
    opening.classList.add("closed");
    site.classList.remove("site-hidden");
    site.classList.add("revealed");
    setTimeout(function () {
      opening.setAttribute("aria-hidden", "true");
    }, 900);
  }

  if (openBtn) {
    openBtn.addEventListener("click", openInvitation);
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* ---------- Countdown to 12 Sept 2026, 4:00 PM IST ---------- */
  var WEDDING_DATE = new Date("2026-09-12T16:00:00+05:30").getTime();
  var elDays = document.getElementById("cdDays");
  var elHours = document.getElementById("cdHours");
  var elMins = document.getElementById("cdMins");
  var elSecs = document.getElementById("cdSecs");

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function tickCountdown() {
    var now = Date.now();
    var diff = WEDDING_DATE - now;
    if (diff <= 0) {
      if (elDays) elDays.textContent = "00";
      if (elHours) elHours.textContent = "00";
      if (elMins) elMins.textContent = "00";
      if (elSecs) elSecs.textContent = "00";
      return;
    }
    var d = Math.floor(diff / (1000 * 60 * 60 * 24));
    var h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    var m = Math.floor((diff / (1000 * 60)) % 60);
    var s = Math.floor((diff / 1000) % 60);
    if (elDays) elDays.textContent = pad(d);
    if (elHours) elHours.textContent = pad(h);
    if (elMins) elMins.textContent = pad(m);
    if (elSecs) elSecs.textContent = pad(s);
  }
  if (elDays) {
    tickCountdown();
    setInterval(tickCountdown, 1000);
  }

  /* ---------- Lightbox gallery ---------- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lbImg");
  var galleryItems = document.querySelectorAll(".g-item img");
  var lightboxClose = document.getElementById("lbClose");

  galleryItems.forEach(function (img) {
    img.addEventListener("click", function () {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add("open");
    });
  });
  function closeLightbox() {
    lightbox.classList.remove("open");
  }
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });

  /* ---------- Add to Calendar (.ics download) ---------- */
  var addCalBtn = document.getElementById("addCalBtn");
  if (addCalBtn) {
    addCalBtn.addEventListener("click", function () {
      var ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Wedding Invitation//EN",
        "BEGIN:VEVENT",
        "UID:sonet-greta-holymass-20260912@wedding",
        "DTSTAMP:20260828T000000Z",
        "DTSTART:20260912T103000Z",
        "DTEND:20260912T120000Z",
        "SUMMARY:Sonet \\& Greta - Holy Mass",
        "LOCATION:St. John the Baptist Church\\, Moonnumury",
        "DESCRIPTION:Holy Mass at 4:00 PM IST\\, St. John the Baptist Church\\, Moonnumury",
        "END:VEVENT",
        "BEGIN:VEVENT",
        "UID:sonet-greta-reception-20260912@wedding",
        "DTSTAMP:20260828T000000Z",
        "DTSTART;VALUE=DATE:20260912",
        "DTEND;VALUE=DATE:20260913",
        "SUMMARY:Sonet \\& Greta - Reception",
        "LOCATION:Eden Banquet Hall\\, Kodungallur",
        "DESCRIPTION:Reception at Eden Banquet Hall\\, Kodungallur (time to be announced)",
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");
      var blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "Sonet-and-Greta-Wedding.ics";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }
})();

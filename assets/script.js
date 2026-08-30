(function () {
  "use strict";

  /* ---------- Loading screen -> Cover screen -> Open invitation ---------- */
  var loader = document.getElementById("loader");
  var opening = document.getElementById("cover");
  var openBtn = document.getElementById("openInvitationBtn");
  var site = document.getElementById("site");
  var bgMusic = document.getElementById("bgMusic");

  document.documentElement.classList.add("no-scroll");
  document.body.classList.add("no-scroll");

  /* Falling petals inside the cover screen, matching the reference's
     randomized petal field (14 petals, 4 gold/rose/sage tones). */
  function buildPetals() {
    var field = document.getElementById("petalField");
    if (!field) return;
    var colors = ["#e2cf9c", "#cfa3a3", "#a9bb98", "#d4bc7c"];
    var count = 14;
    for (var i = 0; i < count; i++) {
      var left = (i * 100) / count + Math.random() * (100 / count);
      var delay = Math.random() * 12;
      var duration = 11 + Math.random() * 8;
      var size = 10 + Math.random() * 8;
      var swayDuration = duration;
      var color = colors[i % colors.length];

      var petal = document.createElement("div");
      petal.className = "petal";
      petal.style.left = left + "%";
      petal.style.width = size + "px";
      petal.style.height = size + "px";
      petal.style.animationDuration = duration + "s, " + swayDuration + "s";
      petal.style.animationDelay = delay + "s, " + delay + "s";

      petal.innerHTML =
        '<svg width="100%" height="100%" viewBox="0 0 24 24" fill="' +
        color +
        '" style="opacity:.9">' +
        [0, 72, 144, 216, 288]
          .map(function (rot) {
            return (
              '<ellipse cx="12" cy="6.8" rx="3" ry="4.6" transform="rotate(' +
              rot +
              ' 12 12)"></ellipse>'
            );
          })
          .join("") +
        '<circle cx="12" cy="12" r="2.1" fill="#9c7f3a"></circle></svg>';
      field.appendChild(petal);
    }
  }
  buildPetals();

  /* Loading screen shows for ~2.2s (matching the reference timing),
     then fades into the cover screen. */
  setTimeout(function () {
    if (loader) {
      loader.classList.add("fade-out");
      setTimeout(function () {
        loader.classList.add("gone");
      }, 800);
    }
    if (opening) opening.classList.add("visible");
  }, 2200);

  function openInvitation() {
    document.documentElement.classList.remove("no-scroll");
    document.body.classList.remove("no-scroll");
    opening.classList.add("closed");
    site.classList.remove("site-hidden");
    site.classList.add("revealed");
    if (bgMusic) {
      bgMusic.play().catch(function () {});
      var musicBtn = document.getElementById("musicBtn");
      var icOn = document.getElementById("icOn");
      var icOff = document.getElementById("icOff");
      if (icOn) icOn.style.display = "";
      if (icOff) icOff.style.display = "none";
    }
    setTimeout(function () {
      opening.setAttribute("aria-hidden", "true");
      opening.classList.add("gone");
    }, 900);
  }

  if (openBtn) {
    openBtn.addEventListener("click", openInvitation);
  }

  /* ---------- Save the Date: tap envelope to reveal ---------- */
  var stdTapBtn = document.getElementById("stdTapBtn");
  var stdEnv = document.getElementById("stdEnv");
  var stdCard = document.getElementById("stdCard");
  var stdCalDiv = document.getElementById("stdCalDiv");

  function revealDate() {
    if (stdCard) stdCard.classList.add("open");
    if (stdEnv) stdEnv.classList.add("faded");
    if (stdTapBtn) stdTapBtn.style.display = "none";
    if (stdCalDiv) stdCalDiv.style.display = "block";
  }
  if (stdTapBtn) stdTapBtn.addEventListener("click", revealDate);
  if (stdEnv) stdEnv.addEventListener("click", revealDate);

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


/* ══════════════════════════════════════════════════════════════
   PRESET BLESSINGS & WHATSAPP
   ══════════════════════════════════════════════════════════════ */
(function() {
  const writeCustomBtn = document.getElementById("writeCustomBtn");
  const presetBlessings = document.getElementById("presetBlessings");
  const wishMsg = document.getElementById("wishMsg");
  const wishName = document.getElementById("wishName");
  const sendWishBtn = document.getElementById("sendWishBtn");
  const presetButtons = document.querySelectorAll(".preset-btn");
  
  let selectedBlessing = "";
  let isCustomMode = false;
  
  // Initially show presets, hide textarea
  if (wishMsg && presetBlessings) {
    wishMsg.parentElement.style.display = "none";
  }
  
  // Write Custom button toggle
  if (writeCustomBtn) {
    writeCustomBtn.addEventListener("click", function() {
      isCustomMode = !isCustomMode;
      if (isCustomMode) {
        wishMsg.parentElement.style.display = "block";
        presetBlessings.style.display = "none";
        writeCustomBtn.textContent = "← BACK TO PRESETS";
        selectedBlessing = "";
      } else {
        wishMsg.parentElement.style.display = "none";
        presetBlessings.style.display = "flex";
        writeCustomBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg> WRITE CUSTOM';
        wishMsg.value = "";
      }
    });
  }
  
  // Preset blessing selection
  presetButtons.forEach(function(btn) {
    btn.addEventListener("click", function() {
      presetButtons.forEach(function(b) {
        b.classList.remove("selected");
      });
      btn.classList.add("selected");
      selectedBlessing = btn.getAttribute("data-blessing");
    });
  });
  
  // Send blessing via WhatsApp
  if (sendWishBtn) {
    sendWishBtn.addEventListener("click", function() {
      const name = wishName.value.trim();
      let message = "";
      
      if (isCustomMode) {
        message = wishMsg.value.trim();
      } else {
        message = selectedBlessing;
      }
      
      if (!name) {
        alert("Please enter your name");
        return;
      }
      
      if (!message) {
        alert("Please select a blessing or write a custom message");
        return;
      }
      
      // Format WhatsApp message
      const whatsappMessage = `*${name}*\n\n${message}\n\n— Blessings for Sonet & Greeta`;
      const whatsappNumber = "918606111281";
      const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
      
      // Open WhatsApp
      window.open(whatsappURL, "_blank");
    });
  }
})();

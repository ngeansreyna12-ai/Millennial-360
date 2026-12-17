const units = [
  [
    "STUDIO",
    "Studio Residence",
    "US$850/MONTH",
    "A well-composed urban retreat for one or two, with living, sleeping and kitchen zones.",
    "1 bathroom",
    "50 sqm",
    [
      "images/photo-01.jpg",
      "images/photo-07.jpg",
      "images/photo-08.jpg",
      "images/photo-09.jpg",
      "images/photo-10.jpg",
    ],
  ],
  [
    "ONE BEDROOM",
    "One Bedroom Residence",
    "US$1,150/MONTH",
    "Comfortable living with a separate bedroom.",
    "1 bed \u00b7 1 bath",
    "62 sqm",
    [
      "images/photo-02.jpg",
      "images/photo-11.jpg",
      "images/photo-12.jpg",
      "images/photo-13.jpg",
      "images/photo-14.jpg",
    ],
  ],
  [
    "TWO BEDROOM",
    "Two Bedroom Residence",
    "ENQUIRE FOR RATES",
    "Generous open-plan living for city life.",
    "2 bedrooms",
    "107 sqm",
    [
      "images/photo-03.jpg",
      "images/photo-15.jpg",
      "images/photo-16.jpg",
      "images/photo-17.jpg",
      "images/photo-18.jpg",
      "images/photo-19.jpg",
      "images/photo-20.jpg",
    ],
  ],
  [
    "FOUR BEDROOM",
    "Four Bedroom Penthouse",
    "NOT AVAILABLE FOR RENT",
    "Spacious duplex living.",
    "4 bedrooms",
    "240 sqm",
    ["images/photo-21.png"],
  ],
  [
    "FIVE BEDROOM",
    "Five Bedroom Penthouse",
    "NOT AVAILABLE FOR RENT",
    "Expansive penthouse residence.",
    "5 bedrooms",
    "302 sqm",
    ["images/photo-22.png"],
  ],
];
let room = 0,
  photo = 0,
  previous = null;
const modal = document.getElementById("modal"),
  dialog = modal.querySelector(".dialog"),
  facility = document.getElementById("facilityModal");
function show() {
  let images = units[room][6];
  photo = (photo + images.length) % images.length;
  document.getElementById("mainImage").src = images[photo];
  document.getElementById("count").textContent =
    "Photo " + (photo + 1) + " of " + images.length;
  let t = document.getElementById("thumbs");
  t.replaceChildren();
  images.forEach((src, i) => {
    let b = document.createElement("button");
    b.className = i === photo ? "active" : "";
    b.setAttribute("aria-label", "Photo " + (i + 1));
    let im = document.createElement("img");
    im.src = src;
    im.alt = "";
    b.append(im);
    b.onclick = () => {
      photo = i;
      show();
    };
    t.append(b);
  });
  document.getElementById("prev").hidden = images.length < 2;
  document.getElementById("next").hidden = images.length < 2;
}
function openRoom(i) {
  previous = document.activeElement;
  room = i;
  photo = 0;
  let x = units[i];
  for (let [id, v] of [
    ["type", x[0]],
    ["title", x[1]],
    ["price", x[2]],
    ["desc", x[3]],
    ["bath", x[4]],
    ["area", x[5]],
  ])
    document.getElementById(id).textContent = v;
  show();
  modal.hidden = false;
  document.body.classList.add("lock");
  dialog.focus();
}
function closeRoom() {
  modal.hidden = true;
  document.body.classList.remove("lock");
  if (previous) previous.focus();
}
function closeFacility() {
  facility.hidden = true;
  document.body.classList.remove("lock");
  if (previous) previous.focus();
}
document
  .querySelectorAll("[data-i]")
  .forEach((b) => (b.onclick = () => openRoom(+b.dataset.i)));
document.getElementById("facilities").onclick = () => {
  previous = document.activeElement;
  facility.hidden = false;
  document.body.classList.add("lock");
  facility.querySelector(".dialog").focus();
};
document.getElementById("facilityClose").onclick = closeFacility;
document.getElementById("close").onclick = closeRoom;
document.getElementById("prev").onclick = () => {
  photo--;
  show();
};
document.getElementById("next").onclick = () => {
  photo++;
  show();
};
document.getElementById("enquire").onclick = closeRoom;
modal.onclick = (e) => {
  if (e.target === modal) closeRoom();
};
facility.onclick = (e) => {
  if (e.target === facility) closeFacility();
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!modal.hidden) closeRoom();
    if (!facility.hidden) closeFacility();
  }
  if (!modal.hidden && e.key === "ArrowLeft") {
    photo--;
    show();
  }
  if (!modal.hidden && e.key === "ArrowRight") {
    photo++;
    show();
  }
});

const facilityImages = ["images/photo-06.jpg", "images/photo-23.jpg"];
const facilityLabels = ["Fitness centre", "Rooftop swimming pool"];
let facilityIndex = 0;
function renderFacility() {
  facilityIndex =
    (facilityIndex + facilityImages.length) % facilityImages.length;
  const img = document.getElementById("facilityPhoto");
  img.src = facilityImages[facilityIndex];
  img.alt = facilityLabels[facilityIndex];
  document.getElementById("facilityCaption").textContent =
    facilityLabels[facilityIndex] +
    " · Photo " +
    (facilityIndex + 1) +
    " of " +
    facilityImages.length;
  const thumbs = document.getElementById("facilityThumbs");
  thumbs.replaceChildren();
  facilityImages.forEach((src, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = i === facilityIndex ? "active" : "";
    b.setAttribute("aria-label", "View " + facilityLabels[i]);
    const im = document.createElement("img");
    im.src = src;
    im.alt = "";
    b.append(im);
    b.addEventListener("click", () => {
      facilityIndex = i;
      renderFacility();
    });
    thumbs.append(b);
  });
}
document.getElementById("facilityPrev").addEventListener("click", () => {
  facilityIndex--;
  renderFacility();
});
document.getElementById("facilityNext").addEventListener("click", () => {
  facilityIndex++;
  renderFacility();
});
renderFacility();
document.addEventListener("keydown", (e) => {
  if (document.getElementById("facilityModal").hidden) return;
  if (e.key === "ArrowLeft") {
    facilityIndex--;
    renderFacility();
  }
  if (e.key === "ArrowRight") {
    facilityIndex++;
    renderFacility();
  }
});

facilityImages.push(
  ...["images/photo-24.jpg", "images/photo-25.jpg", "images/photo-26.jpg"],
);
facilityLabels.push(
  "Wood-lined sauna",
  "Tiled steam room",
  "Indoor golf practice area",
);
renderFacility();

(function () {
  const form = document.getElementById("inquiryForm"),
    status = document.getElementById("inquiryStatus");
  function details() {
    const d = new FormData(form);
    return (
      "Millennial 360 - Private Viewing Inquiry\n\n" +
      [
        ["Name", "name"],
        ["Email", "email"],
        ["Phone / WhatsApp", "phone"],
        ["Residence", "residence"],
        ["Preferred date", "date"],
        ["Preferred time", "time"],
        ["Additional details", "message"],
      ]
        .map(
          ([label, key]) =>
            label + ": " + (String(d.get(key) || "").trim() || "Not specified"),
        )
        .join("\n")
    );
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const subject = encodeURIComponent("Millennial 360 - Viewing Inquiry");
    const body = encodeURIComponent(details());
    status.textContent =
      "Your email application should open with the completed inquiry. Please enter your consultant’s email address and send it. If nothing opens, use “Copy inquiry details instead”.";
    window.location.href = "mailto:?subject=" + subject + "&body=" + body;
  });
  document
    .getElementById("copyInquiry")
    .addEventListener("click", async function () {
      if (!form.reportValidity()) return;
      try {
        await navigator.clipboard.writeText(details());
        status.textContent =
          "Inquiry details copied. Paste them into an email or message to your property consultant.";
      } catch (e) {
        const ta = document.createElement("textarea");
        ta.value = details();
        ta.style.width = "100%";
        ta.rows = 8;
        ta.setAttribute("aria-label", "Copy your inquiry");
        status.textContent = "Select and copy the inquiry details below.";
        status.after(ta);
        ta.focus();
        ta.select();
      }
    });
})();

units[3][6].push(
  ...[
    "images/photo-27.jpg",
    "images/photo-28.jpg",
    "images/photo-29.jpg",
    "images/photo-30.jpg",
    "images/photo-31.jpg",
  ],
);

units[3][6].push(...["images/photo-04.jpg", "images/photo-32.jpg"]);

if (units[3] && units[3][6] && units[3][6].length > 1) {
  units[3][6].shift();
}

if (units[3] && units[3][6] && units[3][6].length > 1) {
  const first = units[3][6].shift();
  units[3][6].push(first);
}

if (units[3] && units[3][6] && units[3][6].length === 7) {
  const g = units[3][6];
  units[3][6] = [g[1], g[0], ...g.slice(2)];
}

(function () {
  if (!units[3]) return;
  units[3][6] = [];
  const card = document.querySelector('[data-i="3"]');
  if (card) {
    const photo = card.querySelector("img");
    if (photo) {
      const placeholder = document.createElement("div");
      placeholder.className = "penthouse-placeholder";
      placeholder.textContent = "Four Bedroom Penthouse";
      photo.replaceWith(placeholder);
    }
  }
  const originalOpenRoom = openRoom;
  openRoom = function (i) {
    if (i === 3) {
      const x = units[i];
      previous = document.activeElement;
      document.getElementById("type").textContent = x[0];
      document.getElementById("title").textContent = x[1];
      document.getElementById("desc").textContent = x[3];
      document.getElementById("bath").textContent = x[4];
      document.getElementById("area").textContent = x[5];
      document.getElementById("price").textContent = x[2];
      const main = document.getElementById("mainImage");
      main.removeAttribute("src");
      main.alt = "No photographs available";
      main.style.display = "none";
      document.getElementById("thumbs").replaceChildren();
      document.getElementById("count").textContent = "No photos available";
      document.getElementById("prev").hidden = true;
      document.getElementById("next").hidden = true;
      document.querySelector(".gallery").classList.add("gallery-empty");
      modal.hidden = false;
      document.body.classList.add("lock");
      dialog.focus();
    } else {
      document.getElementById("mainImage").style.display = "";
      document.querySelector(".gallery").classList.remove("gallery-empty");
      originalOpenRoom(i);
    }
  };
  document
    .querySelectorAll("[data-i]")
    .forEach((b) => (b.onclick = () => openRoom(+b.dataset.i)));
})();

(function () {
  const photos = ["images/photo-33.jpg", "images/photo-34.jpg"];
  units[3][6] = photos;
  const card = document.querySelector('[data-i="3"]');
  if (card) {
    const placeholder = card.querySelector(".penthouse-placeholder");
    if (placeholder) {
      const img = document.createElement("img");
      img.src = photos[0];
      img.alt = "Four Bedroom Penthouse dining and kitchen";
      placeholder.replaceWith(img);
    }
  }
  openRoom = function (i) {
    previous = document.activeElement;
    room = i;
    photo = 0;
    const x = units[i];
    for (const [id, v] of [
      ["type", x[0]],
      ["title", x[1]],
      ["price", x[2]],
      ["desc", x[3]],
      ["bath", x[4]],
      ["area", x[5]],
    ])
      document.getElementById(id).textContent = v;
    const main = document.getElementById("mainImage");
    const gallery = document.querySelector(".gallery");
    if (x[6].length) {
      main.style.display = "";
      gallery.classList.remove("gallery-empty");
      show();
    } else {
      main.style.display = "none";
      main.removeAttribute("src");
      document.getElementById("thumbs").replaceChildren();
      document.getElementById("count").textContent = "No photos available";
      document.getElementById("prev").hidden = true;
      document.getElementById("next").hidden = true;
      gallery.classList.add("gallery-empty");
    }
    modal.hidden = false;
    document.body.classList.add("lock");
    dialog.focus();
  };
  document
    .querySelectorAll("[data-i]")
    .forEach((b) => (b.onclick = () => openRoom(Number(b.dataset.i))));
})();

units[3][6].push(...["images/photo-35.jpg", "images/photo-36.jpg"]);

units[3][6].push(
  ...[
    "images/photo-37.jpg",
    "images/photo-38.jpg",
    "images/photo-39.jpg",
    "images/photo-40.jpg",
    "images/photo-41.jpg",
  ],
);

units[4][6] = [
  "images/photo-42.jpg",
  "images/photo-43.jpg",
  "images/photo-44.jpg",
];

units[4][6].push(...["images/photo-45.jpg", "images/photo-46.jpg"]);

units[4][6].unshift("images/photo-05.jpg");

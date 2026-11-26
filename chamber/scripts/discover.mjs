import { attractions } from "../data/attractions.mjs";

const discoverGrid = document.querySelector("#discover-grid");
const discoverStatus = document.querySelector("#discover-status");
const visitMessage = document.querySelector("#visit-message");
const lastVisitKey = "germiston-chamber-discover-last-visit";

function createAttractionCard(place) {
  const card = document.createElement("article");
  card.className = `discover-card discover-card--${place.area}`;

  const heading = document.createElement("h2");
  heading.textContent = place.name;

  const figure = document.createElement("figure");
  const image = document.createElement("img");
  image.src = place.image;
  image.alt = place.imageAlt;
  image.width = 300;
  image.height = 200;
  image.loading = "lazy";
  image.decoding = "async";

  const caption = document.createElement("figcaption");
  const creditLink = document.createElement("a");
  creditLink.href = place.photoSource;
  creditLink.target = "_blank";
  creditLink.rel = "noopener noreferrer";
  creditLink.textContent = place.photoCredit;
  creditLink.setAttribute("aria-label", `Photo credit: ${place.photoCredit} (opens in a new tab)`);
  caption.append("Photo: ", creditLink, " (cropped and converted to WebP)");
  figure.append(image, caption);

  const address = document.createElement("address");
  address.textContent = place.address;

  const description = document.createElement("p");
  description.textContent = place.description;

  const learnMore = document.createElement("button");
  learnMore.className = "learn-more";
  learnMore.type = "button";
  learnMore.textContent = "Learn more";
  learnMore.setAttribute("aria-label", `Learn more about ${place.name}`);
  learnMore.addEventListener("click", () => {
    const mapUrl = new URL("https://www.openstreetmap.org/search");
    mapUrl.searchParams.set("query", place.mapQuery);
    window.location.assign(mapUrl);
  });

  card.append(heading, figure, address, description, learnMore);
  return card;
}

function displayVisitMessage() {
  const now = Date.now();

  try {
    const previousVisit = window.localStorage.getItem(lastVisitKey);
    let message = "Welcome! Let us know if you have any questions.";

    if (previousVisit !== null) {
      const previousVisitTime = Number(previousVisit);
      if (!Number.isFinite(previousVisitTime) || previousVisitTime < 0) {
        console.warn("The saved Discover visit time was invalid; starting a new visit history.");
      } else {
        const daysSinceVisit = Math.floor(
          (now - previousVisitTime) / (1000 * 60 * 60 * 24),
        );
        message =
          daysSinceVisit < 1
            ? "Back so soon! Awesome!"
            : `You last visited ${daysSinceVisit} ${daysSinceVisit === 1 ? "day" : "days"} ago.`;
      }
    }

    window.localStorage.setItem(lastVisitKey, String(now));
    visitMessage.textContent = message;
  } catch (error) {
    console.error("Unable to read or save the Discover visit time:", error);
    visitMessage.textContent =
      "Your visit history is unavailable because browser storage is disabled.";
  }
}

if (attractions.length !== 8) {
  throw new Error(`The Discover page requires eight places; received ${attractions.length}.`);
}

discoverGrid.replaceChildren(...attractions.map(createAttractionCard));
discoverStatus.textContent = `${attractions.length} Germiston places and local highlights.`;
displayVisitMessage();

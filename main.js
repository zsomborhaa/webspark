
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

const navSearch = document.getElementById("nav-search");

navSearch.addEventListener("click", (e) => {
  navSearch.classList.toggle("open");
});

const imageAssetEndpoints = ["api/image-assets", "db/image_assets.php"];

const fetchImageAssets = async () => {
  let lastError;

  for (const endpoint of imageAssetEndpoints) {
    try {
      const response = await fetch(endpoint, {
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`Image asset request failed with status ${response.status}`);
      }

      const payload = await response.json();
      return payload.assets ?? {};
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError ?? new Error("Unable to load image assets.");
};

const loadImageAssets = async () => {
  const imageElements = document.querySelectorAll("[data-image-name]");

  if (!imageElements.length) {
    return;
  }

  try {
    const assets = await fetchImageAssets();

    imageElements.forEach((imageElement) => {
      const assetName = imageElement.dataset.imageName;
      const asset = assets[assetName];

      if (!asset) {
        console.warn(`Missing image asset: ${assetName}`);
        return;
      }

      imageElement.src = asset.image_source;
      imageElement.dataset.extensionType = asset.extension_type;
    });
  } catch (error) {
    console.error("Failed to load image assets.", error);
  }
};

loadImageAssets();

const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

ScrollReveal().reveal(".header__image img", {
  ...scrollRevealOption,
  origin: "right",
});
ScrollReveal().reveal(".header__content div", {
  duration: 1000,
  delay: 500,
});
ScrollReveal().reveal(".header__content h1", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".header__content p", {
  ...scrollRevealOption,
  delay: 1500,
});

ScrollReveal().reveal(".deals__card", {
  ...scrollRevealOption,
  interval: 500,
});

ScrollReveal().reveal(".about__image img", {
  ...scrollRevealOption,
  origin: "right",
});
ScrollReveal().reveal(".about__card", {
  duration: 1000,
  interval: 500,
  delay: 500,
});

const swiper = new Swiper(".swiper", {
  loop: true,
});

const hero = document.getElementById("hero");
const productsContainer = document.getElementById("products-container");
const collectionGrid = document.getElementById("collection-grid");
const aboutSection = document.getElementById("about-section");
const missionContainer = document.getElementById("mission-container");

async function loadWebsiteData() {

  try {

    const [productsResponse, sectionsResponse] = await Promise.all([
      fetch("./data/products.json"),
      fetch("./data/sections.json")
    ]);

    if (!productsResponse.ok || !sectionsResponse.ok) {
      throw new Error("Failed to fetch data");
    }

    const products = await productsResponse.json();
    const sections = await sectionsResponse.json();

    renderHero(sections.hero);
    renderProducts(products);
    renderCollection(products);
    renderAbout(sections.about);
    renderMission(sections.mission);

  } catch (error) {

    console.error(error);

    document.body.innerHTML = `
      <h1 style="padding:100px; text-align:center;">
        Error loading website data.
      </h1>
    `;
  }
}

/* HERO */

function renderHero(heroData) {

  hero.style.backgroundImage = `
    linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),
    url(${heroData.image})
  `;

  hero.innerHTML = `
    <div class="hero-overlay">

      <h1>
        ${heroData.title}
        <span>${heroData.highlight}</span>
      </h1>

      <p>${heroData.description}</p>

    </div>
  `;
}

/* PRODUCTS */

function renderProducts(products) {

  products.forEach(product => {

    const card = document.createElement("div");

    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}">

      <div class="card-content">
        <h3>${product.title}</h3>
        <p>${product.date}</p>
      </div>
    `;

    productsContainer.appendChild(card);
  });
}

/* COLLECTION */

function renderCollection(products) {

  products.forEach(product => {

    const item = document.createElement("div");

    item.classList.add("collection-item");

    item.innerHTML = `
      <img src="${product.image}" alt="${product.title}">

      <div class="collection-overlay">
        ${product.title}
      </div>
    `;

    collectionGrid.appendChild(item);
  });
}

/* ABOUT */

function renderAbout(data) {

  aboutSection.innerHTML = `
    <div class="about-text">

      <h2>
        About <span>NOIR Gallery</span>
      </h2>

      <p>${data.text}</p>

    </div>

    <div class="about-image">
      <img src="${data.image}" alt="Gallery">
    </div>
  `;
}

/* MISSION */

function renderMission(missions) {

  missions.forEach(mission => {

    const card = document.createElement("div");

    card.classList.add("mission-card");

    card.innerHTML = `
      <div class="mission-dot"></div>

      <h3>${mission.title}</h3>

      <p>${mission.description}</p>
    `;

    missionContainer.appendChild(card);
  });
}

loadWebsiteData();
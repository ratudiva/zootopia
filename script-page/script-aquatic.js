const animals = {
  belutlistrik: {
    name: "Belut Listrik",
    latin: "Electric Eel",
    habitat: "Freshwater rivers, swamps, and tropical forests in South America.",
    diet: "Fish, shrimp, and small aquatic animals (carnivore).",
    lifespan: "Approximately 15 years.",
    size: "Up to approximately 2.5 meters.",
    category: "Pisces (fish).",
    image: "Aquatic-img/BelutListrik.jpeg",
    description:
      "The electric eel has a long, snake-like body and can generate electric shocks to hunt prey and protect itself."
  },
  piranha: {
    name: "Piranha Gigi Hitam",
    latin: "Black Piranha",
    habitat: "Freshwater rivers and lakes in the tropical forests of South America.",
    diet: "Small fish, aquatic insects, and other animals (carnivore).",
    lifespan: "Approximately 10 years.",
    size: "Up to approximately 40 cm long.",
    category: "Pisces (fish).",
    image: "Aquatic-img/PiranhaGigiHitam.jpeg",
    description:
      "The black piranha has a dark-colored body, strong jaws, and sharp teeth for hunting other aquatic animals."
  },
  marlin: {
    name: "Marlin Biru",
    latin: "Blue Marlin",
    habitat: "Open oceans, especially tropical and subtropical waters.",
    diet: "Small fish, tuna, and squid (carnivore).",
    lifespan: "Approximately 10–20 years.",
    size: "Up to approximately 5 meters long.",
    category: "Pisces (fish).",
    image: "Aquatic-img/MarlinBiru.jpeg",
    description:
      "The blue marlin has a large body, a long spear-like bill, and the ability to swim at very high speeds."
  },
  viper: {
    name: "Ikan Viper",
    latin: "Viperfish",
    habitat: "Deep oceans, especially dark waters in the mesopelagic zone.",
    diet: "Small fish and crustaceans (carnivore).",
    lifespan: "Not yet known precisely.",
    size: "Up to approximately 30 cm long.",
    category: "Pisces (fish).",
    image: "Aquatic-img/IkanViper.jpeg",
    description:
      "The viperfish has long, sharp fang-like teeth and glowing organs that help attract prey in the deep ocean."
  },
  candiru: {
    name: "Ikan Candiru",
    latin: "Candiru",
    habitat: "Freshwater rivers in the tropical forests of the Amazon and Orinoco regions of South America.",
    diet: "Feeds on the blood of other fish (parasite).",
    lifespan: "Not yet known precisely.",
    size: "Approximately 5–15 cm long.",
    category: "Pisces (fish).",
    image: "Aquatic-img/IkanCandiru.jpeg",
    description:
      "The candiru fish has a small, slender, and almost transparent body. Some species live as parasites by feeding on the blood of other fish."
  }
};

const listItems = document.querySelectorAll(".animal-list-item");
const filters = document.querySelectorAll(".filter-pill");

const imgEl = document.getElementById("detailImage");
const nameEl = document.getElementById("detailName");
const latinEl = document.getElementById("detailLatin");
const habitatEl = document.getElementById("detailHabitat");
const dietEl = document.getElementById("detailDiet");
const lifespanEl = document.getElementById("detailLifespan");
const sizeEl = document.getElementById("detailSize");
const categoryEl = document.getElementById("detailCategory");
const descEl = document.getElementById("detailDescription");

function updateDetail(key) {
  const a = animals[key];
  if (!a) return;
  imgEl.src = a.image;
  imgEl.alt = a.name;
  nameEl.textContent = a.name;
  latinEl.textContent = a.latin;
  habitatEl.textContent = a.habitat;
  dietEl.textContent = a.diet;
  lifespanEl.textContent = a.lifespan;
  sizeEl.textContent = a.size;
  categoryEl.textContent = a.category;
  descEl.textContent = a.description;
}

listItems.forEach(item => {
  item.addEventListener("click", () => {
    listItems.forEach(li => li.classList.remove("active"));
    item.classList.add("active");
    const key = item.getAttribute("data-animal");
    updateDetail(key);
  });
});

filters.forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter");
    filters.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    listItems.forEach(item => {
      const type = item.getAttribute("data-type");
      if (filter === "all" || type === filter) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// Set initial detail (Electric Eel)
updateDetail("belutlistrik");
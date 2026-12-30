const animals = {
  beruangkutub: {
    name: "Beruang Kutub",
    latin: "Polar Bear",
    habitat: "Sea ice and coastal regions of the Arctic.",
    diet: "Meat-eater (carnivore).",
    lifespan: "Approximately 20–30 years.",
    size: "Length up to approximately 3 meters.",
    category: "Mammal.",
    image: "Polar-img/BeruangKutub.jpeg",
    description:
      "A large bear with white fur and a thick layer of fat that helps it survive in extremely cold environments."
  },
  anjinglaut: {
    name: "Anjing Laut",
    latin: "Seal",
    habitat: "Cold oceans, icy beaches, and polar regions.",
    diet: "Fish and small marine animals (carnivore).",
    lifespan: "Approximately 25–35 years.",
    size: "Length up to approximately 2 meters.",
    category: "Mammal.",
    image: "Polar-img/AnjingLaut.jpeg",
    description:
      "Seals are marine mammals with streamlined bodies and a thick layer of fat that helps maintain their body temperature."
  },
  singaalut: {
    name: "Singa Laut",
    latin: "Sea Lion",
    habitat: "Rocky beaches and cold waters in subpolar regions.",
    diet: "Fish and squid (carnivore).",
    lifespan: "Approximately 20–30 years.",
    size: "Length up to approximately 3 meters.",
    category: "Mammal.",
    image: "Polar-img/SingaLaut.jpeg",
    description:
      "Sea lions are marine mammals with strong flippers and external ears. They are excellent swimmers and often rest on beaches."
  },
  lumbaputih: {
    name: "Lumba-Lumba Putih",
    latin: "Beluga Whale",
    habitat: "Arctic Ocean and cold waters.",
    diet: "Fish, squid, and shrimp (carnivore).",
    lifespan: "Approximately 40–60 years.",
    size: "Length up to approximately 5.5 meters.",
    category: "Mammal.",
    image: "Polar-img/Beluga.jpeg",
    description:
      "The beluga is a white marine mammal with a rounded head. It can communicate using a variety of sounds."
  },
  pausbiru: {
    name: "Paus Biru",
    latin: "Blue Whale",
    habitat: "Open oceans, including cold waters.",
    diet: "Krill or tiny shrimp-like animals (carnivore).",
    lifespan: "Approximately 70–90 years.",
    size: "Length up to approximately 30 meters.",
    category: "Mammal.",
    image: "Polar-img/PausBiru.jpeg",
    description:
      "The blue whale is the largest animal in the world. It has an enormous body, and its main food source is krill."
  },
  pausorca: {
    name: "Paus Orca",
    latin: "Orca (Killer Whale)",
    habitat: "Cold oceans, including the Arctic and Antarctic regions.",
    diet: "Fish, seals, and other marine animals (carnivore).",
    lifespan: "Females: approximately 50–90 years, males: approximately 30–60 years.",
    size: "Length up to approximately 9 meters.",
    category: "Mammal.",
    image: "Polar-img/PausOrca.jpeg",
    description:
      "Orcas have black and white bodies. They are marine predators that live and hunt in groups."
  },
  pauspunggung: {
    name: "Paus Punggung Bungkuk",
    latin: "Humpback Whale",
    habitat: "Open oceans, including cold and subpolar waters.",
    diet: "Krill and small fish (carnivore).",
    lifespan: "Approximately 45–100 years.",
    size: "Length up to approximately 16 meters.",
    category: "Mammal.",
    image: "Polar-img/PausPunggungBungkuk.jpeg",
    description:
      "Humpback whales have long pectoral fins and large bodies. They are famous for their singing sounds underwater."
  },
  paussperm: {
    name: "Paus Sperma",
    latin: "Sperm Whale",
    habitat: "Deep oceans, including cold waters.",
    diet: "Squid and fish (carnivore).",
    lifespan: "Approximately 60–70 years.",
    size: "Length up to approximately 18 meters.",
    category: "Mammal.",
    image: "Polar-img/PausSperma.jpeg",
    description:
      "Sperm whales have very large heads and can dive deep into the ocean to search for food."
  },
  pinguin: {
    name: "Penguin",
    latin: "Penguin",
    habitat: "Coastal regions of Antarctica and islands in the Southern Hemisphere.",
    diet: "Fish, krill, and squid (carnivore).",
    lifespan: "Approximately 15–20 years.",
    size: "Height up to approximately 1.2 meters.",
    category: "Aves (bird).",
    image: "Polar-img/Penguin.jpeg",
    description:
      "Penguins are flightless birds, but they are excellent swimmers. Their bodies are protected by a layer of fat and dense feathers."
  },
  bangausalju: {
    name: "Bangau Siberia (Bangau Putih)",
    latin: "Siberian Crane",
    habitat: "Tundra and wetlands in Siberia.",
    diet: "Plants, seeds, and small aquatic animals (omnivore).",
    lifespan: "Approximately 30–40 years.",
    size: "Height up to approximately 1.4 meters.",
    category: "Aves (bird).",
    image: "Polar-img/BangauSiberia.jpeg",
    description:
      "The Siberian crane is a white-feathered bird with long legs and a long beak. It breeds in cold northern regions."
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

// Set initial detail (Polar Bear)
updateDetail("beruangkutub");
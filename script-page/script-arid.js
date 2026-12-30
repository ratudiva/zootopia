const animals = {
  unta: {
    name: "Unta",
    latin: "Camelus Bactrianus",
    habitat: "Deserts and dry regions.",
    diet: "Plant-eater (herbivore).",
    lifespan: "Approximately 40–50 years.",
    size: "Height up to approximately 2.3 meters.",
    category: "Mammal.",
    image: "Arid-img/Unta.jpeg",
    description:
      "The camel is a desert animal with humps that store fat reserves. It can survive in hot conditions and environments with limited water."
  },
  onta: {
    name: "Burung Onta",
    latin: "Ostrich",
    habitat: "Savannas, dry grasslands, and semi-desert regions.",
    diet: "Eats plants and small animals (omnivore).",
    lifespan: "Approximately 30–40 years.",
    size: "Height up to approximately 2.7 meters.",
    category: "Aves (bird).",
    image: "Arid-img/BurungOnta.jpeg",
    description:
      "The ostrich is the largest bird in the world that cannot fly. It has a long neck, strong legs, and the ability to run very fast."
  },
  badak: {
    name: "Badak Bercula Putih",
    latin: "White Rhinoceros",
    habitat: "Savannas and open grasslands.",
    diet: "Plant-eater (herbivore).",
    lifespan: "Approximately 40–50 years.",
    size: "Length up to approximately 4 meters.",
    category: "Mammal.",
    image: "Arid-img/BadakBerculaPutih.jpeg",
    description:
      "The white rhinoceros has a large body, thick skin, and two horns on its nose. Its main food is grass."
  },
  hyena: {
    name: "Hiena",
    latin: "Hyena",
    habitat: "Savannas, dry grasslands, and shrublands.",
    diet: "Meat-eater (carnivore).",
    lifespan: "Approximately 12–25 years.",
    size: "Length up to approximately 1.6 meters.",
    category: "Mammal.",
    image: "Arid-img/Hiena.jpeg",
    description:
      "The hyena is a meat-eating animal with strong jaws. It can hunt prey or feed on the remains of other animals."
  },
  kangguru: {
    name: "Kangguru Merah",
    latin: "Red Kangaroo",
    habitat: "Dry grasslands and semi-desert regions.",
    diet: "Plant-eater (herbivore).",
    lifespan: "Approximately 12–18 years.",
    size: "Height up to approximately 1.8 meters.",
    category: "Mammal.",
    image: "Arid-img/KangguruMerah.jpeg",
    description:
      "The red kangaroo is a marsupial with strong hind legs for jumping. It can survive in dry environments."
  },
  keledai: {
    name: "Keledai",
    latin: "Donkey",
    habitat: "Dry regions, grasslands, and rocky areas.",
    diet: "Plant-eater (herbivore).",
    lifespan: "Approximately 25–40 years.",
    size: "Height up to approximately 1.5 meters.",
    category: "Mammal.",
    image: "Arid-img/Keledai.jpeg",
    description:
      "The donkey is a four-legged animal closely related to horses. It is known for its strength and ability to survive in dry environments."
  },
  domba: {
    name: "Domba",
    latin: "Sheep",
    habitat: "Dry grasslands and hilly regions.",
    diet: "Plant-eater (herbivore).",
    lifespan: "Approximately 10–12 years.",
    size: "Body length approximately 1–1.8 meters.",
    category: "Mammal.",
    image: "Arid-img/Domba.jpeg",
    description:
      "The sheep is a plant-eating animal with thick wool. It usually lives in groups and feeds on grass."
  },
  rusa: {
    name: "Rusa",
    latin: "Deer",
    habitat: "Open forests, grasslands, and shrublands.",
    diet: "Plant-eater (herbivore).",
    lifespan: "Approximately 10–20 years.",
    size: "Height up to approximately 1.5 meters.",
    category: "Mammal.",
    image: "Arid-img/Rusa.jpeg",
    description:
      "The deer is a plant-eating animal with long legs that help it run. Males of many deer species have antlers."
  },
  emu: {
    name: "Emu",
    latin: "Emu",
    habitat: "Savannas, dry grasslands, and shrublands.",
    diet: "Eats plants and small animals (omnivore).",
    lifespan: "Approximately 10–20 years.",
    size: "Height up to approximately 1.9 meters.",
    category: "Aves (bird).",
    image: "Arid-img/Emu.jpeg",
    description:
      "The emu is a large flightless bird native to Australia. It has long legs and can run very fast."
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

// Set initial detail
updateDetail("unta");
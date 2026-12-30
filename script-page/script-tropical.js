const animals = {
  macan: {
    name: "Macan",
    latin: "Tiger",
    habitat: "Tropical and subtropical forests.",
    diet: "Meat (carnivore).",
    lifespan: "Approximately 10–15 years.",
    size: "Body length up to approximately 2.8 m.",
    category: "Mammal.",
    image: "Tropical-img/Macan.jpeg",
    description:
      "The tiger is a predator with a large body, orange fur with black stripes, and excellent hunting abilities."
  },
  chetah: {
    name: "Citah",
    latin: "Cheetah",
    habitat: "Open grasslands and savannas.",
    diet: "Meat (carnivore).",
    lifespan: "Approximately 10–12 years.",
    size: "Body length up to approximately 1.5 m.",
    category: "Mammal.",
    image: "Tropical-img/Citah.jpeg",
    description:
      "The cheetah is known as the fastest land animal in the world. It has a slender body, black spots, and can run extremely fast to catch its prey."
  },
  jaguar: {
    name: "Jaguar",
    latin: "Jaguar",
    habitat: "Tropical rainforests and swampy areas.",
    diet: "Meat (carnivore).",
    lifespan: "Approximately 12–15 years.",
    size: "Body length up to approximately 1.8 m.",
    category: "Mammal.",
    image: "Tropical-img/Jaguar.jpeg",
    description:
      "The jaguar is a large cat with spotted fur featuring ring-like patterns. It is an excellent swimmer and hunts around rivers and forests."
  },
  koala: {
    name: "Koala",
    latin: "Koala",
    habitat: "Eucalyptus forests in Australia.",
    diet: "Leaves (herbivore).",
    lifespan: "Approximately 10–15 years.",
    size: "Approximately 60–85 cm.",
    category: "Mammal.",
    image: "Tropical-img/Koala.jpeg",
    description:
      "The koala is a marsupial that spends most of its time in trees. Its main food source is eucalyptus leaves."
  },
  komodo: {
    name: "Komodo",
    latin: "Komodo Dragon",
    habitat: "Tropical savannas, grasslands, and dry seasonal forests.",
    diet: "Meat (carnivore).",
    lifespan: "Approximately 30 years.",
    size: "Up to approximately 3 m.",
    category: "Reptile.",
    image: "Tropical-img/Komodo.jpeg",
    description:
      "The Komodo dragon is the largest lizard in the world. It has a large body, scaly skin, and a forked tongue. This predator originates from Indonesia."
  },
  kudanil: {
    name: "Kuda Nil",
    latin: "Hippopotamus (Hippo)",
    habitat: "Rivers, lakes, and surrounding grasslands.",
    diet: "Grass and plants (herbivore).",
    lifespan: "Approximately 40–50 years.",
    size: "Body length approximately 3–5 m.",
    category: "Mammal.",
    image: "Tropical-img/KudaNil.jpeg",
    description:
      "The hippopotamus is a large mammal that spends much of its time in water to regulate its body temperature. It usually searches for food on land at night."
  },
  burunggereja: {
    name: "Burung Gereja",
    latin: "Sparrow",
    habitat: "Urban areas, parks, gardens, and open fields.",
    diet: "Seeds and insects (omnivore).",
    lifespan: "Approximately 3–5 years.",
    size: "Approximately 14–16 cm.",
    category: "Aves (Bird).",
    image: "Tropical-img/BurungGereja.jpeg",
    description:
      "The sparrow is a small bird commonly found around human settlements. Its diet consists of seeds and small insects."
  },
  elang: {
    name: "Elang",
    latin: "Eagle",
    habitat: "Tropical forests, mountains, and open areas.",
    diet: "Meat (carnivore).",
    lifespan: "Approximately 15–30 years.",
    size: "Approximately 40–100 cm.",
    category: "Aves (Bird).",
    image: "Tropical-img/Elang.jpeg",
    description:
      "The eagle is a bird of prey with sharp eyesight, a strong beak, and powerful talons used to catch its prey."
  },
  falcon: {
    name: "Alap-Alap",
    latin: "Falcon",
    habitat: "Grasslands, cliffs, open forests, and coastal areas.",
    diet: "Meat (carnivore).",
    lifespan: "Approximately 10–15 years.",
    size: "Approximately 25–60 cm.",
    category: "Aves (Bird).",
    image: "Tropical-img/Alap-Alap.jpeg",
    description:
      "The falcon is a bird of prey with pointed wings and the ability to fly at high speeds. It usually hunts small birds and other animals."
  },
  gagak: {
    name: "Gagak",
    latin: "Crow",
    habitat: "Forests, urban areas, and open fields.",
    diet: "Fruits, seeds, insects, and small animals (omnivore).",
    lifespan: "Approximately 7–15 years.",
    size: "Approximately 40–50 cm.",
    category: "Aves (Bird).",
    image: "Tropical-img/Gagak.jpeg",
    description:
      "The crow is a black bird known for its intelligence and ability to adapt easily. Its diet varies, including fruits, seeds, insects, and small animals."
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

// Set initial detail (Tiger)
updateDetail("macan");
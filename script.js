const creatureApiUrl =
  "https://rpg-creature-api.freecodecamp.rocks/api/creature/";
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-button");
const creatureName = document.getElementById("creature-name");
const creatureId = document.getElementById("creature-id");
const creatureWeight = document.getElementById("weight");
const creatureHeight = document.getElementById("height");
const creatureType = document.getElementById("types");
const creatureSpecial = document.getElementById("special");
const creatureHp = document.getElementById("hp");
const creatureAttack = document.getElementById("attack");
const creatureDefense = document.getElementById("defense");
const creatureSpecialAttack = document.getElementById("special-attack");
const creatureSpecialDefense = document.getElementById("special-defense");
const creatureSpeed = document.getElementById("speed");

const showCreature = (creature) => {
  const { id, name, weight, height, stats, types, special } = creature;
  const creatureStats = Object.fromEntries(
    stats.map(({ name, base_stat }) => [name, base_stat])
  );

  creatureName.textContent = name.toUpperCase();
  creatureId.textContent = `#${id}`;
  creatureWeight.textContent = `Weight: ${weight}`;
  creatureHeight.textContent = `Height: ${height}`;

  showCreatureType(types);
  showCreatureSpecial(special);

  creatureHp.textContent = creatureStats["hp"];
  creatureAttack.textContent = creatureStats["attack"];
  creatureDefense.textContent = creatureStats["defense"];
  creatureSpecialAttack.textContent = creatureStats["special-attack"];
  creatureSpecialDefense.textContent = creatureStats["special-defense"];
  creatureSpeed.textContent = creatureStats["speed"];
};

const showCreatureType = (types) => {
  creatureType.innerHTML = types
    .map(
      (type) =>
        `<span class="type ${type.name}">${type.name.toUpperCase()}</span>`
    )
    .join("");
};

const showCreatureSpecial = (special) => {
  creatureSpecial.innerHTML = `
  <div class="special-container">
    <div> 
      <p class="special">Special</p>
      <h3 class="special-name">${special.name}</h3>
    </div>
    <p>${special.description}</p>
  </div>
  `;
};

const fetchData = async () => {
  try {
    const creatureInputed = searchInput.value.trim();
    const res = await fetch(creatureApiUrl + creatureInputed);
    const data = await res.json();
    console.log(data);
    showCreature(data);
  } catch (err) {
    alert("Creature not found");
    console.log(err);
  }
};

searchBtn.addEventListener("click", (e) => {
  e.preventDefault();
  fetchData();
});

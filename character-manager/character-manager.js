const STORAGE_KEY = "character-manager.characters";

const form = document.querySelector("#character-form");
const nameInput = document.querySelector("#character-name");
const raceInput = document.querySelector("#character-race");
const classInput = document.querySelector("#character-class");
const levelInput = document.querySelector("#character-level");
const healthInput = document.querySelector("#character-health");
const strengthInput = document.querySelector("#character-strength");
const dexterityInput = document.querySelector("#character-dexterity");
const intelligenceInput = document.querySelector("#character-intelligence");
const searchInput = document.querySelector("#character-search");
const randomizeButton = document.querySelector("#randomize-button");
const saveButton = document.querySelector("#save-character");
const cancelEditButton = document.querySelector("#cancel-edit");
const characterList = document.querySelector("#character-list");
const characterCount = document.querySelector("#character-count");

let characters = loadCharacters();
let editingId = null;

const randomNames = ["Aeloria", "Thorne", "Mira", "Garrick", "Lyra", "Bran"];
const races = ["Human", "Elf", "Dwarf", "Halfling", "Orc", "Tiefling"];
const classes = ["Warrior", "Mage", "Rogue", "Cleric", "Ranger", "Bard"];

function loadCharacters() {
    try {
        const savedCharacters = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(savedCharacters) ? savedCharacters : [];
    } catch (error) {
        console.error("Could not load saved characters.", error);
        return [];
    }
}

function saveCharacters() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(characters));
}

function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomItem(items) {
    return items[randomNumber(0, items.length - 1)];
}

function updatePreview() {
    const name = nameInput.value.trim() || "Adventurer";
    const race = raceInput.value;
    const characterClass = classInput.value;

    document.querySelector("#preview-initial").textContent = name.charAt(0).toUpperCase();
    document.querySelector("#preview-name").textContent = name;
    document.querySelector("#preview-race").textContent = `${race} ${characterClass}`;
    document.querySelector("#preview-level").textContent = `Level ${levelInput.value || 1}`;
    document.querySelector("#preview-health").textContent = healthInput.value || 0;
    document.querySelector("#preview-strength").textContent = strengthInput.value || 0;
    document.querySelector("#preview-dexterity").textContent = dexterityInput.value || 0;
    document.querySelector("#preview-intelligence").textContent = intelligenceInput.value || 0;
}

function getCharacterFromForm() {
    return {
        id: editingId || (crypto.randomUUID ? crypto.randomUUID() : `character-${Date.now()}`),
        name: nameInput.value.trim(),
        race: raceInput.value,
        characterClass: classInput.value,
        level: Number(levelInput.value),
        health: Number(healthInput.value),
        strength: Number(strengthInput.value),
        dexterity: Number(dexterityInput.value),
        intelligence: Number(intelligenceInput.value)
    };
}

function resetForm() {
    form.reset();
    levelInput.value = 1;
    healthInput.value = 10;
    strengthInput.value = 10;
    dexterityInput.value = 10;
    intelligenceInput.value = 10;
    editingId = null;
    saveButton.textContent = "Create Character";
    cancelEditButton.hidden = true;
    form.querySelector("h3").textContent = "Create a Character";
    updatePreview();
}

function escapeHtml(value) {
    const element = document.createElement("div");
    element.textContent = value;
    return element.innerHTML;
}

function renderCharacters() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const filteredCharacters = characters.filter((character) => {
        return character.name.toLowerCase().includes(searchTerm)
            || character.characterClass.toLowerCase().includes(searchTerm);
    });

    characterCount.textContent = `${filteredCharacters.length} ${filteredCharacters.length === 1 ? "character" : "characters"}`;

    if (filteredCharacters.length === 0) {
        characterList.innerHTML = '<p class="empty-message">No characters found. Create or randomize a character to begin.</p>';
        return;
    }

    characterList.innerHTML = filteredCharacters.map((character) => `
        <article class="character-card">
            <h4>${escapeHtml(character.name)}</h4>
            <p>${escapeHtml(character.race)} ${escapeHtml(character.characterClass)} - Level ${character.level}</p>
            <div class="card-stats">
                <span>HP ${character.health}</span>
                <span>STR ${character.strength}</span>
                <span>DEX ${character.dexterity}</span>
                <span>INT ${character.intelligence}</span>
            </div>
            <div class="card-actions">
                <button type="button" class="card-button edit" data-id="${character.id}">Edit</button>
                <button type="button" class="card-button delete" data-id="${character.id}">Delete</button>
            </div>
        </article>
    `).join("");
}

function editCharacter(id) {
    const character = characters.find((item) => item.id === id);
    if (!character) return;

    editingId = character.id;
    nameInput.value = character.name;
    raceInput.value = character.race;
    classInput.value = character.characterClass;
    levelInput.value = character.level;
    healthInput.value = character.health;
    strengthInput.value = character.strength;
    dexterityInput.value = character.dexterity;
    intelligenceInput.value = character.intelligence;
    saveButton.textContent = "Update Character";
    cancelEditButton.hidden = false;
    form.querySelector("h3").textContent = "Edit Character";
    updatePreview();
    form.scrollIntoView({ behavior: "smooth", block: "start" });
}

function deleteCharacter(id) {
    const character = characters.find((item) => item.id === id);
    if (!character) return;

    if (confirm(`Delete ${character.name}?`)) {
        characters = characters.filter((item) => item.id !== id);
        saveCharacters();
        if (editingId === id) resetForm();
        renderCharacters();
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const character = getCharacterFromForm();

    if (editingId) {
        characters = characters.map((item) => item.id === editingId ? character : item);
    } else {
        characters.unshift(character);
    }

    saveCharacters();
    resetForm();
    renderCharacters();
});

form.addEventListener("input", updatePreview);
form.addEventListener("change", updatePreview);
searchInput.addEventListener("input", renderCharacters);

randomizeButton.addEventListener("click", () => {
    nameInput.value = randomItem(randomNames);
    raceInput.value = randomItem(races);
    classInput.value = randomItem(classes);
    levelInput.value = randomNumber(1, 20);
    healthInput.value = randomNumber(8, 150);
    strengthInput.value = randomNumber(8, 18);
    dexterityInput.value = randomNumber(8, 18);
    intelligenceInput.value = randomNumber(8, 18);
    updatePreview();
});

cancelEditButton.addEventListener("click", resetForm);

characterList.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    if (button.classList.contains("edit")) {
        editCharacter(button.dataset.id);
    } else if (button.classList.contains("delete")) {
        deleteCharacter(button.dataset.id);
    }
});

updatePreview();
renderCharacters();

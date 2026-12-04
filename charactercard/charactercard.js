const character = {
    name: "Snortleblat",
    class: "Swamp Beast Diplomat",
    level: 5,
    health: 100,
    image: "images/snortleblat.webp",

    attacked() {
        if (this.health <= 0) {
            return;
        }

        this.health = Math.max(0, this.health - 20);

        if (this.health === 0) {
            alert(`${this.name} has died.`);
        }

        updateCharacterDisplay();
    },

    levelUp() {
        this.level += 1;
        updateCharacterDisplay();
    }
};

function updateCharacterDisplay() {
    document.querySelector("#character-name").textContent = character.name;
    document.querySelector("#character-class").textContent = character.class;
    document.querySelector("#character-level").textContent = character.level;
    document.querySelector("#character-health").textContent = character.health;

    const characterImage = document.querySelector("#character-image");
    characterImage.src = character.image;
    characterImage.alt = `Portrait of ${character.name}`;
}

document.querySelector("#attacked-button").addEventListener("click", () => {
    character.attacked();
});

document.querySelector("#level-up-button").addEventListener("click", () => {
    character.levelUp();
});

updateCharacterDisplay();
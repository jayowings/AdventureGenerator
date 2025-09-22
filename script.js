let adventure = {
    location : ["the Forest Temple", "an Active Volcano", "some Ancient Ruins", "deep Mountain Caves"],
    actions : ["explore", "escape", "discover treasure in", "climb", "navigate"],
    characters : ["an Angry Dwarf", "a Scrappy Goblin", "an Elven Warrior", "a Teenage Wizard", "a Confused Stranger"]
};
function generateAdventure() {
    let x = Math.floor(Math.random() * adventure.actions.length);
    let y = Math.floor(Math.random() * adventure.location.length);
    let z = Math.floor(Math.random() * adventure.characters.length);
    console.log(`You will ${adventure.actions[x]} ${adventure.location[y]} with ${adventure.characters[z]}`);
}
function addAdventureOption(array, newOption) {
    array.push(newOption);
    console.log(array);
}


generateAdventure();

console.log("Adding 'Mysterious Tower' to locations");
addAdventureOption(adventure.location, "a Mysterious Tower");

generateAdventure();

console.log("Adding 'My Dog' to characters");
addAdventureOption(adventure.characters, "My Dog");

generateAdventure();


const pets = [];

function addPet() {
  const name = prompt("Enter pet's name:");
  const type = prompt("Enter pet's type:");
  const age = parseInt(prompt("Enter pet's age:"));

  const pet = { name, type, age };
  pets.push(pet);

  alert('Pet added!');
}

function viewPets() {
  let petList = 'List of pets:\n';
  for (let i = 0; i < pets.length; i++) {
    const p = pets[i];
    petList += `${p.name} (${p.type}) - ${p.age} years old\n`;
  }
  alert(petList);
}

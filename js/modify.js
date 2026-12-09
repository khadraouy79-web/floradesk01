


const saveButton = document.getElementById("ajoutModify");

const plantName = document.getElementById("plantName");
const plantScientific = document.getElementById("scientificName");
const plantCategory = document.getElementById("plantCategory");
const plantExposition = document.getElementById("plantExposition");
const plantWatering = document.getElementById("plantWatering");
const plantQuantity = document.getElementById("plantQuantity");
const plantPrice = document.getElementById("plantPrice");
const plantImage = document.getElementById("plantImage");
const form = document.getElementById("plantForm");
const aside = form.closest("aside");
export const plantNameRegex = /^\p{L}+(?:[ '’-]\p{L}+)*$/u;
let selectedPlant = null;




 export function modifyPlants(plant) {
  selectedPlant = plant;
  aside.classList.remove("hidden");
  plantName.value = plant.name;
  plantScientific.value = plant.scientificName;
  plantCategory.value = plant.category;
  plantExposition.value = plant.exposition;
  plantWatering.value = plant.watering;
  plantQuantity.value = plant.quantity;
  plantPrice.value = plant.price;
  plantImage.value = plant.image;

  saveButton.disabled = false;
  plantName.focus();
}

export function plantEditor(onSave) {
    function resetEdititor() {
        selectedPlant = null;
        form.reset();
        saveButton.disabled = true;
    }

    resetEdititor();
    document.getElementById("anuler").addEventListener("click",event =>{
    event.preventDefault();
    resetEdititor();
    aside.classList.add("hidden")
    });
   
    
    form.addEventListener("submit", event => {
        event.preventDefault();
        if(!selectedPlant) return;

        const name = plantName.value.trim();
        if (!plantNameRegex.test(name)) {
        alert("Saisissez un nom de plante valide. Exemple : Menthe poivrée.");
        plantName.focus();
        return;
        }

      Object.assign(selectedPlant, {
      name: plantName.value.trim(),
      scientificName: plantScientific.value.trim(),
      category: plantCategory.value,
      exposition: plantExposition.value.trim(),
      watering: plantWatering.value.trim(),
      quantity: plantQuantity.valueAsNumber,
      price: plantPrice.valueAsNumber,
      image: plantImage.value.trim()
        });
        resetEdititor();
        onSave();
    })
}


 






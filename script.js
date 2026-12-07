import { fetchFloraDesk } from "./api.js";
import { modifyPlants, plantEditor } from "./modify.js";
import { savePlants, loadPlants } from "./localStorage.js";


fetchFloraDesk()

  .then(data => {
     if (data === null) return;
  const container = document.querySelector("#cardsContainer");
  const searshBar = document.getElementById("searshBar");
  const selectCategorie = document.getElementById("categories");
  const sourt = document.getElementById("sourt")
  const plantNameRegex =  /^\p{L}+(?:[ '’-]\p{L}+)*$/u ;


  const savedPlants = loadPlants();

  if (savedPlants !== null) {
  data.plants = savedPlants;
  }

  const plants = data.plants

   function displayPlants(plants) {
    container.innerHTML="";


    plants.forEach(plant => {


    const card = document.createElement("article");
    card.className = "card movie-card bg-green-300 text-white rounded-xl overflow-hidden hover:bg-green-600 transition-transform duration-300 hover:scale-105 cursor-pointer m-4 border-2 border-solid sm:grid-cols-2 lg:grid-cols-4";

    const info = document.createElement("article")
    info.className = "flex items-center justify-between gap-1 p-2 sm:grid-cols-2 lg:grid-cols-4";

    const modDelet = document.createElement("article")
     modDelet.className = "flex items-center justify-between gap-1 p-2 mt-auto sm:grid-cols-2 lg:grid-cols-4";

    card.classList.add("flex", "flex-col");
    info.classList.add("mt-auto");

  


    const image = document.createElement("img");    
    image.src = plant.image;
    image.alt = plant.name;
    image.className = "w-full h-80 object-cover";

    const titel = document.createElement("div");
    titel.textContent = plant.name
    titel.className = "text-green-900 font-bold m-2"

    const sName = document.createElement("div");
    sName.textContent = plant.scientificName
    sName.className = "text-green-900 italic m-2 underline"

    const category = document.createElement("div");
    category.textContent = plant.category
    category.className = "text-green-900 italic m-2 underline"

    const exposition = document.createElement("div");
    exposition.textContent = plant.exposition
    exposition.className = "text-green-900 italic m-2 underline"

    const watering = document.createElement("div");
    watering.textContent = plant.watering
    watering.className = "text-green-900 italic m-2 underline"

    const quantity = document.createElement("div");
    quantity.textContent = `${plant.quantity} Stock`
    quantity.className = "text-green-900 italic m-2"

    const price = document.createElement("div");
    price.textContent = `${plant.price} DH`
    price.className = "text-green-900 italic m-2"

    const modifay = document.createElement("button");
    modifay.textContent = "Modifier"
    modifay.className = "m-1 rounded-lg border border-green-700 bg-green-600 px-2 py-1 text-sm font-bold text-white hover:bg-green-800 transition-transform duration-150 active:scale-95 sm:px-3"

    const deletet = document.createElement("button");
    deletet.textContent = "Deletet"
    deletet.className = "m-1 rounded-lg border border-red-700 bg-red-600 px-2 py-1 text-sm font-bold text-white hover:bg-red-800 transition-transform duration-150 active:scale-95 sm:px-3"
   
    

     modifay.addEventListener("click", () => modifyPlants(plant));
     deletet.addEventListener("click", () => {
     if (!confirm(`Supprimer « ${plant.name} » ?`)) return;

     const index = data.plants.findIndex(item => item.id === plant.id);
     if (index === -1) return;


    data.plants.splice(index, 1);
    savePlants(data.plants);
    refreshCards();
    totalUpdates();
    });


    card.append(image, titel, sName, category, exposition, watering, info, modDelet);
    info.append(quantity, price)

        if (plant.quantity <= 5 ){
      const stock = document.createElement("span");
      stock.textContent = "stock critique"
      stock.className = "block bg-red-100 text-red-800 text-xs font-bold px-2 py-1 rounded"
      quantity.append(stock);
    }

    modDelet.append(modifay, deletet)
    container.append(card);

    }


    )}
    displayPlants(data.plants);




   
    //totales





  const total = document.getElementById("refrenceNum");
  const uniTotal = document.getElementById("unitesNum");
  const valeurTotal = document.getElementById("valeurNum");

  function totalUpdates () {
     const totalStock = plants.reduce((total, plant) => {
        return total + Number(plant.quantity);  
    
  } ,0); 

    const totalMony = plants.reduce((total, plant) => {
        return total + Number(plant.price) * Number(plant.quantity);
    },0);




    total.textContent = plants.length;
    uniTotal.textContent =  totalStock;
    valeurTotal.textContent = totalMony.toFixed(2);

   };
    
    totalUpdates ();
    
    


    //searsh

    searshBar.addEventListener("input" , () => {
        
    const search = searshBar.value.trim().toLowerCase();
    const results = data.plants.filter(plant => {
      return plant.name.toLowerCase().includes(search);
    });
    console.log("test")

    displayPlants(results);
      });

    //select

    selectCategorie.addEventListener("change" , () => {
        const categorie = selectCategorie.value;
        const results = plants.filter(plant => {
            return  categorie === "" || plant.category === categorie ;
            
        });
        displayPlants(results);
    })

    
     sourt.addEventListener("change" , () => {
        const value = sourt.value;      
        const results = [...plants];
            if( value === "az"){
                results.sort((a, b) => a.name.localeCompare(b.name, "fr"));
            }

            if ( value === "za"){
                results.sort((a, b) => b.name.localeCompare(a.name, "fr"));
            }

            if (value === "prixCroissant"){
                 results.sort((a, b) => a.price - b.price);
            }

            if (value === "prixDecroissant"){
                results.sort((a, b) => b.price - a.price);
            }

            displayPlants(results);
           
            
        });
        



    function refreshCards() {
      const search = searshBar.value.trim().toLowerCase();

      const searchRegex = /^[\p{L} '’-]*$/u;

      if (!searchRegex.test(search)){
        searshBar.setCustomValidity("Utilisez des lettres, des espaces, des apostrophes ou des tirets.");
        searshBar.reportValidity();
        displayPlants([]);
        return;
      }
      searshBar.setCustomValidity("");

      const categorie = selectCategorie.value;
      const order = sourt.value;
      let results = data.plants.filter(plant => {
        return plant.name.toLowerCase().includes(search);
      });

      if (categorie !== ""){
        results = results.filter(plant => {
          return plant.category === categorie;
        });
      }

       if (order === "az" || order === "za"){
        results.sort((a,b) => {
          const nomA = a.name.toLowerCase();
          const nomB = b.name.toLowerCase();

          if (nomA < nomB)return -1;
          if (nomA > nomB)return 1;
          return 0;
        });

        if (order === "za"){
          results.reverse();
        }

        } else if (order === "prixCroissant") {
          results.sort((a,b) => a.price - b.price);

        } else if (order === "prixDecroissant") {
          results.sort((a,b) => b.price - a.price);
        }

        displayPlants(results);
       }

        searshBar.addEventListener("input", refreshCards);
        selectCategorie.addEventListener("change", refreshCards);
        sourt.addEventListener("change", refreshCards);
  
    
    plantEditor(() => {
      savePlants(plants);
      refreshCards();
      totalUpdates();
    });
    refreshCards();



const ajoutButton = document.getElementById("ajoutButton");
const ajoutPopup = document.getElementById("ajoutPopup");
const ajoutForm = document.getElementById("ajoutForm");
const annulerAjout = document.getElementById("annulerAjout");

ajoutButton.addEventListener("click", () => {
  ajoutForm.reset();
  ajoutPopup.showModal();
});

annulerAjout.addEventListener("click", () => {
  ajoutPopup.close();
});

ajoutForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const infos = new FormData(ajoutForm);
  const name = infos.get("name").trim(); 

  if (!plantNameRegex.test(name)){
    alert("Saisissez un nom de plante valide. Exemple : Menthe poivrée.");
    ajoutForm.elements.namedItem("name").focus();
    return;
  }

  const nouvellePlante = {
    id: crypto.randomUUID(),
    name: infos.get("name").trim(),
    scientificName: infos.get("scientificName").trim(),
    category: infos.get("category"),
    exposition: infos.get("exposition").trim(),
    watering: infos.get("watering").trim(),
    quantity: Number(infos.get("quantity")),
    price: Number(infos.get("price")),
    image: infos.get("image").trim()
  };

  data.plants.push(nouvellePlante);
  savePlants(plants);
  refreshCards();
  totalUpdates();
  ajoutPopup.close();
});
   
    
    


    


  });    
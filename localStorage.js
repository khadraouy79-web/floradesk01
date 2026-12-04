
export function savePlants(plants) {
  const text = JSON.stringify(plants);
  localStorage.setItem("floraDeskPlants", text);
}

export function loadPlants() {
  const text = localStorage.getItem("floraDeskPlants");

  if (text === null) return null;

  return JSON.parse(text);
}
const form = document.getElementById("foodForm");
const container = document.getElementById("shelveContainer");

let foods = JSON.parse(localStorage.getItem("foods")) || [];

form.addEventListener("submit", function(e){
  e.preventDefault();

  const name = document.getElementById("foodName").value;
  const expiry = document.getElementById("expiryDate").value;
  const category = document.getElementById("category").value;
  const shelf = document.getElementById("shelf").value;

  foods.push({
    id: Date.now(),
    name,
    expiry,
    category,
    shelf
  });

  localStorage.setItem("foods", JSON.stringify(foods));

  form.reset();
  renderFoods();
});


function getStatus(expiryDate){

  const today = new Date();
  const expiry = new Date(expiryDate);

  const diff = Math.ceil((expiry - today)/(1000*60*60*24));

  if(diff < 0) return {text:"Expired", class:"expired"};
  if(diff <= 3) return {text:"Expiring Soon", class:"warning"};
  return {text:"Fresh", class:"safe"};
}


function deleteFood(id){
  foods = foods.filter(f => f.id !== id);
  localStorage.setItem("foods", JSON.stringify(foods));
  renderFoods();
}


function renderFoods(){

  container.innerHTML="";

  const shelfNames = ["Top Shelf","Middle Shelf","Bottom Shelf"];

  for(let i=0;i<3;i++){

    const shelfFoods = foods.filter(f => f.shelf == i);

    const shelfDiv = document.createElement("div");
    shelfDiv.className="shelf";

    shelfDiv.innerHTML = `
      <div class="shelf-title">🧊 ${shelfNames[i]}</div>
    `;

    shelfFoods.forEach(food => {

      const status = getStatus(food.expiry);

      const card = document.createElement("div");
      card.className="card " + status.class;

      card.innerHTML = `
        <b>${food.name}</b><br>
        Category: ${food.category}<br>
        Expiry: ${food.expiry}<br>
        Status: ${status.text}

        <button class="delete" onclick="deleteFood(${food.id})">X</button>
      `;

      shelfDiv.appendChild(card);
    });

    container.appendChild(shelfDiv);
  }
}

renderFoods();
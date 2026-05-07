// Load saved ads
let myAds = JSON.parse(localStorage.getItem("myAds")) || [];

// Display ads
function displayAds() {
  const container = document.getElementById("myAds");
  container.innerHTML = "";

  myAds.forEach(ad => {
    container.innerHTML += `
      <div class="card">
        <img src="${ad.image}">
        <div class="card-content">
          <h3>${ad.title}</h3>
          <p>$${ad.price}</p>
          <p>${ad.category}</p>
        </div>
      </div>
    `;
  });
}

displayAds();

// Form submit
document.getElementById("sellForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const newAd = {
    id: Date.now(),
    title: document.getElementById("title").value,
    price: document.getElementById("price").value,
    category: document.getElementById("category").value,
    image: document.getElementById("image").value,
    description: document.getElementById("description").value
  };

  myAds.push(newAd);

  // Save to localStorage
  localStorage.setItem("myAds", JSON.stringify(myAds));

  // Reset form
  this.reset();

  // Refresh UI
  displayAds();
});
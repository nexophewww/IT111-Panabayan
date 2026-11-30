// MAO NI ANG CODE SA SEARCH BAR
document.getElementById("searchForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const keyword = document.getElementById("searchInput").value.toLowerCase();
  const items = document.querySelectorAll(".searchable");
  let found = false;

  items.forEach(function(item) {
    if (item.textContent.toLowerCase().includes(keyword)) {
      item.style.display = "flex";
      found = true;
    } else {
      item.style.display = "none";
    }
  });

  if (keyword === "") {
    items.forEach(function(item) { item.style.display = "flex"; });
  } else if (!found) {
    alert("FAHH.. NO MATCH FOUND.");
  }
});

// MAO NING CODE SA PRIVATE MESSAGE.
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();
  document.getElementById("message").textContent =
    "THATS MY BOY.";
  this.reset();
});

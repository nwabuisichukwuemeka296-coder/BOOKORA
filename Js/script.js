// BOOKORA -JAVASCRIPT
 
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("active");
  const isOpen = navLinks.classList.contains("active");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );

});

// close menu after clicking a navigation link
const navigationItems = navLinks.querySelectorAll("a");
navigationItems. forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// SERVICE SEARCH
const searchForm = document.getElementById("searchForm");
const serviceSearch = document.getElementById("serviceSearch");
const serviceCards = document.querySelectorAll(".service-card");
const searchMessage = document.getElementById("searchMessage");

searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const searchValue = serviceSearch.value
      .trim()
      .toLowerCase();

      if (searchValue == "") {
        searchMessage.textContent =
        "Please enter a service to search.";

        return;
      }

      let matchingServices = 0;
      serviceCards. forEach(function (card) {

        const serviceName =
        card.dataset.service.toLowerCase();

        if (serviceName.includes(searchValue)) {
            card.classList.remove("hidden");
            matchingServices++;
        } else {
            card.classList.add("hidden");
        }
      });
      if (matchingServices > 0) {
        searchMessage.textContent =
        matchingServices + "matching service(s) found.";
      } else {
        searchMessage.textContent =
        "No matching category found. Try another search.";
      }
});

// RESET SEARCH WHEN THE SEARCH FIELD IS CLEARED
serviceSearch.addEventListener("input", function () {
    if (serviceSearch.value.trim() ==="") {
        serviceCards.forEach( function (card) {
            card.classList.remove("hidden");
        });
        searchMessage.textContent = "";

    }
});

// CONSOLE MESSAGE
console.log ("BOOKORA is running successfully");
console.log ("Navigation and service search are ready.");
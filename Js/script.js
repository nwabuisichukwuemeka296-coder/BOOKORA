
alert("BOOKORA JavaScript is connected!");
console.log("JavaScript is working!");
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
navigationItems.forEach(function (link) {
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

    const searchValue = serviceSearch.value.trim().toLowerCase();

      if (searchValue == "") {
        searchMessage.textContent ="Please enter a service to search.";
        return;
      }

      let matchingServices = 0;
      serviceCards.forEach(function (card) {
        const serviceName = card.dataset.service.toLowerCase();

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

// // RESET SEARCH WHEN THE SEARCH FIELD IS CLEARED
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



// PROVIDER PROFILES
// PROVIDER INFORMATION
const providerData ={
  david:{
    name:"David Okafor",
    category:"BEAUTY & SALON",
    profession: "Barber & Hair Stylist",
    image:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?=600",
    rating:"4.9",
    reviews:"(120 reviews)",
    location:"Enugu, Nigeria",
    bio:"David is a professional barber and hair stylist passionate about heloing clients look and feel their best. He provides quality grooming and hairstyling services.",
    experience:"5+ years",
    hours:"Monday and Saturday, 9:00AM - 7:00PM",
    startingPrice:"N5,000",

    services:[
      {
        name:"Classic Haircut",
        description:"Professional haircut and styling.",
        price:"N5,000."
      },
      {
        name:"Hair Treatment",
        description:"Hair care and treatment service.",
        price:"N8,000."
      },
      {
        name:"Beard Grooming",
        description:"Beard trimming and grooming.",
        price:"N3,000."
      }
    ]
  },
 
   amara:{
    name:"Dr. Amara Nwosu",
    category:"HEALTHCARE",
    profession: "Medical Practitioner",
    image:"https://images.unsplash.com/photo-1559839734-2b71ea197ec2?=600",
    rating:"4.8",
    reviews:"(95 reviews)",
    location:"Enugu, Nigeria",
    bio:"Dr. Amara is a medical professional committed to providing quality healthcare consultations and supporting patients through responsible medical care.",
    experience:"7+ years",
    hours:"Monday and Saturday, 9:00AM - 7:00PM",
    startingPrice:"N8,000",

    services:[
      {
        name:"General Consultation",
        description:"General medical consultation.",
        price:"N8,000."
      },

      {
        name:"Health Assessment",
        description:"General health assessment.",
        price:"N12,000."
      },
      {
        name:"Follow-up Consultation",
        description:"Follow-up appointment.",
        price:"N5,000."
      }
    ]
  },



  michael:{
    name:"Michael Eze",
    category:"EDUCATION",
    profession: "Private Tutor",
    image:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
    rating:"4.9",
    reviews:"(80 reviews)",
    location:"Enugu, Nigeria",
    bio:"Michael is a dedicated private tutor who helps students understand difficult subjects through personalised lessons and practical learning.",
    experience:"4+ years",
    hours:"Monday and Saturday, 9:00AM - 7:00PM",
    startingPrice:"N4,000",

    services:[
      {
        name:"Mathematics Tutoring",
        description:"Personalised mathematics lessons.",
        price:"N4,000."
      },

      {
        name:"Physics Tutoring",
        description:"Physics lessons and problem solving.",
        price:"N5,000."
      },
      {
        name:"Exam Preparation",
        description:"Preparation for examination",
        price:"N7,000."
      }
    ]
  }

};

// SELECT HTML ELEMENT
const profileOverlay =
 document.getElementById("profileOverlay");

 const closeProfile = document.getElementById("closeProfile");

 const profileButtons =
 document.querySelectorAll(".profile-btn");

//  DISPLAY PROVIDER PROFILE
function openProviderProfile(providerId){
  const provider =providerData[providerId];
  if(!provider){
    return;
  }
  document.getElementById("profileImage").src=
  provider.image;

  document.getElementById("profileName").textContent= provider.name;

  document.getElementById("profileCategory").textContent= provider.category;
  
  document.getElementById("profileProfession").textContent= provider.profession;

  document.getElementById("profileRating").textContent= provider.rating;

  document.getElementById("profileReviews").textContent= provider.reviews;

  document.getElementById("profileLocation").textContent= provider.location;
  document.getElementById("profileBio").textContent= provider.bio;
  document.getElementById("profileExperience").textContent= provider.experience;
  document.getElementById("profileHours").textContent= provider.hours;
  document.getElementById("profileStartingPrice").textContent= provider.startingPrice;
  
  // DISPLAY SERVICES
  const serviceList =
  document.getElementById("profileServiceList");
  serviceList.innerHTML ="";
  provider.services.forEach(function(service){
 const serviceItem=document.createElement("div");
 serviceItem.className="profile-service-item";

 const details=document.createElement("div");

 const name=document.createElement("h4");
 name.textContent=service.name;

 const description=document.createElement("P");
 description.textContent=service.description;

 details.appendChild(name);
 details.appendChild(description);

 const price=document.createElement("strong");
 price.textContent= service.price;

 serviceItem.appendChild(details);
 serviceItem.appendChild(price);

 serviceList.appendChild(serviceItem);
  });

  // SHOW PROFILE
  document.getElementById("profileBookingMessage").textContent="";

  profileOverlay.classList.add("show");
  document.body.style.overflow="hidden";
  if (closeProfile) {
    closeProfile.focus();
  } 
}

// OPEN PROFILE WHEN BUTTON IS CLCICKED
profileButtons.forEach(function(button){
  button.addEventListener("click",function(){
    const providerId =
    button.dataset.provider;
    openProviderProfile(providerId);
  });
});

// CLOSE PROFILE
function hideProviderProfile(){
  profileOverlay.classList.remove("show");
  document.body.style.overflow="";
}

// CLOSE BUTTON
closeProfile.addEventListener("click", hideProviderProfile);

// CLOSE WHEN CLCIKING OUTSIDE THE MODAL
profileOverlay.addEventListener("click",function(event){
  if (event.target === profileOverlay){
    hideProviderProfile();
  }
});

// CLOSE WITH ESCAPE KEY
document.addEventListener("keydown", function (event){
  if(
    event.key ==="Escape" &&
    profileOverlay.classList.contains("show")
  ){
    hideProviderProfile();
  }
});

// TEMPORARY BOOKING MESSAGE
document.getElementById("continueBooking")
.addEventListener("click", function(){
  document.getElementById("profileBookingMessage")
  .textContent =
  "Appointment scheduling will be available in the next stage.";
});

console.log("BOOKORA provider profils are ready!");

/* ===============================
   CITY DATA (ALL CITIES)
================================ */

const cities = [
  {
    name: "Hyderabad",
    description: "Fast-growing IT hub with luxury villas and gated communities.",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    buildings: [
      "Luxury Gated Villa – ₹ 1.2 Cr",
      "Premium Duplex Villa – ₹ 95 Lakhs",
      "High-rise Apartment – ₹ 70 Lakhs"
    ]
  },
  {
    name: "Bangalore",
    description: "India’s Silicon Valley offering smart and sustainable homes.",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
    buildings: [
      "Smart Tech Apartment – ₹ 75 Lakhs",
      "Green Smart Home – ₹ 85 Lakhs",
      "Studio Apartment – ₹ 60 Lakhs"
    ]
  },
  {
    name: "Chennai",
    description: "Coastal city known for independent and duplex-style houses.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d",
    buildings: [
      "Independent Duplex House – ₹ 90 Lakhs",
      "Beachside Villa – ₹ 1.1 Cr",
      "Gated Community Flat – ₹ 65 Lakhs"
    ]
  },
  {
    name: "Pune",
    description: "Education and IT hub with modern apartment living.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    buildings: [
      "Studio Apartment – ₹ 55 Lakhs",
      "2BHK Apartment – ₹ 65 Lakhs",
      "IT Park Residence – ₹ 75 Lakhs"
    ]
  },
  {
    name: "Tirupati",
    description: "Spiritual city with traditional and courtyard-style homes.",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914",
    buildings: [
      "Temple-style Courtyard Home – ₹ 65 Lakhs",
      "Traditional South Indian House – ₹ 55 Lakhs",
      "Budget Independent Home – ₹ 45 Lakhs"
    ]
  },
  {
    name: "Mumbai",
    description: "India’s financial capital with premium high-rise living.",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858",
    buildings: [
      "Luxury Sea-facing Apartment – ₹ 3.5 Cr",
      "High-rise Studio Flat – ₹ 1.2 Cr",
      "Premium Penthouse – ₹ 6 Cr"
    ]
  },
  {
    name: "Delhi",
    description: "Capital city blending heritage with modern residences.",
    image: "https://www.desaihomes.com/uploads/media/DD-Queens-Square-Banner-Image6475a35aeb7ad67349dc2d613e.png",
    buildings: [
      "Independent Builder Floor – ₹ 1.8 Cr",
      "Luxury Apartment – ₹ 2.5 Cr",
      "Gated Society Flat – ₹ 1.2 Cr"
    ]
  },
  {
    name: "Noida",
    description: "Planned smart city with modern infrastructure.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea",
    buildings: [
      "High-rise Apartment – ₹ 85 Lakhs",
      "Luxury Society Flat – ₹ 1.2 Cr",
      "Smart Home Apartment – ₹ 95 Lakhs"
    ]
  },
  {
    name: "Gurugram",
    description: "Corporate hub with luxury condos and gated villas.",
    image: "https://housing-images.n7net.in/4f2250e8/2ab9e78467041293072bd4baa8bb378e/v0/medium/cbs_luxury_builder_floors-sector_63-gurgaon-cbs_developer.jpeg",
    buildings: [
      "Luxury Condominium – ₹ 2.2 Cr",
      "Corporate Housing – ₹ 1.6 Cr",
      "Premium Villa – ₹ 3 Cr"
    ]
  },
  {
    name: "Ahmedabad",
    description: "Rapidly developing city with modern housing options.",
    image: "https://dandc.in/wp-content/uploads/2024/08/6-Notable-Real-Estate-Projects-By-DandC-Developers-In-Ahmedabad.webp",
    buildings: [
      "Row House – ₹ 75 Lakhs",
      "Luxury Apartment – ₹ 1.1 Cr",
      "Budget Flat – ₹ 55 Lakhs"
    ]
  },
  {
    name: "Kochi",
    description: "Port city with waterfront apartments and villas.",
    image: "https://threebestrated.in/images/ChoiceProperties-Kochi-KL.jpeg",
    buildings: [
      "Waterfront Apartment – ₹ 1.3 Cr",
      "Luxury Villa – ₹ 1.8 Cr",
      "Gated Community Flat – ₹ 85 Lakhs"
    ]
  },
  {
    name: "Coimbatore",
    description: "Peaceful industrial city with affordable housing.",
    image: "https://www.globuse.com/wp-content/uploads/2021/03/best-real-estate-company-in-Coimbatore.jpg",
    buildings: [
      "Independent House – ₹ 65 Lakhs",
      "Villa Community Home – ₹ 90 Lakhs",
      "Budget Apartment – ₹ 45 Lakhs"
    ]
  }
];

/* ===============================
   RENDER CITIES ON PAGE
================================ */

document.addEventListener("DOMContentLoaded", function () {
  const cityGrid = document.getElementById("cityGrid");
  if (!cityGrid) return;

  cities.forEach(city => {
    cityGrid.innerHTML += `
      <div class="city-card">
        <img src="${city.image}" alt="${city.name}">
        <div class="city-content">
          <h3>${city.name}</h3>
          <p>${city.description}</p>
          <div class="building-list">
            ${city.buildings.map(b =>
              `<div class="building-item">🏠 ${b}</div>`
            ).join("")}
          </div>
        </div>
      </div>
    `;
  });
});

/* ===============================
   EMAILJS (SAFE)
================================ */

if (typeof emailjs !== "undefined") {
  emailjs.init("oeIkIglj0ao09i83j");
}

function sendMail() {
  const name = document.getElementById("userName").value.trim();
  const email = document.getElementById("userEmail").value.trim();
  const message = document.getElementById("userMessage").value.trim();

  const successMsg = document.getElementById("successMsg");
  const errorMsg = document.getElementById("errorMsg");

  successMsg.style.display = "none";
  errorMsg.style.display = "none";

  if (!name || !email || !message) {
    errorMsg.innerText = "❌ Please fill all fields.";
    errorMsg.style.display = "block";
    return;
  }

  emailjs.send("service_gunzktp", "template_ucgizjz", {
    user_name: name,
    user_email: email,
    user_message: message
  })
  .then(() => {
    successMsg.style.display = "block";
  })
  .catch(() => {
    errorMsg.style.display = "block";
  });
}

// 1. TIME-BASED GREETING
const greetingElement = document.getElementById("greeting");
const currentHour = new Date().getHours();

if (currentHour < 12) {
  greetingElement.textContent = "Good Morning! Welcome to ManaKatha.";
} else if (currentHour < 17) {
  greetingElement.textContent = "Good Afternoon! Discover something beautiful.";
} else {
  greetingElement.textContent = "Good Evening1 Let's create memories.";
}

// 2. CURRENT FOOTER YEAR
document.getElementById("currentYear").textContent =
  new Date().getFullYear();

// 3. PRODUCT ARRAY
const products = [
  {
    name: "Personalised Photo Frame",
    description: "A beautiful frame for your favourite memories.",
    price: 499,
    category: "gifts",
    image: "images/photoframe.jpg"
  },
  {
    name: "Memory Scrapbook",
    description: "A handmade collection of special moments.",
    price: 599,
    category: "gifts",
    image: "images/memoryscrapbook.webp"
  },
  {
    name: "Crochet Flowers",
    description: "Handcrafted flowers that last forever.",
    price: 299,
    category: "handmade",
    image: "images/crochet-flowers.jpeg.webp"
  },
  {
    name: "Custom Gift Hamper",
    description: "A thoughtful hamper for every celebration.",
    price: 799,
    category: "gifts",
    image: "images/customizedhamper.avif"
  },
  {
    name: "Handmade Embroidery",
    description: "Artistic handmade details made with care.",
    price: 449,
    category: "handmade",
    image: "images/handmadeembroidary.webp"
  },
  {
    name: "Handloom Collection",
    description: "Explore thoughtfully selected traditional styles.",
    price: 1499,
    category: "fashion",
    image: "images/saree.jpeg"
  }
];

// 4. GENERATE PRODUCT CARDS USING A LOOP
const productGrid = document.getElementById("productGrid");

function displayProducts(category = "all") {
  productGrid.innerHTML = "";

  const filteredProducts = products.filter(function(product) {
    return category === "all" || product.category === category;
  });

  filteredProducts.forEach(function(product, index) {
    const card = document.createElement("article");

    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image}"
           alt="${product.name}"
           loading="lazy">

      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.description}</p>

        <div class="product-bottom">
          <span class="product-price">₹${product.price}</span>
          <button class="add-btn" data-index="${index}">
            Add to Cart
          </button>
        </div>
      </div>
    `;

    productGrid.appendChild(card);
  });
}

displayProducts();

// 5. CART COUNTER
let cartCount = 0;

const cartCountElement = document.getElementById("cartCount");
const cartMessage = document.getElementById("cartMessage");

productGrid.addEventListener("click", function(event) {
  if (event.target.classList.contains("add-btn")) {
    const selectedIndex = Number(event.target.dataset.index);
    const selectedProduct = products[selectedIndex];

    cartCount++;

    cartCountElement.textContent = cartCount;

    cartMessage.textContent =
      selectedProduct.name + " added to your cart!";
  }
});

// 6. PRODUCT CATEGORY FILTERS
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    filterButtons.forEach(function(item) {
      item.classList.remove("active");
    });

    button.classList.add("active");

    const selectedCategory = button.dataset.category;
    displayProducts(selectedCategory);
  });
});

// 7. DARK AND LIGHT THEME TOGGLE
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function() {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀";
  } else {
    themeToggle.textContent = "☾";
  }
});

// 8. CONTACT FORM VALIDATION
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const formSuccess = document.getElementById("formSuccess");

  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  formSuccess.textContent = "";

  let isValid = true;

  if (name.length < 3) {
    nameError.textContent = "Name must contain at least 3 characters.";
    isValid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }

  if (message.length < 10) {
    messageError.textContent = "Message must contain at least 10 characters.";
    isValid = false;
  }

  if (isValid) {
    formSuccess.textContent =
      "Thank you, " + name + "! Your enquiry has been validated.";

    contactForm.reset();
  }
});

// 9. BACK TO TOP BUTTON
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {
  if (window.scrollY > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// 10. MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(function(link) {
  link.addEventListener("click", function() {
    navLinks.classList.remove("open");
  });
});

// 11. CONFIRM BEFORE OPENING EXTERNAL LINKS
document.querySelectorAll(".external-link").forEach(function(link) {
  link.addEventListener("click", function(event) {
    const shouldContinue = confirm(
      "Would you like to open the external website?"
    );

    if (!shouldContinue) {
      event.preventDefault();
    }
  });
});

// 12. WELCOME MESSAGE
window.addEventListener("load", function() {
  alert("Welcome to ManaKatha! Every creation tells a story.");
});
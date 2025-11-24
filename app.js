document.addEventListener("DOMContentLoaded", () => {
    const logo = document.getElementById("logoToggle");
    const logo2 = document.getElementById("logoToggle2");

    const site1 = document.getElementById("site1");
    const site2 = document.getElementById("site2");

    function toggleSites() {
        if (site1.style.display === "none") {
            site1.style.display = "block";
            site2.style.display = "none";
        } else {
            site1.style.display = "none";
            site2.style.display = "block";
        }
    }

    logo.addEventListener("click", toggleSites);
    logo2.addEventListener("click", toggleSites);
});



/* Toggle Navigation for Mobile */
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('show');
});

// Close nav menu when clicking on link (mobile)
document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('show');
  });
});

/* Menu Data */
const menuData = {
  starters: [
    {name: "Homemade Vegetable Soup", price: "€6.50", description: "Daily fresh soup served with crusty bread"},
    {name: "Garlic Bread", price: "€4.95", description: "Wood-fired garlic bread with herbs"},
    {name: "Chicken Wings", price: "€8.95", description: "Buffalo style wings with blue cheese dip"},
    {name: "Onion Rings", price: "€5.95", description: "Beer battered golden onion rings"},
    {name: "Loaded Nachos", price: "€9.95", description: "Crispy tortilla chips with cheese, jalapeños, salsa"},
    {name: "Bruschetta", price: "€7.50", description: "Toasted bread with tomato, basil and mozzarella"},
    {name: "Potato Skins", price: "€7.95", description: "Crispy potato skins with bacon and cheese"}
  ],
  mains: [
    {name: "Pan-fried Chicken Breast", price: "€16.95", description: "Herb-crusted chicken with seasonal vegetables"},
    {name: "Homemade Chicken Goujons", price: "€13.95", description: "Tender chicken strips with garlic mayo"},
    {name: "Chicken Curry", price: "€14.95", description: "Mild curry with basmati rice and naan bread"},
    {name: "10oz Irish Sirloin Steak", price: "€24.95", description: "Grilled to perfection with chips and salad"},
    {name: "Fish and Chips", price: "€15.95", description: "Beer battered cod with hand-cut chips"},
    {name: "BBQ Pork Ribs", price: "€18.95", description: "Half rack with coleslaw and fries"},
    {name: "Chicken Tacos", price: "€12.95", description: "Three soft tacos with spiced chicken and guacamole"},
    {name: "Mini Sliders (3)", price: "€11.95", description: "Beef sliders with cheese and secret sauce"},
    {name: "Shepherd's Pie", price: "€13.95", description: "Traditional Irish recipe with lamb mince"},
    {name: "Salmon Fillet", price: "€19.95", description: "Grilled Atlantic salmon with lemon butter"}
  ],
  burgers: [
    {name: "The Planet Burger", price: "€13.95", description: "Double beef patty with cheese, lettuce, tomato"},
    {name: "Smoky Joe Burger", price: "€14.95", description: "BBQ beef with smoked bacon and onion rings"},
    {name: "Double Bacon & Cheese", price: "€15.95", description: "Two patties, double bacon, cheddar cheese"},
    {name: "Vegan Plant Burger", price: "€12.95", description: "Plant-based patty with avocado and vegan mayo"},
    {name: "Chicken Deluxe", price: "€13.95", description: "Grilled chicken breast with bacon and cheese"},
    {name: "The Junction Special", price: "€16.95", description: "House special with secret sauce and toppings"},
    {name: "Mushroom Swiss", price: "€14.50", description: "Beef patty with sautéed mushrooms and Swiss cheese"}
  ],
  pasta: [
    {name: "Tagliatelle Boscaiola", price: "€13.95", description: "Cream sauce with mushrooms and pancetta"},
    {name: "Italian Meatballs", price: "€14.95", description: "Homemade meatballs in rich tomato sauce"},
    {name: "Beef Lasagne", price: "€15.95", description: "Layered pasta with meat sauce and béchamel"},
    {name: "Vegetarian Lasagne", price: "€14.95", description: "Roasted vegetables with cheese sauce"},
    {name: "Carbonara", price: "€13.95", description: "Creamy pasta with bacon and parmesan"},
    {name: "Chicken Alfredo", price: "€15.50", description: "Grilled chicken with creamy alfredo sauce"},
    {name: "Penne Arrabbiata", price: "€12.95", description: "Spicy tomato sauce with chili and herbs"}
  ],
  salads: [
    {name: "Caesar Salad", price: "€9.95", description: "Crisp lettuce, croutons, parmesan, caesar dressing"},
    {name: "Chicken & Bacon Salad", price: "€12.95", description: "Mixed greens with grilled chicken and crispy bacon"},
    {name: "Goat Cheese Salad", price: "€11.95", description: "Warm goat cheese with walnuts and honey dressing"},
    {name: "Quinoa Power Bowl", price: "€10.95", description: "Quinoa, avocado, chickpeas, and tahini dressing"}
  ],
  beverages: [
    {name: "Coffee Selection", price: "€2.95 - €3.75", description: "Americano (€2.95), Latte (€3.45), Cappuccino (€3.25), Mocha (€3.75)"},
    {name: "Hot Chocolate", price: "€3.50", description: "Rich and creamy hot chocolate"},
    {name: "Irish Coffee", price: "€6.95", description: "Traditional Irish coffee with whiskey"},
    {name: "Fresh Orange Juice", price: "€3.95", description: "Freshly squeezed orange juice"},
    {name: "Smoothies", price: "€4.95", description: "Ask about our daily selection"},
    {name: "House Wine (glass)", price: "€5.95", description: "Red or white wine by the glass"},
    {name: "Craft Beer", price: "€4.95", description: "Local and imported craft beer selection"},
    {name: "Cocktails", price: "€8.95+", description: "Selection of classic and signature cocktails"}
  ],
  desserts: [
    {name: "Chocolate Brownie", price: "€6.95", description: "Warm brownie with vanilla ice cream"},
    {name: "Tiramisu", price: "€6.50", description: "Classic Italian dessert with coffee and mascarpone"},
    {name: "Cheesecake", price: "€6.95", description: "New York style with berry compote"},
    {name: "Apple Crumble", price: "€6.50", description: "Traditional crumble with custard"},
    {name: "Ice Cream Selection", price: "€4.95", description: "Ask about our flavors"},
    {name: "Afternoon Tea for Two", price: "€19.95", description: "Selection of sandwiches, scones, and cakes"}
  ]
};

// Demo data for reviews
let reviews = [
  {author: 'Emma C.', rating: 5, text: 'Absolutely magical experience and delicious food!'},
  {author: 'Tom H.', rating: 4, text: 'The Harry Potter theme is spot on and staff are super friendly.'},
  {author: 'Siobhan', rating: 5, text: 'Great gluten-free selection - highly recommend.'},
];

// Function to render reviews vertically
function renderReviews() {
  const container = document.getElementById('reviews-list');
  if (!container) return;
  container.innerHTML = '';
  reviews.slice().reverse().forEach(review => {
    const card = document.createElement('div');
    card.className = 'review__card';
    card.innerHTML = `
      <div class="review__rating">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
      <div class="review__text">${review.text}</div>
      <div class="review__author">— ${review.author}</div>
    `;
    container.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', function() {
  renderReviews();

  const form = document.getElementById('review-form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      const author = document.getElementById('review-author').value.trim();
      const rating = parseInt(document.getElementById('review-rating').value);
      const text = document.getElementById('review-text').value.trim();

      if (author && rating && text) {
        reviews.push({author, rating, text});
        renderReviews();
        form.reset();
      }
    });
  }
});



/* Populate Menu */
const menuContent = document.getElementById('menu-content');
const tabs = document.querySelectorAll('.menu__tab');

function createMenuItemHTML(item) {
  return `
    <div class="menu__item">
      <div class="menu__item-header">
        <h4>${item.name}</h4>
        <span class="menu__price">${item.price}</span>
      </div>
      <p>${item.description}</p>
    </div>
  `;
}

function displayMenu(category) {
  const items = menuData[category];
  menuContent.innerHTML = items.map(createMenuItemHTML).join('');
  tabs.forEach(tab => {
    tab.classList.toggle('active', tab.dataset.category === category);
    tab.setAttribute('aria-selected', tab.dataset.category === category ? 'true' : 'false');
    tab.tabIndex = tab.dataset.category === category ? 0 : -1;
  });
}

/* Initialize menu with starters */
displayMenu('starters');

/* Add event listeners on tabs */
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    displayMenu(tab.dataset.category);
  });
});

/* Populate Reviews Carousel */
const reviewsCarousel = document.querySelector('.reviews__carousel');

function createStars(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    stars += i <= rating ? '★' : '☆';
  }
  return stars;
}

function createReviewCardHTML(review) {
  return `
    <article class="review__card" tabindex="0" aria-label="Review by ${review.author}, rating ${review.rating} stars">
      <div class="review__rating">${createStars(review.rating)}</div>
      <p>${review.text}</p>
      <div class="review__author">– ${review.author}</div>
    </article>
  `;
}

reviewsCarousel.innerHTML = reviewsData.map(createReviewCardHTML).join('');

/* Optional: add drag scroll for reviews carousel */
let isDown = false;
let startX, scrollLeft;

reviewsCarousel.addEventListener('mousedown', (e) => {
  isDown = true;
  reviewsCarousel.classList.add('active');
  startX = e.pageX - reviewsCarousel.offsetLeft;
  scrollLeft = reviewsCarousel.scrollLeft;
});
reviewsCarousel.addEventListener('mouseleave', () => {
  isDown = false;
  reviewsCarousel.classList.remove('active');
});
reviewsCarousel.addEventListener('mouseup', () => {
  isDown = false;
  reviewsCarousel.classList.remove('active');
});
reviewsCarousel.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - reviewsCarousel.offsetLeft;
  const walk = (x - startX) * 2; //scroll-fast
  reviewsCarousel.scrollLeft = scrollLeft - walk;
});

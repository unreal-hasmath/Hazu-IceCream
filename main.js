// --- 1. ORIGINAL MOBILE MENU TOGGLE ---
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");
  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute(
    "class",
    isOpen ? "ri-close-line" : "ri-menu-3-line"
  );
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-3-line");
});

// --- 2. DYNAMIC FLAVOR THEMING ---
const root = document.documentElement;
const popularCards = document.querySelectorAll(".popular__card");
const flavorColors = ["#FF007F", "#00F0FF", "#8A2BE2"];
const defaultColor = "#FF007F";

popularCards.forEach((card, index) => {
  card.addEventListener("mouseenter", () => {
    root.style.setProperty("--primary-color", flavorColors[index]);
  });
  card.addEventListener("mouseleave", () => {
    root.style.setProperty("--primary-color", defaultColor);
  });
});

// --- 3. MATRIX CART WITH + / - QUANTITY AND CHECKOUT ---
let cart = []; 
const cartBtn = document.getElementById('cart-btn');
const closeCart = document.getElementById('close-cart');
const cartSidebar = document.getElementById('cart-sidebar');
const checkoutBtn = document.querySelector('.checkout-btn');
const orderModal = document.getElementById('order-success-modal');

cartBtn.onclick = () => cartSidebar.classList.add('open');
closeCart.onclick = () => cartSidebar.classList.remove('open');

function updateCartUI() {
    const list = document.getElementById('cart-items-list');
    const count = document.getElementById('cart-count');
    const totalEl = document.getElementById('cart-total-price');
    
    list.innerHTML = cart.length === 0 ? '<li class="empty-msg">Cart is empty...</li>' : '';
    let total = 0;
    let totalItems = 0;
    
    cart.forEach((item, index) => {
        total += (item.price * item.quantity);
        totalItems += item.quantity;
        list.innerHTML += `
            <li class="cart-item">
                <div class="item-info">
                    <span>${item.name}</span>
                    <span style="color:var(--primary-color);">₹${item.price * item.quantity}</span>
                </div>
                <div class="item-controls">
                    <button onclick="changeQty(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQty(${index}, 1)">+</button>
                </div>
            </li>
        `;
    });
    
    count.innerText = totalItems;
    totalEl.innerText = `₹${total}`;
}

window.quickAdd = (name, price) => {
    const existing = cart.find(item => item.name === name);
    if(existing) {
        existing.quantity += 1;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    updateCartUI();
    cartSidebar.classList.add('open');
};

window.changeQty = (index, delta) => {
    cart[index].quantity += delta;
    if(cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    updateCartUI();
};

// CHECKOUT LOGIC
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Your Matrix Cart is empty!");
        return;
    }
    
    orderModal.classList.add('show');
    cartSidebar.classList.remove('open');
    
    cart = [];
    updateCartUI();
    
    setTimeout(() => {
        orderModal.classList.remove('show');
    }, 3000);
});

// --- 4. THE MATRIX LAB ---
const LAB_DATA = {
    flavors: [
        { id: 'f1', name: 'Cyber Vanilla', price: 120, img: 'assets/scoop-vanilla.png' },
        { id: 'f2', name: 'Neon Strawberry', price: 150, img: 'assets/scoop-strawberry.png' },
        { id: 'f3', name: 'Dark Chocolate', price: 140, img: 'assets/scoop-chocolate.png' },
        { id: 'f4', name: 'Matcha Matrix', price: 160, img: 'assets/scoop-matcha.png' },
        { id: 'f5', name: 'Blueberry Glitch', price: 155, img: 'assets/scoop-blueberry.png' }
    ],
    toppings: [
        { id: 't1', name: 'Choco Chips', price: 40, img: 'assets/top-chips.png' },
        { id: 't2', name: 'Oreo Crumbles', price: 50, img: 'assets/top-oreo.png' },
        { id: 't3', name: 'Neon Sprinkles', price: 30, img: 'assets/top-sprinkles.png' },
        { id: 't4', name: 'Almond Flakes', price: 60, img: 'assets/top-almond.png' },
        { id: 't5', name: 'Gummy Bears', price: 45, img: 'assets/top-gummy.png' },
        { id: 't6', name: 'Gold Dust', price: 100, img: 'assets/top-gold.png' },
        { id: 't7', name: 'Mini Marshmallows', price: 40, img: 'assets/top-marshmallow.png' },
        { id: 't8', name: 'Shredded Coconut', price: 35, img: 'assets/top-coconut.png' },
        { id: 't9', name: 'Silver Pearls', price: 55, img: 'assets/top-pearls.png' },
        { id: 't10', name: 'Cookie Dough', price: 65, img: 'assets/top-dough.png' },
        { id: 't11', name: 'Crushed KitKat', price: 50, img: 'assets/top-kitkat.png' },
        { id: 't12', name: 'Brownie Cubes', price: 75, img: 'assets/top-brownie.png' },
        { id: 't13', name: 'Wafer Sticks', price: 45, img: 'assets/top-wafer.png' },
        { id: 't14', name: 'Popping Boba', price: 60, img: 'assets/top-boba.png' },
        { id: 't15', name: 'Cyber Flowers', price: 80, img: 'assets/top-flowers.png' },
        { id: 't16', name: 'Caramel Popcorn', price: 50, img: 'assets/top-popcorn.png' },
        { id: 't17', name: 'Pretzel Bits', price: 40, img: 'assets/top-pretzel.png' },
        { id: 't18', name: 'White Shavings', price: 45, img: 'assets/top-whitechoco.png' },
        { id: 't19', name: 'Nutty Brittle', price: 55, img: 'assets/top-brittle.png' },
        { id: 't20', name: 'Cereal Rings', price: 30, img: 'assets/top-cereal.png' }
    ],
    syrups: [
        { id: 's1', name: 'Hot Fudge', price: 50, img: 'assets/syrup-chocolate.png' },
        { id: 's2', name: 'Caramel Rain', price: 40, img: 'assets/syrup-caramel.png' },
        { id: 's3', name: 'Berry Blast', price: 45, img: 'assets/syrup-berry.png' },
        { id: 's4', name: 'Honey Drizzle', price: 35, img: 'assets/syrup-honey.png' },
        { id: 's5', name: 'Magic Shell', price: 60, img: 'assets/syrup-magic.png' }
    ]
};

let labSelection = { flavors: [], toppings: [], syrup: null };

function renderLabOptions() {
    const fGrid = document.getElementById('flavor-options');
    const tGrid = document.getElementById('topping-options');
    const sGrid = document.getElementById('syrup-options');

    if(fGrid) LAB_DATA.flavors.forEach(item => fGrid.innerHTML += createOptionCard(item, 'flavor'));
    if(tGrid) LAB_DATA.toppings.forEach(item => tGrid.innerHTML += createOptionCard(item, 'topping'));
    if(sGrid) LAB_DATA.syrups.forEach(item => sGrid.innerHTML += createOptionCard(item, 'syrup'));
}

function createOptionCard(item, type) {
    return `<div class="option-card" id="${item.id}" onclick="handleLabSelect('${item.id}', '${type}')">
        <img src="${item.img}"><p>${item.name}</p><span>₹${item.price}</span>
    </div>`;
}

window.handleLabSelect = (id, type) => {
    const card = document.getElementById(id);
    if (type === 'flavor') {
        if (labSelection.flavors.includes(id)) {
            labSelection.flavors = labSelection.flavors.filter(i => i !== id);
            card.classList.remove('selected');
        } else {
            labSelection.flavors.push(id);
            card.classList.add('selected');
        }
    } else if (type === 'topping') {
        if (labSelection.toppings.includes(id)) {
            labSelection.toppings = labSelection.toppings.filter(i => i !== id);
            card.classList.remove('selected');
        } else {
            labSelection.toppings.push(id);
            card.classList.add('selected');
        }
    } else {
        if (labSelection.syrup === id) {
            labSelection.syrup = null;
            card.classList.remove('selected');
        } else {
            if (labSelection.syrup) document.getElementById(labSelection.syrup).classList.remove('selected');
            labSelection.syrup = id;
            card.classList.add('selected');
        }
    }
    updateLabVisuals();
};

function updateLabVisuals() {
    const fLayer = document.getElementById('flavor-layers');
    const tLayer = document.getElementById('topping-layers');
    const sLayer = document.getElementById('syrup-layer');
    const bill = document.getElementById('bill-items');
    const priceTag = document.getElementById('total-price');
    const addBtn = document.getElementById('add-to-cart-lab');

    if(!fLayer) return;

    fLayer.innerHTML = ''; tLayer.innerHTML = ''; sLayer.innerHTML = ''; bill.innerHTML = '';
    let currentTotal = 0;

    labSelection.flavors.forEach((fid, index) => {
        const item = LAB_DATA.flavors.find(f => f.id === fid);
        currentTotal += item.price;
        let bottomPos = 110 + (index * 45); 
        fLayer.innerHTML += `<img src="${item.img}" style="bottom:${bottomPos}px; z-index:${10+index};">`;
        bill.innerHTML += `<li>${item.name} <span style="color:var(--primary-color);">₹${item.price}</span></li>`;
    });

    labSelection.toppings.forEach((tid, index) => {
        const item = LAB_DATA.toppings.find(t => t.id === tid);
        currentTotal += item.price;
        let tBottom = 130 + ((labSelection.flavors.length - 1) * 45) + (index * 5);
        tLayer.innerHTML += `<img src="${item.img}" style="bottom:${tBottom}px; z-index:${20+index};">`;
        bill.innerHTML += `<li>${item.name} <span style="color:var(--primary-color);">₹${item.price}</span></li>`;
    });

    if (labSelection.syrup) {
        const item = LAB_DATA.syrups.find(s => s.id === labSelection.syrup);
        currentTotal += item.price;
        let sBottom = 120 + ((labSelection.flavors.length - 1) * 45);
        sLayer.innerHTML += `<img src="${item.img}" style="bottom:${sBottom}px;">`;
        bill.innerHTML += `<li>${item.name} <span style="color:var(--primary-color);">₹${item.price}</span></li>`;
    }

    priceTag.innerText = `₹${currentTotal}`;
    addBtn.disabled = labSelection.flavors.length === 0;
}

if(document.getElementById('add-to-cart-lab')){
  document.getElementById('add-to-cart-lab').onclick = () => {
      const total = parseInt(document.getElementById('total-price').innerText.replace('₹',''));
      
      const existing = cart.find(item => item.name === "Custom Matrix Lab Scoop");
      if(existing) {
          existing.price += total; 
          existing.quantity += 1;
      } else {
          cart.push({ name: "Custom Matrix Lab Scoop", price: total, quantity: 1 });
      }
      
      updateCartUI();
      cartSidebar.classList.add('open');
      
      labSelection = { flavors: [], toppings: [], syrup: null };
      document.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
      updateLabVisuals();
  };
}

renderLabOptions();

// --- 5. ORIGINAL SCROLL REVEAL ANIMATIONS ---
const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

ScrollReveal().reveal(".header__image img", { duration: 1000 });
ScrollReveal().reveal(".header__content h1", { ...scrollRevealOption, delay: 500 });
ScrollReveal().reveal(".header__content .section__description", { ...scrollRevealOption, delay: 1000 });
ScrollReveal().reveal(".header__btn", { ...scrollRevealOption, delay: 1500 });
ScrollReveal().reveal(".header__content .socials", { ...scrollRevealOption, delay: 2000 });
ScrollReveal().reveal(".popular__card", { ...scrollRevealOption, interval: 500 });
ScrollReveal().reveal(".discover__card img", { ...scrollRevealOption, origin: "left" });
ScrollReveal().reveal(".discover__card:nth-child(2) img", { ...scrollRevealOption, origin: "right" });
ScrollReveal().reveal(".discover__card__content h4", { ...scrollRevealOption, delay: 500 });
ScrollReveal().reveal(".discover__card__content .section__description", { ...scrollRevealOption, delay: 1000 });
ScrollReveal().reveal(".discover__card__content h3", { ...scrollRevealOption, delay: 1500 });
ScrollReveal().reveal(".discover__card__btn", { ...scrollRevealOption, delay: 2000 });
ScrollReveal().reveal(".customizer__grid", { ...scrollRevealOption, delay: 300 });
ScrollReveal().reveal(".banner__content .section__header", { ...scrollRevealOption });
ScrollReveal().reveal(".banner__content .section__description", { ...scrollRevealOption, delay: 500 });
ScrollReveal().reveal(".banner__card", { ...scrollRevealOption, delay: 1000, interval: 500 });
ScrollReveal().reveal(".subscribe__content .section__header", { ...scrollRevealOption });
ScrollReveal().reveal(".subscribe__content .section__description", { ...scrollRevealOption, delay: 500 });
ScrollReveal().reveal(".subscribe__content form", { ...scrollRevealOption, delay: 1000 });
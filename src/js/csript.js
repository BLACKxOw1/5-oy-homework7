function $(selector, ctx = document) {
  return ctx.querySelector(selector);
}

function $all(selector, ctx = document) {
  return Array.from(ctx.querySelectorAll(selector));
}

document.addEventListener("DOMContentLoaded", () => {
  renderCartItems();
  updateSummary();
  restoreLikes();
});

// === Savatchaga qo‘shish ===
function setToMarket(button) {
  const card = button.closest(".product");
  if (!card) return;

  // data atributlardan olish
  const title = card.querySelector("[data-title]")?.dataset.title || "";
  const price = parseFloat(card.querySelector("[data-price]")?.dataset.price) || 0;
  const img = card.querySelector("[data-img]")?.dataset.img || "";

  if (!price || !title) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let found = cart.find((item) => item.title === title);

  if (found) {
    found.quantity++; // agar bor bo‘lsa miqdorni oshiramiz
  } else {
    cart.push({ title, price, img, quantity: 1, checked: true }); // yangi mahsulot
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCartItems();
  updateSummary();

  button.innerText = "В корзине ✅";
  button.style.backgroundColor = "#70C05B";
  button.style.color = "white";
}

// === Savatcha render qilish ===
function renderCartItems() {
  const container = document.querySelector(".flex-1");
  if (!container) return;
  container.innerHTML = "";

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (!cart.length) {
    container.innerHTML =
      '<div class="py-8 px-4 text-gray-600">Корзина пуста</div>';
    updateSummary();
    return;
  }

  cart.forEach((item, index) => {
    const total = (item.price * item.quantity).toFixed(2);
    const row = document.createElement("div");
    row.className =
      "flex h-[72px] w-full justify-between items-center bg-white rounded-[4px] mb-[24px]";
    row.innerHTML = `
      <div class="flex gap-[10px] relative">
        <img src="${item.img}" alt="404" class="w-[80px] h-[60px] self-start relative">
        <span data-checkbox data-index="${index}"
          class="absolute w-[24px] h-[24px] top-0 left-0 ${item.checked ? "bg-[#70C05B]" : "bg-white"} rounded-[4px] border border-[#F3F2F1] flex items-center justify-center cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
            fill="none" stroke="white" stroke-width="2" class="w-4 h-4" style="display:${item.checked ? "block" : "none"}">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </span>
        <div class="flex flex-col gap-[10px] ml-8">
          <h2 class="text-[#414141] text-[16px] font-normal leading-[150%] max-w-[300px] truncate">${item.title}</h2>
          <div class="flex items-center gap-[8px] pt-[8px]">
            <p class="text-[#414141] font-bold text-[12px] pr-2">${item.price} ₽</p>
            <p class="text-[#606060] font-normal text-[12px]">за шт.</p>
          </div>
        </div>
      </div>
      <div class="w-[100px] h-[40px] bg-[#70C05B] rounded-[4px] flex items-center justify-evenly text-white">
        <button onclick="decreaseQuantity(${index})" class="text-2xl cursor-pointer">-</button>
        <p class="text-[16px]">${item.quantity}</p>
        <button onclick="increaseQuantity(${index})" class="text-2xl cursor-pointer">+</button>
      </div>
      <div class="text-[18px] font-bold text-[#414141] pr-2 self-start pt-2">${total} ₽</div>
    `;
    container.appendChild(row);
  });

  initCheckbox(container);
  updateSummary();
}

// === Checkboxlar ===
function initCheckbox(scope = document) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  $all("span[data-checkbox]", scope).forEach((checkbox) => {
    const index = parseInt(checkbox.getAttribute("data-index"));
    const icon = checkbox.querySelector("svg");
    checkbox.onclick = () => {
      const active = checkbox.classList.contains("bg-[#70C05B]");
      checkbox.classList.toggle("bg-[#70C05B]", !active);
      checkbox.classList.toggle("bg-white", active);
      icon.style.display = active ? "none" : "block";
      cart[index].checked = !active;
      localStorage.setItem("cart", JSON.stringify(cart));
      updateSummary();
    };
  });
}

// === Miqdorni o‘zgartirish ===
function increaseQuantity(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (!cart[index]) return;
  cart[index].quantity++;
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCartItems();
}

function decreaseQuantity(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (!cart[index]) return;
  cart[index].quantity--;
  if (cart[index].quantity <= 0) cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCartItems();
}

// === Tanlanganlarni o‘chirish ===
function deleteSelected() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart = cart.filter((item) => !item.checked);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCartItems();
}

function selectAll() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.forEach((item) => (item.checked = true));
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCartItems();
}

// === Yakuniy hisob-kitob ===
function updateSummary() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = totalPrice * 0.03;
  const finalPrice = totalPrice - discount;
  const bonus = Math.floor(finalPrice / 10);

  const itemsEl = document.querySelector(".summary-items");
  const totalPriceEl = document.querySelector(".summary-price");
  const discountEl = document.querySelector(".summary-discount");
  const finalPriceEl = document.querySelector(".summary-final");
  const bonusEl = document.querySelector(".summary-bonus");
  const minBlock = document.querySelector(".summary-minimum");

  if (itemsEl) itemsEl.textContent = totalItems + " товара";
  if (totalPriceEl) totalPriceEl.textContent = totalPrice.toFixed(2) + " ₽";
  if (discountEl) discountEl.textContent = "-" + discount.toFixed(2) + " ₽";
  if (finalPriceEl) finalPriceEl.textContent = finalPrice.toFixed(2) + " ₽";
  if (bonusEl) bonusEl.textContent = "Вы получаете " + bonus + " бонусов";

  if (minBlock) {
    minBlock.style.display = finalPrice < 1000 ? "flex" : "none";
  }
}

// === Like tizimi ===
function getLikee(el) {
  const id = el.getAttribute("data-id");
  let likes = JSON.parse(localStorage.getItem("likes")) || [];

  if (likes.includes(id)) {
    likes = likes.filter((likeId) => likeId !== id);
    el.src = "../../images/main/heart.svg";
    el.style.opacity = "50%";
  } else {
    likes.push(id);
    el.src = "../../images/main/icons8-love-32.png";
    el.style.opacity = "100%";
  }

  localStorage.setItem("likes", JSON.stringify(likes));
}

function restoreLikes() {
  const likes = JSON.parse(localStorage.getItem("likes")) || [];
  document.querySelectorAll(".like-btn").forEach((el) => {
    const id = el.getAttribute("data-id");
    if (likes.includes(id)) {
      el.src = "../../images/main/icons8-love-32.png";
      el.style.opacity = "100%";
    } else {
      el.src = "../../images/main/heart.svg";
      el.style.opacity = "50%";
    }
  });
}

// === Katalog menyu ===
function getCatalog() {
  const catalogMenu = document.getElementById("catalogMenu");
  catalogMenu.classList.toggle("hidden");
}

// === Global qilish ===
window.getLikee = getLikee;
window.setToMarket = setToMarket;
window.increaseQuantity = increaseQuantity;
window.decreaseQuantity = decreaseQuantity;
window.deleteSelected = deleteSelected;
window.selectAll = selectAll;
window.getCatalog = getCatalog;








// catalog menyuni ochib-yopish
function getCatalog() {
  const menu = document.getElementById("catalogMenu");
  if (menu.classList.contains("hidden")) {
    menu.classList.remove("hidden");
  } else {
    menu.classList.add("hidden");
  }
}

// kategoriya bosilganda rang berish
function getBgColor(element) {
  const items = document.querySelectorAll("#catalogMenu li");
  items.forEach(item => {
    item.style.backgroundColor = ""; // eski rangni olib tashlaydi
  });
  element.style.backgroundColor = "#FCD5BA"; // tanlangan element ranglanadi
}

// layk bosilganda yurakni almashtirish
function getLikee(el) {
  if (el.getAttribute("src").includes("heart.svg")) {
    el.setAttribute("src", "../../images/main/heart-red.svg");
    el.style.opacity = "1";
  } else {
    el.setAttribute("src", "../../images/main/heart.svg");
    el.style.opacity = "0.5";
  }
}

// mahsulotni savatga qo‘shish
function setToMarket(button) {
  const product = button.closest(".product");
  const title = product.querySelector("[data-title]")?.getAttribute("data-title") || "No title";
  const price = product.querySelector("[data-price]")?.getAttribute("data-price") || "0";
  const img = product.querySelector("img[data-image]")?.getAttribute("data-image") || "";

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({ title, price, img });

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Mahsulot savatga qo‘shildi!");
}

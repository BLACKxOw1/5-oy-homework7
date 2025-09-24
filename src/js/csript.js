// // bu yerda catalog button bor
document.addEventListener("DOMContentLoaded", () => {
  const menu = document.getElementById("catalogMenu");
  const savedState = localStorage.getItem("catalogOpen");

  if (savedState === "true") {
    menu.classList.remove("hidden");
  } else {
    menu.classList.add("hidden");
  }

  const saved = localStorage.getItem("activeCategory");
  if (saved) {
    const el = document.querySelector(`#catalogMenu li[data-category="${saved}"]`);
    if (el) el.classList.add("active-category");
  }
});

function getCatalog() {
  const menu = document.getElementById("catalogMenu");
  menu.classList.toggle("hidden");

  if (menu.classList.contains("hidden")) {
    localStorage.setItem("catalogOpen", "false");
  } else {
    localStorage.setItem("catalogOpen", "true");
  }
}

// // bu yerda catalog button ichidagi li lar bor
function getBgColor(element) {
  const category = element.getAttribute("data-category");

  if (element.classList.contains("active-category")) {
    element.classList.remove("active-category");
    localStorage.removeItem("activeCategory");
  } else {
    document.querySelectorAll("#catalogMenu li[data-category]").forEach(li => {
      li.classList.remove("active-category");
    });

    element.classList.add("active-category");
    localStorage.setItem("activeCategory", category);
  }
}

// // bu yerda like button bor

document.addEventListener("DOMContentLoaded", () => {
  const likeBtns = document.querySelectorAll(".like-btn");
  likeBtns.forEach(btn => {
    const id = btn.getAttribute("data-id");
    const liked = localStorage.getItem("like-" + id);
    if (liked === "true") {
      btn.src = "../../images/main/icons8-love-32.png";
    } else {
      btn.src = "../../images/main/heart.svg";
    }
  });
});

function getLikee(el) {
  const id = el.getAttribute("data-id");
  const liked = localStorage.getItem("like-" + id);

  if (liked === "true") {
    el.src = "../../images/main/heart.svg";
    localStorage.setItem("like-" + id, "false");
  } else {
    el.src = "../../images/main/icons8-love-32.png";
    localStorage.setItem("like-" + id, "true");
  }
}


// // bu yerda cart button bor  


const toggle = document.getElementById("toggle");
const knob = document.getElementById("knob");


let state = localStorage.getItem("toggleState") || "left";

if (state === "right") {
  knob.style.transform = "translateX(18px)";
} else {
  knob.style.transform = "translateX(0)";
}

toggle.addEventListener("click", () => {
  if (state === "left") {
    knob.style.transform = "translateX(18px)";
    state = "right";
  } else {
    knob.style.transform = "translateX(0)";
    state = "left";
  }

  localStorage.setItem("toggleState", state);
});


// // bu yerda ikki marta bosganda categoriesini ochish va yopish


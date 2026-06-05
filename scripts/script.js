// Модальне вікно

let openModal = document.querySelector(".open-modal");
let closeModal = document.querySelector(".close-modal");
let modalWrapper = document.querySelector(".modal-wrapper");
// console.log(openModal);
// console.log(closeModal);
// console.log(modalWrapper);
openModal.addEventListener("click", function () {
  modalWrapper.style.display = "flex";
});
closeModal.addEventListener("click", function () {
  modalWrapper.style.display = "none";
});
document.addEventListener("keydown", function (event) {
  if (event.code === "Escape") {
    modalWrapper.style.display = "none";
  }
});
modalWrapper.addEventListener("click", function () {
  if (event.target === modalWrapper) {
    modalWrapper.style.display = "none";
  }
});

// Таби

let tabs = document.querySelectorAll(".tab");
let cards = document.querySelectorAll(".card");

for (let tab of tabs) {
  tab.addEventListener("click", nothing);
}

function nothing() {
  for (let tab of tabs) {
    tab.classList.remove("tabs-active");
  }
  event.target.classList.add("tabs-active");
  let filter = event.target.getAttribute("data-target");
  // console.log(filter);
  for (let card of cards) {
    let filt = card.getAttribute("data-id");
    if (filter === filt) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  }
}
for (let card of cards) {
  let filt = card.getAttribute("data-id");
  if ("centre" === filt) {
    card.style.display = "block";
  } else {
    card.style.display = "none";
  }
}

// слайдер

let slides = document.querySelectorAll(".slide");
let dots = document.querySelectorAll(".dot");
let next = document.querySelector(".nextBtn");
let back = document.querySelector(".backBtn");
let parts = document.querySelectorAll(".fakttxt");
console.log(parts);
console.log(slides);
console.log(dots);
console.log(next);
console.log(back);

let number = 0;
show();

function show() {
  for (let slide of slides) {
    slide.style.display = "none";
  }
  for (let dot of dots) {
    dot.classList.remove("active");
  }
  slides[number].style.display = "flex";
  dots[number].classList.add("active");
  for (let part of parts) {
    part.style.display = "none";
  }
  parts[number].style.display = "block";
}
let tixts = document.querySelectorAll(".list-text");
let listtixts = document.querySelectorAll(".list-header");

next.addEventListener("click", function () {
  number = number + 1;
  if (number === 5) {
    number = 0;
  }
  show();
  for (let tixt of tixts) {
    tixt.style.display = "none";
  }
  for (let listtixt of listtixts) {
    listtixt.classList.remove("open");
  }
});
back.addEventListener("click", function () {
  number = number - 1;
  if (number === -1) {
    number = 4;
  }
  show();
  for (let tixt of tixts) {
    tixt.style.display = "none";
  }
  for (let listtixt of listtixts) {
    listtixt.classList.remove("open");
  }
});

for (let i = 0; i <= 4; i = i + 1) {
  dots[i].addEventListener("click", function () {
    number = i;
    show();
    for (let tixt of tixts) {
      tixt.style.display = "none";
    }
    for (let listtixt of listtixts) {
      listtixt.classList.remove("open");
    }
  });
}

let forma = document.querySelector(".modal-form");
let ok = document.querySelector(".modal-btn");

ok.addEventListener("click", function () {
  event.preventDefault();
  let word = forma.userword.value;
  console.log(word);
  if (word.toLowerCase() === "steam") {
    window.location.href =
      "https://store.steampowered.com/app/3240220/Grand_Theft_Auto_V_Enhanceed/";
    modalWrapper.style.display = "none";
  }
  if (word.toLowerCase() === "epic games") {
    window.location.href =
      " https://store.epicgames.com/p/grand-theft-auto-v?lang=ua";
    modalWrapper.style.display = "none";
  }
});

$(document).ready(function () {
  $(".list-header").on("click", function () {
    $(this).toggleClass("open");

    $(this).next().slideToggle(800);
  });
  //ніхто нижче не пише
});

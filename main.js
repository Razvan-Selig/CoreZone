let show = document.querySelector(".overlay")
let close = document.querySelector(".close")
let menu = document.querySelector(".menu")

let numbersValue = document.querySelectorAll(".numbers-count")

/* Form Info */
let form = document.querySelector("#form")

/* Login */

let login = document.querySelector(".login")
let popUp = document.querySelector(".pop-up")

login.addEventListener("click", () => {
  popUp.classList.toggle("login")
})


/* Navigation window for mobile */

function showNav(){
    show.style.width = "100%"
}

function closeNav(){
    show.style.width = "0%"
}

menu.addEventListener("click", showNav)
close.addEventListener("click", closeNav)

/* End navigation window for mobile */

/* Counter */

let interval = 2000

numbersValue.forEach(value => {
  let startValue = 0
  let endValue = Math.floor(value.getAttribute("data-val"))
  let duration = Math.floor(interval/endValue)
  let counter = setInterval(function(){
    startValue += 1
    value.textContent = startValue

    if(startValue >= endValue){
      clearInterval(counter)
    }
  }, duration)
}, 1)

/* End Counter */


    /* Swiper */
new Swiper(".mySwiper", {
  slidesPerView: 3.5,
  spaceBetween: 10,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
  },
  grabCursor: true,
  breakpoints: {
    1200: {
      slidesPerView: 3.5
    },
    992: {
      slidesPerView: 3
    },
    700: {
      slidesPerView: 2
    },
    480: {
      slidesPerView: 1
    },
    100: {
      slidesPerView: 1
    }
  }
});

    /* End Swiper */

/* POST */

let url = "http://localhost:3000/users"

form.addEventListener("submit", (e) => {
  e.stopImmediatePropagation()

  let formData = new FormData(form)

  let data = Object.fromEntries(formData)

  fetch(url, {
    method: `POST`,
    headers: {
      "Content-Type":"application/json"
    },
    body: JSON.stringify(data)
  })
})
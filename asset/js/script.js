"use strict";
let secretNumber = Math.trunc(Math.random() * 20) + 1;
let highScore = 0;
let score = 20;
const scorePlace = document.querySelector(".score");
console.log(secretNumber);
let numberPlace = document.querySelector(".number");
let message = document.querySelector(".message");

document.querySelector(".check").addEventListener("click", function () {
  const guss = Number(document.querySelector(".guess").value);

  if (guss) {
    if (guss === secretNumber) {
      message.textContent = "آفرین! 😊 دقیق حدس زدی";
      document.querySelector(".number").textContent = guss;
      document.querySelector("body").style.backgroundColor = "#60b347";
      if (score > highScore) {
        document.querySelector(".highscore").textContent = score;
        highScore = score;
      }
    } else if (guss !== secretNumber) {
      let highOrLow = guss > secretNumber ? "بزرگ" : "کوچک";
      if (score > 1) {
        message.textContent = `هنوز ${highOrLow} است`;
        score--;
        scorePlace.textContent = score;
      } else {
        scorePlace.textContent = 0;
        message.textContent = "متاسفانه شما باختید😒";
      }
    }
    numberPlace.textContent = guss;
  } else {
    message.textContent = "عددی انتخاب نشده است .";
  }
});

document.querySelector(".again").addEventListener("click", function () {
  score = 20;
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  console.log(secretNumber);
  numberPlace.textContent = "?";
  document.querySelector(".guess").value = "";
  scorePlace.textContent = score;
  document.querySelector("body").style.backgroundColor = "#222";
  message.textContent = "دوباره کارت رو شروع کن!";
});

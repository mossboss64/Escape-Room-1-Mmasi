let flashlightClicked = false; /* flashlight functioning */
function flashlightCursor() {
  if (flashlightClicked === false) {
    document.body.style.cursor = "url('images/flashlight-cursor.png'), auto";
    flashlightClicked = true;
    document.getElementById("box1").src = "images/buttonback.png";
    document.onmousemove = function (event) {
      document.body.style.backgroundImage =
        "radial-gradient(circle 120px at " +
        event.clientX +
        "px " +
        event.clientY +
        "px, transparent, rgba(0, 0, 0, 0.85)), url('images/doorbgg.webp')";
    };
  } else if (flashlightClicked === true) {
    document.body.style.cursor = "";
    document.getElementById("box1").src = "images/flashlight.png";
    flashlightClicked = false;
  }

  /*https://www.w3schools.com/jsref/event_onmousemove.asp */
}

let questions = [box2, box3, box4, box5];

function unhide() {
  if (flashlightClicked === true) {
    questions[0].classList.remove("hidden");
    questions[1].classList.remove("hidden");
    questions[2].classList.remove("hidden");
    questions[3].classList.remove("hidden");

    questions[0].classList.add("show");
    questions[1].classList.add("show");
    questions[2].classList.add("show");
    questions[3].classList.add("show");

    questions[0].classList.remove("clickable");
    questions[1].classList.remove("clickable");
    questions[2].classList.remove("clickable");
    questions[3].classList.remove("clickable");

    console.log("iterating through questions array");
  }
}
/* optimize later */
let question1Click = false;
let question2Click = false;
let question3Click = false;
let question4Click = false;
function question1() {
  document.getElementById("box2").src = "images/computer.png";
  question1Click = true;
  objectDialogue();
}
function question2() {
  document.getElementById("box3").src = "images/apple.png";
  question2Click = true;
  objectDialogue();
}
function question3() {
  document.getElementById("box4").src = "images/tape.png";
  question3Click = true;
  objectDialogue();
}
function question4() {
  document.getElementById("box5").src = "images/scissors.png";
  question4Click = true;
  objectDialogue();
}
let dialogue = [
  "I need to rescue these poor kitties! I don't want to alert anyone, so I've got to stay hidden and quiet.",
  "I found some clues! Maybe I can use them to figure out what's going on.",
];

let dialogueIndex = 0;

function objectDialogue() {
  if (
    question1Click === true &&
    question2Click === true &&
    question3Click === true &&
    question4Click === true
  ) {
    questions[0].classList.add("hidden");
    questions[1].classList.add("hidden");
    questions[2].classList.add("hidden");
    questions[3].classList.add("hidden");
    document.getElementById("box1").src = "";

    document.getElementById("storyModal").classList.remove("hidden");
    document.getElementById("storyModal").classList.add("show");
    document.getElementById("storyModal").classList.add("clickable");
  }
}
function next1() {
  document.getElementById("storyModal").classList.add("hidden");
  document.getElementById("storyModal").classList.remove("hidden");
  document.getElementById("storyModal").classList.add("show");
  document.getElementById("storyModal").classList.add("clickable");
}

function showPuzzleModal() {
  document.getElementById("myModal").style.display = "flex";
  document.getElementById("dialogue2").classList.remove("show");
  document.getElementById("dialogue2").classList.add("hidden");
}
function modalClose() {
  document.getElementById("myModal").style.display = "none";
  question1Click = false;
  question2Click = false;
  question3Click = false;
  question4Click = false;
}
let answers = [
  document.getElementById("userAnswer1").value.toUpperCase(),
  document.getElementById("userAnswer2").value.toUpperCase(),
  document.getElementById("userAnswer3").value.toUpperCase(),
];

function checkAnswer() {
  let answers = [
    document.getElementById("userAnswer1").value.toUpperCase(),
    document.getElementById("userAnswer2").value.toUpperCase(),
    document.getElementById("userAnswer3").value.toUpperCase(),
  ];

  if (answers[0] === "A" && answers[1] === "S" && answers[2] === "A") {
    document.getElementById("myModal").style.display = "none";
    document.getElementById("dialogue3").classList.remove("hidden");
    document.getElementById("dialogue3").classList.add("show");
  } else {
    document.getElementById("myModal").style.display = "none";
    document.getElementById("dialogue-wrong").classList.remove("hidden");
    document.getElementById("dialogue-wrong").classList.add("show");
  }
}
/*optimize! */

function hint() {
  if (
    document.getElementById("modal-inventory").textContent === "Show Inventory?"
  ) {
    document.getElementById("modal-inventory").textContent = "Hide Inventory?";
    document.getElementById("Letter").classList.remove("hidden");
    document.getElementById("Letter").classList.add("show");
    document.getElementById("computer").classList.remove("hidden");
    document.getElementById("computer").classList.add("show");
    document.getElementById("apple").classList.remove("hidden");
    document.getElementById("apple").classList.add("show");
    document.getElementById("tape").classList.remove("hidden");
    document.getElementById("tape").classList.add("show");
    document.getElementById("scissors").classList.remove("hidden");
    document.getElementById("scissors").classList.add("show");
  } else {
    hideInventory();
  }
}
function hideInventory() {
  if (
    document.getElementById("modal-inventory").textContent === "Hide Inventory?"
  ) {
    document.getElementById("modal-inventory").textContent = "Show Inventory?";
    document.getElementById("Letter").classList.remove("show");
    document.getElementById("Letter").classList.add("hidden");
    document.getElementById("computer").classList.remove("show");
    document.getElementById("computer").classList.add("hidden");
    document.getElementById("apple").classList.remove("show");
    document.getElementById("apple").classList.add("hidden");
    document.getElementById("tape").classList.remove("show");
    document.getElementById("tape").classList.add("hidden");
    document.getElementById("scissors").classList.remove("show");
    document.getElementById("scissors").classList.add("hidden");
  }
}

function restartCrypto() {
  document.getElementById("myModal").style.display = "flex";
  document.getElementById("dialogue-wrong").classList.remove("show");
  document.getElementById("dialogue-wrong").classList.add("hidden");
}

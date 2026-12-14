let introDialogue = [
  "The door is unlocked...it smells like formaldehyde...or something rotting",
  "Let's go inside..."
];
let introIndex = 0;

function nextIntro() {
  document.getElementById("backgroundMusic").play();
  document.getElementById("backgroundMusic").volume = 0.5;
  introIndex = introIndex + 1;
  document.getElementById("click").play();
  if (introIndex < 2) {
    document.getElementById("storyText").textContent =
      introDialogue[introIndex];

    document.getElementById("storyIndicator").textContent =
      introIndex + 1 + " / " + introDialogue.length;
  } else {
    document.getElementById("door").play();
    document.getElementById("storyModal").classList.add("hidden");
    document.getElementById("storyModal").classList.remove("show");

    document.body.style.backgroundImage =
      "linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.75)), url('images/doorbgg.webp')";

    document.getElementById("gloves").classList.remove("hidden");
    document.getElementById("poster").classList.remove("hidden");
   
  }
}
let gloveClicked = false;
let posterClicked = false;

function anatomy() {
  document.getElementById("meow").play();
  document.getElementById("poster").classList.add("hidden");
  document.getElementById("posterModal").classList.remove("hidden");
  document.getElementById("posterModal").classList.add("show");

  posterClicked = true;
}
function glove() {
  document.getElementById("hiss").play();
  document.getElementById("gloves").classList.add("hidden");
  document.getElementById("gloveModal").classList.remove("hidden");
  document.getElementById("gloveModal").classList.add("show");

  gloveClicked = true;
}
function closeGloveModal() {
  document.getElementById("gloveModal").classList.add("hidden");
  document.getElementById("gloveModal").classList.remove("show");

  checkItems();
}

function closePosterModal() {
  document.getElementById("posterModal").classList.add("hidden");
  document.getElementById("posterModal").classList.remove("show");

  checkItems();
}
function checkItems() {
  if (gloveClicked === true && posterClicked === true) {
    document.getElementById("storyText").textContent =
      "What is this place? Let's explore further... I think I see a flashlight on the floor.";
      document.getElementById("click").play();
    document.getElementById("storyIndicator").textContent = "1 / 1";
    document.getElementById("storyContinue").setAttribute("onclick", "nextExplore()");

    document.getElementById("storyModal").classList.remove("hidden");
    document.getElementById("storyModal").classList.add("show");
  }
}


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
        "px, transparent, rgba(0, 0, 0, 0.85)), url('images/questionboard.jpg')";
    };
  } else if (flashlightClicked === true) {
    document.body.style.cursor = "";
    document.getElementById("box1").src = "images/flashlight.png";
    flashlightClicked = false;
  }

  /*https://www.w3schools.com/jsref/event_onmousemove.asp */


}
function nextExplore() {
  document.getElementById("storyModal").classList.add("hidden");
  document.getElementById("storyModal").classList.remove("show");
  document.getElementById("door").play();
  document.body.style.backgroundImage =
    "linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.75)), url('images/questionboard.jpg')";

  document.getElementById("box1").classList.remove("hidden");
  flashlightClicked = true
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

function meow() {
  document.getElementById("meow").play();
}

/* optimize later */
let question1Click = false;
let question2Click = false;
let question3Click = false;
let question4Click = false;
function question1() {
  document.getElementById("computerSound").play();
  document.getElementById("box2").src = "images/computer2.png";
  question1Click = true;
  objectDialogue();
}
function question2() {
  document.getElementById("box3").src = "images/apple2.png";
  question2Click = true;
  objectDialogue();
}
function question3() {
  document.getElementById("tapeSound").play();
  document.getElementById("box4").src = "images/tape2.png";
  question3Click = true;
  objectDialogue();
}
function question4() {
  document.getElementById("scissorSound").play();
  document.getElementById("box5").src = "images/scissors2.png";
  question4Click = true;
  objectDialogue();
}

let dialogueIndex = 0;
let puzzleDialogueShown = false;

function objectDialogue() {
  if (
    question1Click === true &&
    question2Click === true &&
    question3Click === true &&
    question4Click === true &&
    puzzleDialogueShown === false
  ) {
    puzzleDialogueShown = true;

    questions[0].classList.add("hidden");
    questions[1].classList.add("hidden");
    questions[2].classList.add("hidden");
    questions[3].classList.add("hidden");

    document.getElementById("box1").src = "";

    document.getElementById("storyText").textContent =
      "How strange... a puzzle?";

    document.getElementById("storyIndicator").textContent = "1 / 1";

    document.getElementById("storyContinue").setAttribute("onclick", "nextPuzzle()");

    document.getElementById("storyModal").classList.remove("hidden");
    document.getElementById("storyModal").classList.add("show");
  }
}
function nextPuzzle() {
  document.getElementById("door").play();
  document.getElementById("storyModal").classList.add("hidden");
  document.getElementById("storyModal").classList.remove("show");

  document.body.style.backgroundImage =
    "linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.75)), url('images/doorbgg.webp')";

  showPuzzleModal();
}
function showPuzzleModal() {
  document.getElementById("myModal").style.display = "flex";
  document.getElementById("inventory-button").classList.add("show");
  document.getElementById("inventory-button").classList.remove("hidden");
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
    document.getElementById("userAnswer4").value.toUpperCase(),
    document.getElementById("userAnswer5").value.toUpperCase(),
  ];

  if (
    answers[0] === "C" &&
    answers[1] === "A" &&
    answers[2] === "T" &&
    answers[3] === "S" &&
    answers[4] === "A"
  ) {
    document.getElementById("myModal").style.display = "none";
    document.getElementById("dialogue3").classList.remove("hidden");
    document.getElementById("dialogue3").classList.add("show");
    document.getElementById("meow").play();
  } else {
    document.getElementById("myModal").style.display = "none";
    document.getElementById("dialogue-wrong").classList.remove("hidden");
    document.getElementById("dialogue-wrong").classList.add("show");
    document.getElementById("hiss").play();
  }
}
/*optimize! */

function hint() {
  if (
    document.getElementById("inventory-button").textContent === "SHOW INVENTORY"
  ) {
    document.getElementById("inventory-button").textContent = "HIDE INVENTORY";

    document.getElementById("Letter").classList.remove("hidden");
    document.getElementById("computer").classList.remove("hidden");
    document.getElementById("apple").classList.remove("hidden");
    document.getElementById("tape").classList.remove("hidden");
    document.getElementById("scissors").classList.remove("hidden");

  } else {
    hideInventory();
  }
}

function hideInventory() {
  document.getElementById("inventory-button").textContent = "SHOW INVENTORY";

  document.getElementById("Letter").classList.add("hidden");
  document.getElementById("computer").classList.add("hidden");
  document.getElementById("apple").classList.add("hidden");
  document.getElementById("tape").classList.add("hidden");
  document.getElementById("scissors").classList.add("hidden");
}

function restartCrypto() {
  document.getElementById("myModal").style.display = "flex";
  document.getElementById("dialogue-wrong").classList.remove("show");
  document.getElementById("dialogue-wrong").classList.add("hidden");
}

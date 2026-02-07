function changeImg() {
  document.querySelector(".i1").classList.add("hide");
  document.querySelector(".i2").classList.add("show");
  document.querySelector(".btnbox").classList.add("hidden");
  document.querySelector(".btnbox2").classList.add("visible");
}

function changeImg2 () {
  document.querySelector(".i2").classList.add("hide");
  document.querySelector(".i3").classList.add("show");
  document.querySelector(".btnbox2").classList.add("hidden");
  document.querySelector(".btnbox3").classList.add("visible");
}

function changeImg3 () {
  document.querySelector(".i3").classList.add("hide");
  document.querySelector(".i4").classList.add("show");
  document.querySelector(".btnbox3").classList.add("hidden");
  document.querySelector(".btnbox4").classList.add("visible");
}

function changeImg4 () {
  document.querySelector(".i4").classList.add("hide");
  document.querySelector(".i5").classList.add("show");
  document.querySelector(".btnbox4").classList.add("hidden");
  document.querySelector(".btnbox5").classList.add("visible");
}

function changeImg5 () {
  document.querySelector(".i5").classList.add("hide");
  document.querySelector(".i6").classList.add("show");
  document.querySelector(".btnbox5").classList.add("hidden");
  document.querySelector(".btnbox6").classList.add("visible");
}

function changeImg6 () {
  document.querySelector(".i6").classList.add("hide");
  document.querySelector(".i7").classList.add("show");
  document.querySelector(".btnbox6").classList.add("hidden");
  document.querySelector(".btnbox6").classList.remove("visible");
  document.querySelector(".btnbox5").classList.remove("visible");
  document.querySelector(".btnbox4").classList.remove("visible");
  document.querySelector(".btnbox3").classList.remove("visible");
  document.querySelector(".btnbox2").classList.remove("visible");
  document.querySelector(".btnbox").classList.remove("visible");
}

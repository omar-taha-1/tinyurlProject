var ele = document.querySelectorAll(".nav-link");

for (var i = 0; i < ele.length; i++) {
  ele[i].addEventListener("click", function (e) {
    for (var j = 0; j < ele.length; j++) {
      ele[j].classList.remove("active");
    }
    e.target.classList.add("active");
  });
}

var check = document.querySelectorAll("section");

window.addEventListener("scroll", function (e) {
  for (var d = 0; d < check.length; d++) {
    var secTop = check[d].offsetTop - 100;
    var scroll = window.scrollY;
    var secHeight = check[d].offsetHeight;

    if (scroll >= secTop && scroll < secTop + secHeight) {
      for (var j = 0; j < ele.length; j++) {
        ele[j].classList.remove("active");
      }
      ele[d].classList.add("active");
      console.log(secTop);
    }
  }
});

var mode = document.querySelector(".modeButton");
var modeIcon = document.querySelector(".moon");
var modeIcon2 = document.querySelector(".sun");
mode.addEventListener("click", function () {
  document.documentElement.classList.toggle("dark");
  modeIcon.classList.toggle("d-none");
  modeIcon2.classList.toggle("d-none");
});

var discoveringBtn = document.querySelector(".discovering");
discoveringBtn.addEventListener("click", function () {
  document.querySelector("#works").scrollIntoView();
});
var commBtn = document.querySelector(".comm");
commBtn.addEventListener("click", function () {
  document.querySelector("#communications").scrollIntoView();
});

var expBtn = document.querySelector(".expbtn");
expBtn.addEventListener("click", function () {
  document.querySelector("#aboutme").scrollIntoView();
});

var backBtn = document.querySelector(".getback");
backBtn.addEventListener("click", function () {
  document.querySelector("#main").scrollIntoView();
});
window.addEventListener("scroll", function () {
  if (scrollY > 300) {
    document.querySelector(".getback").classList.remove("d-none");
  } else {
    document.querySelector(".getback").classList.add("d-none");
  }
});
///////////////////////////////

var NameInput = document.getElementById("Name");
var mailinput = document.getElementById("email");
var phoneNumberInput = document.getElementById("phoneNumber");
var textareaInput = document.getElementById("details");

function addProduct() {
  let nameMsg = NameInput.nextElementSibling;
  let errorMsg = phoneNumberInput.nextElementSibling;
  let emailMsg = mailinput.nextElementSibling;
  let textareaMsg = textareaInput.nextElementSibling;

  let isValid = true;
  if (NameInput.value.trim() === "") {
    nameMsg.classList.remove("d-none");
    isValid = false;
  } else {
    nameMsg.classList.add("d-none");
  }
  if (
    mailinput.value.trim() === "" ||
    !mailinput.classList.contains("is-valid")
  ) {
    emailMsg.classList.remove("d-none");
    isValid = false;
  } else {
    emailMsg.classList.add("d-none");
  }

  if (
    textareaInput.value.trim() === "" ||
    !textareaInput.classList.contains("is-valid")
  ) {
    textareaMsg.classList.remove("d-none");
    isValid = false;
  } else {
    textareaMsg.classList.add("d-none");
  }

  if (phoneNumberInput.classList.contains("is-valid")) {
    errorMsg.classList.add("d-none");
    clear();
  } else {
    clear();
    errorMsg.classList.remove("d-none");
    emailMsg.classList.remove("d-none");
    nameMsg.classList.remove("d-none");
    textareaMsg.classList.remove("d-none");
  }
}

function clear() {
  NameInput.value = null;
  mailinput.value = null;
  phoneNumberInput.value = null;
  textareaInput.value = null;
  phoneNumberInput.classList.remove("is-valid", "is-invalid");
  mailinput.classList.remove("is-valid", "is-invalid");
  NameInput.classList.remove("is-valid", "is-invalid");
  textareaMsg.classList.remove("is-valid", "is-invalid");
  phoneNumberInput.nextElementSibling.classList.add("d-none");
  mailinput.nextElementSibling.classList.add("d-none");
  NameInput.nextElementSibling.classList.add("d-none");
  textareaInput.nextElementSibling.classList.add("d-none");
}
function validation(element) {
  let Regex = {
    phoneNumber: /^010[0-9]{8}$/,
    email: /^[a-zA-Z0-9._-]{3,20}@[a-zA-Z0-9.-]{3,15}\.com$/,
    textarea: /^\w{300}$/,
  };

  if (Regex[element.id].test(element.value) === true) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
  }
}
var discoveringBtn = document.querySelector(".discovering2");
discoveringBtn.addEventListener("click", function () {
  document.querySelector("#works").scrollIntoView();
});
var commBtn = document.querySelector(".comm2");
commBtn.addEventListener("click", function () {
  document.querySelector("#communications").scrollIntoView();
});
var commBtn = document.querySelector(".comm3");
commBtn.addEventListener("click", function () {
  document.querySelector("#communications").scrollIntoView();
});

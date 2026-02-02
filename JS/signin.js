// !SIGNIN PAGE

// * Select Elements by id
// ! Inputs
var nameInputId = document.querySelector("#nameInputId");
var emailInputId = document.querySelector("#emailInputId");
var passwordInputId = document.querySelector("#passwordInputId");

// ! Buttons
var signInButton = document.querySelector("#signInButton");

// ! HTML Element
var required = document.querySelector("#required");

var userList = JSON.parse(localStorage.getItem("UserList")) || [];

//! Regex
var nameRegex = /^[a-z0-9_-]{3,15}$/;
var emailRegex = /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/;
var passwordRegex =
  /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/;    //!  [gr3at@3wdsG]

// * Functions (❁´◡`❁)

signInButton.addEventListener("click", function () {
  var isValid =
    validate(nameRegex, nameInputId) &&
    validate(emailRegex, emailInputId) &&
    validate(passwordRegex, passwordInputId);

  if (isValid && !isExist()) {
    var newUser = {
      name: nameInputId.value.trim(),
      email: emailInputId.value.trim(),
      password: passwordInputId.value.trim(),
    };
    userList.push(newUser);
    localStorage.setItem("UserList", JSON.stringify(userList));
    required.innerHTML = `<p class="text-success text-center" id="success">Success</p>`;
    clearInputs();
  } else if (!isValid) {
    required.innerHTML = `<p class="text-danger text-center" id="already">All inputs are required or invalid</p>`;
  }
});

//! validate
function validate(regex, input) {
  return regex.test(input.value.trim());
}

//! Check if user already exists
function isExist() {
  for (var i = 0; i < userList.length; i++) {
    if (
      userList[i].name.toLowerCase() ==
        nameInputId.value.trim().toLowerCase() ||
      userList[i].email.toLowerCase() == emailInputId.value.trim().toLowerCase()
    ) {
      required.innerHTML = `<p class="text-danger text-center" id="already">Email or Username already exists</p>`;
      return true;
    }
  }
  return false;
}

//! Clear inputs after success
function clearInputs() {
  nameInputId.value = "";
  emailInputId.value = "";
  passwordInputId.value = "";
}

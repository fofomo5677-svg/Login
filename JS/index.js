var emailInputId = document.querySelector("#emailInputId");
var buttonLogin = document.querySelector("#buttonLogin");
var passwordInputId = document.querySelector("#passwordInputId");
var incorrect = document.getElementById("incorrect");
// * function
var userList = JSON.parse(localStorage.getItem("UserList")) || [];

buttonLogin.addEventListener("click", function () {
  var found = false;

  for (var i = 0; i < userList.length; i++) {
    if (
      userList[i].email.toLowerCase() ===
        emailInputId.value.trim().toLowerCase() &&
      userList[i].password.toLowerCase() ===
        passwordInputId.value.trim().toLowerCase()
    ) {
      localStorage.setItem("username", userList[i].name);
      buttonLogin.setAttribute("href", "mainPage.html");
      found = true;
      break;
    }
  }
  if (!found) {
    incorrect.classList.replace("d-none", "d-block");
  }
});

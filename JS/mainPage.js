var usernameInfo = localStorage.getItem("username");
var usernameSpan = document.getElementById("usernameSpan");
function displayUsername() {
  usernameSpan.innerHTML = usernameInfo;
}

// ! logout btn

var logout = document.getElementById("logout");
logout.addEventListener(function () {
  localStorage.removeItem("username");
});

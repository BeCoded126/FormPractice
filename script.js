let username = document.getElementById("username");
let email = document.getElementById("email");
let submit = document.getElementById("submit");
let pad = document.getElementById("pad").innerHTML;

submit.addEventListener("click", function (event) {
  event.preventDefault();
  let username = document.getElementById("username").value;
  let email = document.getElementById("email").value;
  alert(`Your username is: ${username} \n Your email is: ${email}`);
  console.log("hiii:", email);
});

let output = "";
for (let i = 1; i <= 20; i++) {
  output += "x".repeat(i).padStart(20, " ");
  console.log(pad);
}

document.getElementById("pad").value = output;

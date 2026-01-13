// function validateInput(input) {
//     const regex = /^[a-zA-Z0-9.,!? ]+$/; // Allow only letters, numbers, and punctuation
//     return regex.test(input);
// }
// function addComment() {
//     const comment = document.getElementById("comment").value;
//     if (!validateInput(comment)) {
//         alert("Invalid input detected!");
//         return;
//     }
//     document.getElementById("divComments").innerHTML += "<p>" + comment + "</p>";
// }

function addComment() {
  const comment = document.getElementById("comment").value;

  const p = document.createElement("p");
  p.textContent = comment; // 🔐 seguro

  document.getElementById("divComments").appendChild(p);
}

function result() {
  var name = document.getElementById("cn").value.trim();
  var age = document.getElementById("av").value.trim();
  var gender = document.querySelector("input[name='haz']:checked")?.value || "";
  var course = document.querySelector("select").value;
  var email = document.querySelector("input[type='email']").value.trim();

  if (!name || !age || !gender || !course || !email) {
    alert("Please fill all fields before saving!");
    return;
  }

  alert("Student data is saved successfully");

  var row = document.createElement("tr");

  row.innerHTML = `
        <td>${name}</td>
        <td>${age}</td>
        <td>${course}</td>
        <td>${gender}</td>
        <td>${email}</td>
        <td><button onclick="this.parentElement.parentElement.remove()">Delete</button></td>
    `;

  document.querySelector(".BOX2 table").appendChild(row);

  document.getElementById("studentForm").reset();
}
var view = document.querySelector(".vi");
var data = document.querySelector(".BOX2");
var sub = document.querySelector(".BOX1");
var back = document.querySelector(".back");

view.addEventListener("click", function () {
  data.style.display = "block";
  sub.style.display = "none";
});

back.addEventListener("click", function () {
  data.style.display = "none";
  sub.style.display = "block";
});

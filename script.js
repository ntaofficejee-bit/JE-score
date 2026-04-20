function login() {
  let u = document.getElementById("u").value;
  let p = document.getElementById("p").value;

  if (u === "260311" && p === "1906") {
    localStorage.setItem("auth", "yes");
    window.location.href = "result.html";
  } else {
    alert("Invalid credentials");
  }
}
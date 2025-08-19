function button()
{
     let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
    if (email == "" || password == "") {
    alert("Invalid: Email or Password cannot be empty ❌");
  } else {
    window.location.href = "home.html";  
  }
}
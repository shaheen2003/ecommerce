document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("type");
 

  form.addEventListener("submit", function (event) {
   
  
    event.preventDefault(); // Prevent default submit behavior

    var name = document.getElementById("name").value.trim();
    var mail = document.getElementById("mail").value.trim();
    var address = document.getElementById("address").value.trim();

    

    console.log("Name: " + name);
    console.log("Email: " + mail);
    console.log("Address: " + address);


     alert("Form submitted!");

     
  });
});




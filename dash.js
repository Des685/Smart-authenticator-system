// // Get the button element from the HTML using its ID
// const menuBtn = document.getElementById("menu-btn");

// // Get the sidebar element from the HTML using its ID
// const sidebar = document.getElementById("sidebar");

// // Add a click event to the button
// // This means: "run this function whenever the button is clicked"
// menuBtn.onclick = function(){

//   //move the sidebar when clicked
//   sidebar.classList.toggle("open");
//   menuBtn.classList.toggle("shifted"); // add this line

//   // Check if the sidebar is currently visible
//   // (visible = left is 0px, meaning it's on screen)
//   if(sidebar.style.left === "0px"){

//     // If it IS visible → move it off-screen to the left (hide it)
//     sidebar.style.left = "-250px";

//   } else {

//     // If it is NOT visible → bring it into view (show it)
//     sidebar.style.left = "0px";

//   }
// }
//Get the form
const signUpForm= document.getElementById('sign-up-form');

//Listen for submit
signUpForm.addEventListener("submit", function(e) {
    e.preventDefault();    //prevent page refresh

    //get form values
     const username= document.getElementById('username').value;
     const email= document.getElementById('email').value;
     const password= document.getElementById('password').value;
     const ConfirmPassword= document.getElementById('confirm-password').value;

     //check if passwords match
     if(ConfirmPassword!==password){
        alert('Passowrds do not match!')
        return;
     }

     //Create user object
     const user={
        username: username,
        email: email,
        password: password,
     }

     //save to localstorage
     localStorage.setItem("user", JSON.stringify(user));
     alert('Sign up succesful');

     //redirect to login page
     window.location.href = 'Login.html';
});
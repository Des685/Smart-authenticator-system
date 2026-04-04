// get the form
const loginForm = document.getElementById('loginForm');

// listen for submit
loginForm.addEventListener('submit', function(e) {
    e.preventDefault(); // prevent page refresh

    // get input values
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    // get stored user
    const storedUser = JSON.parse(localStorage.getItem('user'));

    // check if user exists
    if (!storedUser) {
        alert('No user found, please sign up');
        return;
    }

    //VALIDATION
    if (email === storedUser.email && password === storedUser.password) {
        alert('Login successful');

        window.location.href = "dash.html";
    } else {
        alert('Invalid email or password');
    }
});
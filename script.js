document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if (user && pass) {
        alert(`Attempting login for: ${user}`);
        // Add your authentication logic here
    } else {
        alert("Please fill in all fields.");
    }
});
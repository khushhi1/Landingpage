document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const showSignup = document.getElementById('show-signup');
    const showLogin = document.getElementById('show-login');

    // Load any existing users from local storage or create an empty array
    let users = JSON.parse(localStorage.getItem('users')) || [];

    // Event listener for signup form submission
    signupForm.addEventListener('submit', (event) => {
        event.preventDefault(); 
        const signupEmail = document.getElementById('signup-email').value.trim();
        const signupPassword = document.getElementById('signup-password').value.trim();

        // Check if the user already exists
        const userExists = users.some(user => user.email === signupEmail);
        
        if (userExists) {
            alert('This email is already registered. Please log in.');
        } else {
            // Save the new user to the array
            users.push({ email: signupEmail, password: signupPassword });
            // Save the updated array to local storage
            localStorage.setItem('users', JSON.stringify(users));
            alert('Sign up successful! You can now log in.');
            // Switch back to the login form
            signupForm.classList.add('hidden');
            loginForm.classList.remove('hidden');
        }
    });

    // Event listener for login form submission
    loginForm.addEventListener('submit', (event) => {
        event.preventDefault(); 
        const loginEmail = document.getElementById('login-email').value.trim();
        const loginPassword = document.getElementById('login-password').value.trim();

        // Check if the entered credentials match any user in our array
        const foundUser = users.find(user => user.email === loginEmail && user.password === loginPassword);

        if (foundUser) {
            // Success: User found. Redirect to the main page.
            window.location.href = 'index.html'; 
        } else {
            // Failure: User not found.
            alert('User not found. Please sign up first.');
            loginForm.classList.add('hidden');
            signupForm.classList.remove('hidden');
        }
    });

    // ... (Your existing code for switching between forms)
    showSignup.addEventListener('click', (event) => {
        event.preventDefault(); 
        loginForm.classList.add('hidden');
        signupForm.classList.remove('hidden');
    });

    showLogin.addEventListener('click', (event) => {
        event.preventDefault(); 
        signupForm.classList.add('hidden');
        loginForm.classList.remove('hidden');
    });
});
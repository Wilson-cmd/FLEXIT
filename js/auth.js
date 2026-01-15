// This file handles fake authentication logic using localStorage.

// Function to simulate user login.
function loginUser(username, password) {
    // Retrieve existing users from localStorage or initialize an empty array.
    const users = JSON.parse(localStorage.getItem('flexitUsers')) || [];
    // Find a user that matches both username and password.
    const user = users.find(u => u.username === username && u.password === password);

    // If a matching user is found.
    if (user) {
        // Store the logged-in user's username in localStorage.
        localStorage.setItem('currentUser', username);
        // Alert the user of successful login.
        alert('Login successful!');
        // Redirect to the profile selection page.
        window.location.href = 'profile.html';
    } else {
        // Alert the user if login fails.
        alert('Invalid username or password.');
    }
}

// Function to simulate user signup.
function signupUser(username, password) {
    // Retrieve existing users from localStorage or initialize an empty array.
    const users = JSON.parse(localStorage.getItem('flexitUsers')) || [];

    // Check if a user with the given username already exists.
    if (users.some(u => u.username === username)) {
        // Alert the user if the username is already taken.
        alert('Username already exists. Please choose a different one.');
        // Exit the function.
        return;
    }

    // Add the new user to the users array.
    users.push({ username, password });
    // Save the updated users array back to localStorage.
    localStorage.setItem('flexitUsers', JSON.stringify(users));
    // Store the newly signed-up user as the current user.
    localStorage.setItem('currentUser', username);
    // Alert the user of successful signup.
    alert('Signup successful! You are now logged in.');
    // Redirect to the profile selection page.
    window.location.href = 'profile.html';
}

// Function to log out the current user.
function logoutUser() {
    // Remove the current user from localStorage.
    localStorage.removeItem('currentUser');
    // Remove the current profile ID from localStorage.
    localStorage.removeItem('currentProfileId');
    // Alert the user that they have been logged out.
    alert('You have been logged out.');
    // Redirect to the login page.
    window.location.href = 'login.html';
}

// Function to check if a user is currently authenticated.
function isAuthenticated() {
    // Return true if 'currentUser' exists in localStorage, false otherwise.
    return localStorage.getItem('currentUser') !== null;
}

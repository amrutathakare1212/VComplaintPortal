// Simple authentication system using localStorage

// Mock user database (in real app, this would be server-side)
const users = JSON.parse(localStorage.getItem('villageUsers')) || [
  { id: 'user001', username: 'citizen', password: 'password', email: 'citizen@village.com', phone: '9876543210' }
];

// Current logged-in user
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Save users to localStorage
function saveUsers() {
  localStorage.setItem('villageUsers', JSON.stringify(users));
}

// Save current user session
function saveCurrentUser() {
  if (currentUser) {
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
  } else {
    localStorage.removeItem('currentUser');
  }
}

// Register new user
function registerUser(username, email, phone, password, confirmPassword) {
  if (password !== confirmPassword) {
    return { success: false, message: 'Passwords do not match.' };
  }

  if (users.find(u => u.username === username)) {
    return { success: false, message: 'Username already exists.' };
  }

  const newUser = {
    id: 'user' + Date.now(),
    username: username,
    email: email,
    phone: phone,
    password: password
  };

  users.push(newUser);
  saveUsers();

  return { success: true, message: 'Account created successfully. You can now login.', user: newUser };
}

// Login user
function loginUser(username, password) {
  const user = users.find(u => u.username === username && u.password === password);

  if (!user) {
    return { success: false, message: 'Invalid username or password.' };
  }

  currentUser = { id: user.id, username: user.username, email: user.email, phone: user.phone };
  saveCurrentUser();

  return { success: true, message: 'Login successful!', user: currentUser };
}

// Logout user
function logoutUser() {
  currentUser = null;
  saveCurrentUser();
}

// Get current logged-in user
function getCurrentUser() {
  return currentUser;
}

// Check if user is logged in
function isUserLoggedIn() {
  return currentUser !== null;
}

// Redirect to login if not authenticated
function requireLogin() {
  if (!isUserLoggedIn()) {
    window.location.href = 'login.html';
  }
}

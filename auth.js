// Show Signup
function showSignup() {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("signupBox").classList.remove("hidden");
  }
  
  // Show Login
  function showLogin() {
    document.getElementById("signupBox").classList.add("hidden");
    document.getElementById("loginBox").classList.remove("hidden");
  }
  
  // SIGNUP
  function signup() {
    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;
  
    let users = JSON.parse(localStorage.getItem("users")) || [];
  
    const exists = users.find(u => u.email === email);
  
    if (exists) {
      alert("User already exists!");
      return;
    }
  
    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));
  
    alert("Signup successful! Please login");
    showLogin();
  }
  
  // LOGIN
  function login() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
  
    let users = JSON.parse(localStorage.getItem("users")) || [];
  
    const user = users.find(u => u.email === email && u.password === password);
  
    if (!user) {
      alert("Invalid credentials!");
      return;
    }
  
    // Save session
    localStorage.setItem("loggedInUser", JSON.stringify(user));
  
    alert("Login successful!");
  
    // Redirect to main page
    window.location.href = "index.html";
  }
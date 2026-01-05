function handleRegister(e) {
  e.preventDefault();

  let fname = firstName.value.trim();
  let lname = lastName.value.trim();
  let email = regEmail.value.trim();
  let pass = regPass.value;
  let cpass = regConfirm.value;
  let dobVal = dob.value;

  if (!fname || !lname || !email || !pass || !cpass || !dobVal) {
    alert("Please fill all required fields");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    alert("Enter valid email address");
    return;
  }

  if (pass.length < 7) {
    alert("Password must be at least 7 characters");
    return;
  }

  if (!/[A-Z]/.test(pass) || !/[a-z]/.test(pass) || !/[0-9]/.test(pass) || !/[^a-zA-Z0-9]/.test(pass)) {
    alert("Password must include upper, lower, number & special char");
    return;
  }

  if (pass !== cpass) {
    alert("Passwords do not match");
    return;
  }

  let year = Number(dobVal.slice(0, 4));
  if (2026 - year < 14) {
    alert("You must be 14+ years old");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.find(u => u.email === email)) {
    alert("Account already exists");
    return;
  }

  users.push({
    id: Date.now(),
    fname,
    lname,
    email,
    password: encrypt(pass),
    dob: dobVal
  });

  localStorage.setItem("users", JSON.stringify(users));
  alert("Account created successfully");
  location.href = "login.html";
}

function handleLogin(e) {
  e.preventDefault(); 

  let email = loginEmail.value.trim();
  let pass = encrypt(loginPass.value);

  let users = JSON.parse(localStorage.getItem("users")) || [];
  let user = users.find(u => u.email === email && u.password === pass);

  if (!user) {
    alert("Incorrect login details");
    return;
  }

  localStorage.setItem("auth", "true");
  localStorage.setItem("uid", user.id);
  location.href = "dashboard.html";
}

function encrypt(p) {
  let result = "";
  for (let i = 0; i < p.length; i++) {
    result += p.charCodeAt(i);
  }
  return result;
}

function showHide(id, icon) {
  let input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
  icon.textContent = input.type === "password" ? "👁" : "🙈";
}

if (location.pathname.includes("dashboard")) {
  if (!localStorage.getItem("auth")) {
    location.href = "login.html";
  }
  let users = JSON.parse(localStorage.getItem("users"));
  let user = users.find(u => u.id == localStorage.getItem("uid"));
  greetUser.innerText = `Hello ${user.fname}`;
}

function logoutUser() {
  localStorage.clear();
  location.href = "login.html";
}

function validate(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const pass = document.getElementById("password").value;
    const age = document.getElementById("age").value;
    const msgBox = document.getElementById("message");

    
  let message = '';
  if (email === '') 
  {
    message = 'Please enter an email or you cant login';
    msgBox.style.color = 'red';
  }
  else if (pass === '') 
  {
    message = 'Please enter a password or you cant login.';
    msgBox.style.color = 'red';
  }
  else if (age === '') 
  {
    message = 'Please enter your age or you cant login.';
    msgBox.style.color = 'red';
  } 
  else
  {
    message = 'You have successfully logged in!';
    msgBox.style.color = 'green';
}
  msgBox.innerHTML = message;
}
// Run validate when Login is clicked
document.getElementById("loginForm").onsubmit = validate;

// Real-time validation (like the screenshots)
document.getElementById("email").oninput = () => validate({ preventDefault: () => {} });
document.getElementById("password").oninput = () => validate({ preventDefault: () => {} });
document.getElementById("age").oninput = () => validate({ preventDefault: () => {} });

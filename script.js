const unameInput = document.getElementById('uname');
const passwordInput = document.getElementById('password');
const rememberCheckbox = document.getElementById('remember-checkbox');
const loginBtn = document.getElementById('login-btn');

document.addEventListener('DOMContentLoaded', () => {
    const savedUsername = localStorage.getItem('username');
    if (savedUsername) {
        unameInput.value = savedUsername; 
        rememberCheckbox.checked = true; 
    }
});

loginBtn.addEventListener('click', () => {
    const username = unameInput.value;
    const password = passwordInput.value;
    const rememberMe = rememberCheckbox.checked;

    if (rememberMe) {
        localStorage.setItem('username', username);
    } else {
        localStorage.removeItem('username');
    }

    console.log("Logging in with:", username, password);

});

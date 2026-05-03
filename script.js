const loginModal = document.getElementById('login-modal');
const signupModal = document.getElementById('signup-modal');
const successModal = document.getElementById('success-modal');

const loginBtn = document.getElementById('login-trigger');
const signupBtn = document.getElementById('signup-trigger');
const loginSubmit = document.getElementById('login-submit');
const finishSignupBtn = document.getElementById('finish-signup');
const goToLoginBtn = document.getElementById('go-to-login');

const closeLogin = document.getElementById('close-login');
const closeSignup = document.getElementById('close-signup');

// Modal Toggling Logic[cite: 1]
loginBtn.onclick = () => loginModal.style.display = 'flex';
signupBtn.onclick = () => signupModal.style.display = 'flex';

finishSignupBtn.onclick = function() {
    signupModal.style.display = 'none';
    successModal.style.display = 'flex';
}

goToLoginBtn.onclick = function() {
    successModal.style.display = 'none';
    loginModal.style.display = 'flex';
}

// Redirect to Personal Info page[cite: 1]
loginSubmit.onclick = function() {
    window.location.href = "personalinfo.html";
}

// --- ADDED CONNECTION FOR PAGE 2 ---
// Targets the "Proceed to Tourism Questions" button
const proceedBtn = document.querySelector('.btn-submit-main');

if (proceedBtn) {
    proceedBtn.onclick = function() {
        window.location.href = "tourismsurvey.html";
    };
}
// -----------------------------------

closeLogin.onclick = () => loginModal.style.display = 'none';
closeSignup.onclick = () => signupModal.style.display = 'none';

window.onclick = function(event) {
    if (event.target == loginModal) loginModal.style.display = 'none';
    if (event.target == signupModal) signupModal.style.display = 'none';
    if (event.target == successModal) successModal.style.display = 'none';
}
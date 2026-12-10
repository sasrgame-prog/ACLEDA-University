import { supabase } from './utils/supabaseClient.js';

// Get Register Form
const signupForm = document.getElementById('signupForm');
const signupMessage = document.getElementById('signupMessage');

// Register Account
if (signupForm) {
    signupForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        // Get Input Values
        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        // Check Password
        if (password.length < 6) {
            signupMessage.textContent =
                'Password must be at least 6 characters.';
            signupMessage.style.color = 'red';
            return;
        }

        // Check Confirm Password
        if (password !== confirmPassword) {
            signupMessage.textContent =
                'Passwords do not match!';
            signupMessage.style.color = 'red';
            return;
        }

        signupMessage.textContent = 'Creating account...';
        signupMessage.style.color = 'blue';

        try {
            // Create Account in Supabase
            const { data, error } = await supabase.auth.signUp({
                email: email,
                password: password,
                options: {
                    data: {
                        full_name: fullName
                    }
                }
            });

            if (error) {
                throw error;
            }

            signupMessage.textContent =
                'Account created! Please check your email.';
            signupMessage.style.color = 'green';

            signupForm.reset();

            console.log('Registration result:', data);

        } catch (error) {
            signupMessage.textContent = error.message;
            signupMessage.style.color = 'red';

            console.error('Register Error:', error);
        }
    });
}


// ===============================
// LOGIN SYSTEM
// ===============================
const loginForm = document.getElementById('loginForm');
const loginMessage = document.getElementById('loginMessage');

if (loginForm) {
    loginForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;

        loginMessage.textContent = 'Logging in...';
        loginMessage.style.color = 'blue';

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email: email,
                password: password
            });

            if (error) {
                throw error;
            }

            loginMessage.textContent = 'Login successful!';
            loginMessage.style.color = 'green';

            console.log('Login result:', data);

            window.location.href = 'index.html';

        } catch (error) {
            loginMessage.textContent = error.message;
            loginMessage.style.color = 'red';

            console.error('Login Error:', error);
        }
    });
}



// ===============================
// FORGOT PASSWORD
// ===============================

const forgotPasswordLink = document.getElementById('forgotPasswordLink');

if (forgotPasswordLink) {
    forgotPasswordLink.addEventListener('click', async (event) => {
        event.preventDefault();

        const email = document.getElementById('loginEmail').value.trim();

        if (!email) {
            alert('Please enter your email address first.');
            return;
        }

        try {
            const { error } = await supabase.auth.resetPasswordForEmail(
                email,
                {
                    redirectTo: 'http://localhost:5173/reset-password.html'
                }
            );

            if (error) {
                throw error;
            }

            alert('Password reset email sent! Please check your inbox.');

        } catch (error) {
            alert(error.message);
            console.error('Password Reset Error:', error);
        }
    });
}


// ===============================
// RESET PASSWORD
// ===============================

const resetPasswordForm = document.getElementById('resetPasswordForm');

if (resetPasswordForm) {
    resetPasswordForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const newPassword = document.getElementById('newPassword').value;
        const confirmNewPassword = document.getElementById('confirmNewPassword').value;
        const resetMessage = document.getElementById('resetMessage');

        if (newPassword.length < 6) {
            resetMessage.textContent = 'Password must be at least 6 characters.';
            resetMessage.style.color = 'red';
            return;
        }

        if (newPassword !== confirmNewPassword) {
            resetMessage.textContent = 'Passwords do not match!';
            resetMessage.style.color = 'red';
            return;
        }

        try {
            resetMessage.textContent = 'Updating password...';

            const { error } = await supabase.auth.updateUser({
                password: newPassword
            });

            if (error) throw error;

            resetMessage.textContent = 'Password updated successfully!';
            resetMessage.style.color = 'green';

            resetPasswordForm.reset();

            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);

        } catch (error) {
            resetMessage.textContent = error.message;
            resetMessage.style.color = 'red';
        }
    });
}

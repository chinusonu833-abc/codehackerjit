/**
 * E-Waste Management System - Static Pages JS Helpers
 * Handles form validation, local simulated state databases, and interactive clicks.
 */

// Global state stored in localStorage for simulation of the static pages
const getSimulatedUsers = () => {
    let users = localStorage.getItem('static_users');
    if (!users) {
        users = JSON.stringify([
            { id: 'user-1', name: 'John Doe', email: 'user@ewaste.org', phone: '+91 98450 12345', address: '123 Green Earth Road, Bengaluru, KA', role: 'user', points: 250 },
            { id: 'admin-1', name: 'Eco Admin', email: 'admin@ewaste.org', phone: '+91 80 2345 6789', address: 'Eco Center HQ, Bengaluru, KA', role: 'admin', points: 0 }
        ]);
        localStorage.setItem('static_users', users);
    }
    return JSON.parse(users);
};

const getSimulatedSubmissions = () => {
    let subs = localStorage.getItem('static_subs');
    if (!subs) {
        subs = JSON.stringify([
            { id: 'sub-1', userName: 'John Doe', email: 'user@ewaste.org', deviceType: 'Laptop', brand: 'Apple', model: 'MacBook Pro 15"', condition: 'damaged', weight: 2.15, status: 'approved', points: 150, date: '2026-05-18' },
            { id: 'sub-2', userName: 'John Doe', email: 'user@ewaste.org', deviceType: 'Smartphone', brand: 'Samsung', model: 'Galaxy S21', condition: 'not_working', weight: 0.18, status: 'approved', points: 80, date: '2026-05-19' },
            { id: 'sub-3', userName: 'John Doe', email: 'user@ewaste.org', deviceType: 'CRT Monitor', brand: 'Sony', model: 'Trinitron 17"', condition: 'not_working', weight: 15.2, status: 'pending', points: 0, date: '2026-05-20' },
            { id: 'sub-4', userName: 'Alice Smith', email: 'alice@eco.net', deviceType: 'Tablet', brand: 'Apple', model: 'iPad Air', condition: 'working', weight: 0.45, status: 'pending', points: 0, date: '2026-05-20' }
        ]);
        localStorage.setItem('static_subs', subs);
    }
    return JSON.parse(subs);
};

const getSimulatedPickups = () => {
    let picks = localStorage.getItem('static_pickups');
    if (!picks) {
        picks = JSON.stringify([
            { id: 'pick-1', userEmail: 'user@ewaste.org', fullName: 'John Doe', address: '123 Green Earth Road, Indiranagar', city: 'Bengaluru', state: 'Karnataka', pin: '560038', date: '2026-05-22', slot: '09:00 AM - 12:00 PM', notes: 'Call upon arrival.', status: 'pending' },
            { id: 'pick-2', userEmail: 'user@ewaste.org', fullName: 'John Doe', address: '123 Green Earth Road, Indiranagar', city: 'Bengaluru', state: 'Karnataka', pin: '560038', date: '2026-05-15', slot: '01:00 PM - 04:00 PM', notes: 'Front porch drop.', status: 'completed' }
        ]);
        localStorage.setItem('static_pickups', picks);
    }
    return JSON.parse(picks);
};

// JS Validations and Submission handling
document.addEventListener('DOMContentLoaded', () => {

    /* --- REGISTRATION PAGE --- */
    const registerForm = document.getElementById('static-register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const fullName = document.getElementById('reg-name').value.trim();
            const email = document.getElementById('reg-email').value.trim();
            const phone = document.getElementById('reg-phone').value.trim();
            const address = document.getElementById('reg-address').value.trim();
            const password = document.getElementById('reg-password').value;
            const confirmPass = document.getElementById('reg-confirm').value;
            const feedback = document.getElementById('reg-feedback');

            feedback.className = 'alert d-none'; // reset

            // Validation checks
            if (fullName.length < 3) {
                showFeedback(feedback, 'Full name should be at least 3 characters.', 'danger');
                return;
            }
            if (!email.includes('@')) {
                showFeedback(feedback, 'Please input a functional email address.', 'danger');
                return;
            }
            if (phone.replace(/[^0-9]/g, '').length < 8) {
                showFeedback(feedback, 'Please specify a proper phone coordinate count.', 'danger');
                return;
            }
            if (password.length < 4) {
                showFeedback(feedback, 'Choose password with at least 4 chars length.', 'danger');
                return;
            }
            if (password !== confirmPass) {
                showFeedback(feedback, 'Password fields mismatch. Please verify.', 'danger');
                return;
            }

            // Save user representation
            const users = getSimulatedUsers();
            if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
                showFeedback(feedback, 'Email address is already linked with an account.', 'danger');
                return;
            }

            const newUser = {
                id: `user-${Date.now()}`,
                name: fullName,
                email: email,
                phone: phone,
                address: address,
                role: 'user',
                points: 0
            };
            
            users.push(newUser);
            localStorage.setItem('static_users', JSON.stringify(users));
            localStorage.setItem('static_logged_user', JSON.stringify(newUser));

            showFeedback(feedback, 'Success! Account created successfully. Launching your Dashboard...', 'success');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        });
    }

    /* --- LOGIN PAGE --- */
    const loginForm = document.getElementById('static-login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value.trim().toLowerCase();
            const pass = document.getElementById('login-password').value;
            const feedback = document.getElementById('login-feedback');

            feedback.className = 'alert d-none';

            const users = getSimulatedUsers();
            const match = users.find(u => u.email.toLowerCase() === email);

            if (!match) {
                showFeedback(feedback, 'User account corresponding to email does not exist.', 'danger');
                return;
            }

            // For mock demo simplicity, match "admin123" for admin, and "user123" or any length >= 4 for others
            if (email === 'admin@ewaste.org' && pass !== 'admin123') {
                showFeedback(feedback, 'Incorrect password matching admin profile.', 'danger');
                return;
            }

            localStorage.setItem('static_logged_user', JSON.stringify(match));
            showFeedback(feedback, 'Logged in securely. Redirecting to panel...', 'success');

            setTimeout(() => {
                if (match.role === 'admin') {
                    window.location.href = 'admin.html';
                } else {
                    window.location.href = 'dashboard.html';
                }
            }, 1000);
        });
    }

    /* --- SUBMISSION FORM --- */
    const submitForm = document.getElementById('static-submit-form');
    if (submitForm) {
        submitForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const deviceType = document.getElementById('sub-type').value;
            const brand = document.getElementById('sub-brand').value.trim();
            const model = document.getElementById('sub-model').value.trim();
            const condition = document.getElementById('sub-condition').value;
            const weight = parseFloat(document.getElementById('sub-weight').value);
            const desc = document.getElementById('sub-desc').value.trim();
            const feedback = document.getElementById('submit-feedback');

            if (!brand || !model || isNaN(weight) || weight <= 0) {
                showFeedback(feedback, 'All primary specs are required to calculate recycling.', 'danger');
                return;
            }

            // Prepend new submission
            const subs = getSimulatedSubmissions();
            const logged = JSON.parse(localStorage.getItem('static_logged_user') || '{"name":"John Doe", "email":"user@ewaste.org"}');

            const newSub = {
                id: `sub-${Date.now()}`,
                userName: logged.name,
                email: logged.email,
                deviceType: deviceType,
                brand: brand,
                model: model,
                condition: condition,
                weight: weight,
                status: 'pending',
                points: 0,
                date: new Date().toISOString().split('T')[0]
            };

            subs.unshift(newSub);
            localStorage.setItem('static_subs', JSON.stringify(subs));

            showFeedback(feedback, 'E-waste item specifications logged successfully! Opening Dashboard views...', 'success');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        });
    }

    /* --- PICKUP REQUEST FORM --- */
    const pickupForm = document.getElementById('static-pickup-form');
    if (pickupForm) {
        pickupForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const fullName = document.getElementById('pick-name').value.trim();
            const address = document.getElementById('pick-address').value.trim();
            const city = document.getElementById('pick-city').value.trim();
            const state = document.getElementById('pick-state').value.trim();
            const pin = document.getElementById('pick-pin').value.trim();
            const date = document.getElementById('pick-date').value;
            const slot = document.getElementById('pick-slot').value;
            const notes = document.getElementById('pick-notes').value.trim();
            const feedback = document.getElementById('pickup-feedback');

            if (!fullName || !address || !city || !state || !pin || !date) {
                showFeedback(feedback, 'Please verify that route details are completely specified.', 'danger');
                return;
            }

            const picks = getSimulatedPickups();
            const logged = JSON.parse(localStorage.getItem('static_logged_user') || '{"email":"user@ewaste.org"}');

            const newPick = {
                id: `pick-${Date.now()}`,
                userEmail: logged.email,
                fullName: fullName,
                address: address,
                city: city,
                state: state,
                pin: pin,
                date: date,
                slot: slot,
                notes: notes,
                status: 'pending'
            };

            picks.unshift(newPick);
            localStorage.setItem('static_pickups', JSON.stringify(picks));

            showFeedback(feedback, 'Hassle-free Logistics scheduled successfully! Fetching Dashboard...', 'success');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        });
    }

    /* --- CONTACT FORM --- */
    const contactForm = document.getElementById('static-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const feedback = document.getElementById('contact-feedback');
            showFeedback(feedback, 'Thank you! Your feedback message has been sent to support queues.', 'success');
            contactForm.reset();
        });
    }
});

// Helper feedback alert toggler
function showFeedback(element, text, type) {
    if (!element) return;
    element.textContent = text;
    element.className = `alert alert-${type} mt-3 d-block`;
}

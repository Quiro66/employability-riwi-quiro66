const API_URL = 'http://localhost:3003';
let token = localStorage.getItem('token');
let userEmail = localStorage.getItem('userEmail');

// Init
if (token) {
    showVacancies();
}

async function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const messageEl = document.getElementById('login-message');

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-API-KEY': 'api-key'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (data.success) {
            token = data.data.token;
            userEmail = email;
            localStorage.setItem('token', token);
            localStorage.setItem('userEmail', userEmail);
            showVacancies();
            messageEl.textContent = '';
        } else {
            messageEl.textContent = 'Login failed: ' + (data.message || 'Unknown error');
            messageEl.style.color = 'red';
        }
    } catch (error) {
        console.error('Login error:', error);
        messageEl.textContent = 'Login error: ' + error.message;
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    token = null;
    userEmail = null;
    document.getElementById('login-section').classList.remove('hidden');
    document.getElementById('vacancies-section').classList.add('hidden');
}

function showVacancies() {
    document.getElementById('login-section').classList.add('hidden');
    document.getElementById('vacancies-section').classList.remove('hidden');
    document.getElementById('user-email').textContent = userEmail;
    loadVacancies();
}

async function loadVacancies() {
    const listEl = document.getElementById('vacancies-list');
    listEl.innerHTML = 'Loading...';

    try {
        const response = await fetch(`${API_URL}/vacancies`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'X-API-KEY': 'api-key'
            }
        });

        const data = await response.json();

        if (data.success) {
            const vacancies = data.data;
            listEl.innerHTML = '';

            if (vacancies.length === 0) {
                listEl.innerHTML = '<p>No active vacancies found.</p>';
                return;
            }

            vacancies.forEach(v => {
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `
                    <h3>${v.title}</h3>
                    <p><strong>Company:</strong> ${v.company}</p>
                    <p><strong>Location:</strong> ${v.location} (${v.modality})</p>
                    <p><strong>Salary:</strong> $${v.salary}</p>
                    <p><strong>Slots:</strong> ${v.maxSlots}</p>
                    <p>${v.description}</p>
                    <button class="btn" onclick="apply('${v.id}')">Apply Now</button>
                `;
                listEl.appendChild(card);
            });
        } else {
            listEl.innerHTML = 'Failed to load vacancies.';
        }
    } catch (error) {
        console.error('Load vacancies error:', error);
        listEl.innerHTML = 'Error loading vacancies.';
    }
}

async function apply(vacancyId) {
    if (!confirm('Are you sure you want to apply?')) return;

    try {
        const response = await fetch(`${API_URL}/applications`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
                'X-API-KEY': 'api-key'
            },
            body: JSON.stringify({ vacancyId })
        });

        const data = await response.json();

        if (data.success) {
            alert('Application successful!');
        } else {
            // Handle error response (might be wrapped or raw error depending on interceptor/exception filter)
            alert('Application failed: ' + (data.message || 'Unknown error'));
        }
    } catch (error) {
        console.error('Apply error:', error);
        alert('Error applying: ' + error.message);
    }
}

const loginForm = document.getElementById('login-form');
const loginMessage = document.getElementById('login-message');
const API_URL = 'http://localhost:3000';

// Redireciona automaticamente ao acessar index se já houver token válido armazenado
const existingToken = localStorage.getItem('jwt-token');
if (existingToken) {
    window.location.href = 'aluno.html';
}

// Evento de envio do formulário de login
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (data.auth) {
            localStorage.setItem('jwt-token', data.token);
            window.location.href = data.redirect || 'aluno.html';
        } else {
            loginMessage.textContent = data.message || 'Login falhou!';
        }
    } catch (error) {
        console.error('Erro no login:', error);
        loginMessage.textContent = 'Erro ao conectar ao servidor.';
    }
});

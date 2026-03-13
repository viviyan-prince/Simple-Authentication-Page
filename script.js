document.addEventListener('DOMContentLoaded', () => {

    window.transitionToPage = function (url) {
        document.body.classList.add('fade-out');
        setTimeout(() => {
            window.location.href = url;
        }, 500); 
    };

    document.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            transitionToPage(target);
        });
    });
    const card = document.querySelector('.card');
    const container = document.querySelector('.container');

    if (card && container) {
        container.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg rotation
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        container.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });
    }
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function (e) {
            const circle = document.createElement('span');
            const diameter = Math.max(button.clientWidth, button.clientHeight);
            const radius = diameter / 2;

            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${e.clientX - button.offsetLeft - radius}px`;
            circle.style.top = `${e.clientY - button.offsetTop - radius}px`;
            circle.classList.add('ripple');

            const ripple = button.getElementsByClassName('ripple')[0];
            if (ripple) {
                ripple.remove();
            }

            button.appendChild(circle);
        });
    });
    function createShapes() {
        const colors = [
            'rgba(59, 130, 246, 0.5)', // Blue
            'rgba(139, 92, 246, 0.5)', // Purple
            'rgba(236, 72, 153, 0.5)', // Pink
            'rgba(34, 197, 94, 0.5)'   // Green
        ];

        for (let i = 0; i < 15; i++) {
            const shape = document.createElement('div');
            shape.classList.add('shape');
            const size = Math.random() * 100 + 50; // 50-150px
            const bg = colors[Math.floor(Math.random() * colors.length)];
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            const duration = Math.random() * 20 + 10; // 10-30s
            const delay = Math.random() * 5;

            shape.style.width = `${size}px`;
            shape.style.height = `${size}px`;
            shape.style.background = bg;
            shape.style.left = `${left}%`;
            shape.style.top = `${top}%`;
            shape.style.animationDuration = `${duration}s`;
            shape.style.animationDelay = `${delay}s`;
            if (Math.random() > 0.5) {
                shape.style.borderRadius = '50%';
            } else {
                shape.style.borderRadius = '12px';
            }

            document.body.appendChild(shape);
        }
    }

    createShapes();
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const usernameInput = document.getElementById('username');
            const passwordInput = document.getElementById('password');

            const username = usernameInput.value.trim();
            const password = passwordInput.value.trim();
            if (username === 'admin' && password === '1234') {
                transitionToPage('dashboard.html');
            } else {
                errorMessage.style.display = 'block';
                errorMessage.style.animation = 'none';
                errorMessage.offsetHeight; /* trigger reflow */
                errorMessage.style.animation = 'shake 0.4s ease-in-out';
                passwordInput.value = '';
                passwordInput.focus();
            }
        });
        const inputs = loginForm.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                if (errorMessage) errorMessage.style.display = 'none';
            });
        });
    }

    // Dashboard Logic
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            transitionToPage('welcome.html');
        });
    }
});

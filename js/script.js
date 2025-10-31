// ========================================
// ALTERNÂNCIA DE TEMA (CLARO/ESCURO)
// ========================================
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

// Carregar tema salvo do localStorage
function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

// Atualizar ícone do botão de tema
function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// Alternar tema
function toggleTheme() {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    
    // Adicionar efeito de transição suave
    html.style.transition = 'background-color 0.3s, color 0.3s';
    setTimeout(() => {
        html.style.transition = '';
    }, 300);
}

// Event listener para o botão de tema
if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
}

// Carregar tema ao iniciar
loadTheme();

// ========================================
// MENU MOBILE RESPONSIVO
// ========================================
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animar o botão hamburger
        const spans = navToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translateY(10px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
        } else {
            spans[0].style.transform = '';
            spans[1].style.opacity = '';
            spans[2].style.transform = '';
        }
    });
}

// Fechar menu ao clicar em um link
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = '';
            spans[1].style.opacity = '';
            spans[2].style.transform = '';
        }
    });
});

// Fechar menu ao clicar fora
document.addEventListener('click', (e) => {
    if (navMenu && navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !navToggle.contains(e.target)) {
        navMenu.classList.remove('active');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
    }
});

// ========================================
// FORMULÁRIO DE CONTATO
// ========================================
const contactForm = document.getElementById('contact-form');
const successMessage = document.getElementById('success-message');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Limpar mensagens de erro anteriores
        clearErrors();
        
        // Validar formulário
        if (validateForm()) {
            // Obter dados do formulário
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value,
                timestamp: new Date().toLocaleString('pt-BR')
            };
            
            // Salvar no localStorage
            saveContactToLocalStorage(formData);
            
            // Mostrar mensagem de sucesso
            contactForm.style.display = 'none';
            successMessage.style.display = 'block';
            
            // Scroll suave para a mensagem de sucesso
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Resetar formulário após 5 segundos
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'block';
                successMessage.style.display = 'none';
            }, 5000);
        }
    });
}

// Validação do formulário
function validateForm() {
    let isValid = true;
    
    // Validar nome
    const name = document.getElementById('name');
    if (name.value.trim().length < 3) {
        showError('name-error', 'O nome deve ter pelo menos 3 caracteres');
        isValid = false;
    }
    
    // Validar e-mail
    const email = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        showError('email-error', 'Por favor, insira um e-mail válido');
        isValid = false;
    }
    
    // Validar assunto
    const subject = document.getElementById('subject');
    if (subject.value === '') {
        showError('subject-error', 'Por favor, selecione um assunto');
        isValid = false;
    }
    
    // Validar mensagem
    const message = document.getElementById('message');
    if (message.value.trim().length < 10) {
        showError('message-error', 'A mensagem deve ter pelo menos 10 caracteres');
        isValid = false;
    }
    
    return isValid;
}

// Mostrar mensagem de erro
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

// Limpar mensagens de erro
function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(error => {
        error.textContent = '';
        error.style.display = 'none';
    });
}

// Salvar contato no localStorage
function saveContactToLocalStorage(formData) {
    let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    contacts.push(formData);
    localStorage.setItem('contacts', JSON.stringify(contacts));
    
    console.log('Contato salvo:', formData);
}

// Validação em tempo real nos campos
const formInputs = document.querySelectorAll('.contact-form input, .contact-form select, .contact-form textarea');
formInputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (this.value.trim() !== '') {
            this.style.borderColor = 'var(--success-color)';
        }
    });
    
    input.addEventListener('focus', function() {
        this.style.borderColor = 'var(--primary-color)';
    });
});

// ========================================
// MÁSCARA DE TELEFONE
// ========================================
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 11) {
            value = value.slice(0, 11);
        }
        
        if (value.length > 10) {
            value = value.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
        } else if (value.length > 6) {
            value = value.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
        } else if (value.length > 2) {
            value = value.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
        } else if (value.length > 0) {
            value = value.replace(/^(\d*)/, '($1');
        }
        
        e.target.value = value;
    });
}

// ========================================
// ANIMAÇÃO DE SCROLL
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animação
const animatedElements = document.querySelectorAll('.skill-card, .service-item, .project-card, .contact-item');
animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// ========================================
// SCROLL SUAVE PARA LINKS ÂNCORA
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// NAVBAR COM EFEITO DE SCROLL
// ========================================
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = 'var(--shadow-lg)';
    } else {
        navbar.style.boxShadow = 'var(--shadow-md)';
    }
    
    lastScroll = currentScroll;
});

// ========================================
// CONTADOR DE VISITAS (USANDO LOCALSTORAGE)
// ========================================
function updateVisitCounter() {
    let visits = parseInt(localStorage.getItem('pageVisits')) || 0;
    visits++;
    localStorage.setItem('pageVisits', visits);
    console.log(`Total de visitas: ${visits}`);
}

updateVisitCounter();

// ========================================
// DETECÇÃO DE PREFERÊNCIA DE TEMA DO SISTEMA
// ========================================
if (!localStorage.getItem('theme')) {
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    if (prefersDarkScheme.matches) {
        html.setAttribute('data-theme', 'dark');
        updateThemeIcon('dark');
    }
}

// ========================================
// ANIMAÇÃO DE DIGITAÇÃO NO HERO
// ========================================
const heroTitle = document.querySelector('.hero-text h2');
if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    let i = 0;
    
    function typeWriter() {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }
    
    // Iniciar animação após um pequeno delay
    setTimeout(typeWriter, 1000);
}

// ========================================
// PREVENÇÃO DE SPAM NO FORMULÁRIO
// ========================================
let lastSubmitTime = 0;
const SUBMIT_COOLDOWN = 5000; // 5 segundos

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        const now = Date.now();
        if (now - lastSubmitTime < SUBMIT_COOLDOWN) {
            e.preventDefault();
            alert('Por favor, aguarde alguns segundos antes de enviar outra mensagem.');
            return false;
        }
        lastSubmitTime = now;
    });
}

// ========================================
// FUNÇÃO PARA COPIAR DADOS DE CONTATO
// ========================================
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        // Criar notificação de sucesso
        const notification = document.createElement('div');
        notification.textContent = 'Copiado para a área de transferência!';
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: var(--success-color);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: var(--border-radius-sm);
            box-shadow: var(--shadow-lg);
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    });
}

// Adicionar funcionalidade de copiar aos elementos de contato
const contactLinks = document.querySelectorAll('.contact-details a');
contactLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        if (this.href.startsWith('mailto:')) {
            e.preventDefault();
            const email = this.textContent;
            copyToClipboard(email);
        } else if (this.href.startsWith('tel:')) {
            const phone = this.textContent;
            copyToClipboard(phone);
        }
    });
});

// ========================================
// ADICIONAR ANIMAÇÕES CSS DINAMICAMENTE
// ========================================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// ========================================
// SALVAR PREFERÊNCIAS DO USUÁRIO
// ========================================
function saveUserPreferences() {
    const preferences = {
        theme: html.getAttribute('data-theme'),
        lastVisit: new Date().toISOString(),
        visits: parseInt(localStorage.getItem('pageVisits')) || 0
    };
    localStorage.setItem('userPreferences', JSON.stringify(preferences));
}

// Salvar preferências ao sair da página
window.addEventListener('beforeunload', saveUserPreferences);

// ========================================
// LOG INICIAL
// ========================================
console.log('%c👨‍💻 Portfólio Rhuan Marcel', 'color: #2563eb; font-size: 20px; font-weight: bold;');
console.log('%cEspecialista em Manutenção de Computadores', 'color: #7c3aed; font-size: 14px;');
console.log('%cTema atual:', 'font-weight: bold;', html.getAttribute('data-theme'));

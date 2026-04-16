// ФУНКЦИЯ ДЛЯ КНОПКИ "ПОГЛАДИТЬ КОТИКА"
function showMessage() {
    const catMessages = [
        'Муррр... Спасибо за поглаживание!',
        'Котик доволен! Мяу!',,
        'Вы получили кошачье благословение!',
    ];
    
    const randomMessage = catMessages[Math.floor(Math.random() * catMessages.length)];
    alert(randomMessage);
}

// ПЛАВНАЯ ПРОКРУТКА ПРИ НАЖАТИИ НА ССЫЛКИ В МЕНЮ
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// ИЗМЕНЕНИЕ ФОНА ШАПКИ ПРИ ПРОКРУТКЕ
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 107, 107, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = '#ff6b6b';
        header.style.backdropFilter = 'none';
    }
});

// АНИМАЦИЯ ПРИ ЗАГРУЗКЕ СТРАНИЦЫ
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in';
    
    setTimeout(function() {
        document.body.style.opacity = '1';
    }, 100);
});

// ДОБАВЛЯЕМ СЛУЧАЙНЫЕ КОТИКИ В КОНСОЛЬ ПРИ ЗАГРУЗКЕ
document.addEventListener('DOMContentLoaded', function() {
    console.log('%c🐱 Мяу! Добро пожаловать на сайт котиков!', 
        'color: #ff6b6b; font-size: 16px; font-weight: bold;');
    console.log('Все котики довольны и готовы к просмотру! 😸');
    
    // Добавляем эффект при наведении на карточки
    const cards = document.querySelectorAll('.breed-card, .gallery-item');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});
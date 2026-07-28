// Загрузка из localStorage
const saved = localStorage.getItem('reviews');
if (saved) reviews = JSON.parse(saved);

// Сохранение при добавлении (добавьте в конец функции submit-review)
localStorage.setItem('reviews', JSON.stringify(/ Функция для отображения отзывов
function renderReviews() {
    const container = document.getElementById('reviews-list');
    container.innerHTML = '';
    
    // ===== ДАННЫЕ =====
let reviews = [
    {
        name: "Анна С.",
        rating: 10,
        text: "Просто восторг! Браиды держатся уже 3 недели, выглядят как свои. Спасибо мастеру!",
        date: "2026-07-25"
    },
    {
        name: "Екатерина М.",
        rating: 9,
        text: "Очень аккуратная работа. Цвет подобрали идеально. Обязательно приду ещё.",
        date: "2026-07-22"
    },
    {
        name: "Ирина К.",
        rating: 10,
        text: "Лучший салон в городе! Атмосфера уютная, мастер — профессионал с большой буквы.",
        date: "2026-07-18"
    }
];

// ===== ГЕНЕРАЦИЯ КНОПОК ЗВЁЗД (1-10) =====
function renderStars() {
    const container = document.getElementById('stars-buttons');
    container.innerHTML = '';
    for (let i = 1; i <= 10; i++) {
        const btn = document.createElement('button');
        btn.className = 'star-btn';
        btn.dataset.value = i;
        btn.textContent = i;
        btn.addEventListener('click', function() {
            document.querySelectorAll('.star-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            document.getElementById('selected-star').textContent = this.dataset.value;
        });
        container.appendChild(btn);
    }
}

// ===== ОТОБРАЖЕНИЕ ОТЗЫВОВ =====
function renderReviews() {
    const container = document.getElementById('reviews-list');
    container.innerHTML = '';

    if (reviews.length === 0) {
        container.innerHTML = '<div class="review-card" style="text-align:center;color:#9a7a72;">Пока нет отзывов. Будьте первым!</div>';
        updateRating();
        return;
    }

    reviews.forEach(review => {
        const card = document.createElement('div');
        card.className = 'review-card';
        card.innerHTML = `
            <div class="review-header">
                <span class="review-name">${escapeHTML(review.name)}</span>
                <span class="review-stars">${'★'.repeat(review.rating)}</span>
            </div>
            <div class="review-text">${escapeHTML(review.text)}</div>
            <span class="review-date">${review.date}</span>
        `;
        container.appendChild(card);
    });

    updateRating();
}

// ===== ОБНОВЛЕНИЕ РЕЙТИНГА =====
function updateRating() {
    if (reviews.length === 0) {
        document.querySelector('.rating-number').textContent = '0.0';
        document.querySelector('.rating-count').textContent = '0 отзывов';
        return;
    }
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    const avg = (sum / reviews.length);
    document.querySelector('.rating-number').textContent = avg.toFixed(1);
    document.querySelector('.rating-count').textContent = reviews.length + ' отзывов';
}

// ===== БЕЗОПАСНОСТЬ (защита от XSS) =====
function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// ===== ОТПРАВКА ОТЗЫВА =====
document.getElementById('submit-review').addEventListener('click', function() {
    const name = document.getElementById('name').value.trim();
    const text = document.getElementById('text').value.trim();
    const ratingEl = document.querySelector('.star-btn.active');
    const rating = ratingEl ? parseInt(ratingEl.dataset.value) : 0;

    if (!name) {
        alert('Пожалуйста, укажите ваше имя');
        return;
    }
    if (!text) {
        alert('Напишите текст отзыва');
        return;
    }
    if (rating === 0) {
        alert('Выберите оценку от 1 до 10');
        return;
    }

    const newReview = {
        name: name,
        rating: rating,
        text: text,
        date: new Date().toISOString().split('T')[0]
    };

    reviews.unshift(newReview); // новый отзыв сверху
    renderReviews();

    // Очистка формы
    document.getElementById('name').value = '';
    document.getElementById('text').value = '';
    document.querySelectorAll('.star-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('selected-star').textContent = '0';

    // Сохранение в localStorage
    localStorage.setItem('reviews', JSON.stringify(reviews));

    alert('Спасибо! Ваш отзыв опубликован ❤️');
});

// ===== ЗАГРУЗКА ИЗ localStorage =====
const saved = localStorage.getItem('reviews');
if (saved) {
    try {
        reviews = JSON.parse(saved);
    } catch (e) {}
}

// ===== СТАРТ =====
renderStars();
renderReviews();
    

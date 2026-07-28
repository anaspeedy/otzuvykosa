// Загрузка из localStorage
const saved = localStorage.getItem('reviews');
if (saved) reviews = JSON.parse(saved);

// Сохранение при добавлении (добавьте в конец функции submit-review)
localStorage.setItem('reviews', JSON.stringify(reviews));


// Функция для отображения отзывов
function renderReviews() {
    const container = document.getElementById('reviews-list');
    container.innerHTML = '';
    
    reviews.forEach(review => {
        const card = document.createElement('div');
        card.className = 'review-card';
        card.innerHTML = `
            <div class="review-name">${review.name}</div>
            <div class="review-stars">${'⭐'.repeat(review.rating)}</div>
            <div class="review-text">${review.text}</div>
            <span class="review-date">${review.date}</span>
        `;
        container.appendChild(card);
    });

    updateRating();
}

// Обновление общего рейтинга
function updateRating() {
    if (reviews.length === 0) return;
    const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    document.querySelector('.big-rating').textContent = avg.toFixed(1);
    document.querySelector('.count').textContent = `(${reviews.length} отзывов)`;
}

// Показать/скрыть форму
document.getElementById('show-form-btn').addEventListener('click', () => {
    document.getElementById('review-form').classList.toggle('hidden');
});

document.getElementById('cancel-form').addEventListener('click', () => {
    document.getElementById('review-form').classList.add('hidden');
});

// Отправка нового отзыва
document.getElementById('submit-review').addEventListener('click', () => {
    const name = document.getElementById('name').value.trim();
    const rating = parseInt(document.getElementById('rating').value);
    const text = document.getElementById('text').value.trim();

    if (!name || !text) {
        alert('Заполните имя и текст отзыва');
        return;
    }

    const newReview = {
        name: name,
        rating: rating,
        text: text,
        date: new Date().toISOString().split('T')[0]
    };

    reviews.push(newReview);
    renderReviews();

    // Очистка формы
    document.getElementById('name').value = '';
    document.getElementById('text').value = '';
    document.getElementById('review-form').classList.add('hidden');
});

// Инициализация
renderReviews();

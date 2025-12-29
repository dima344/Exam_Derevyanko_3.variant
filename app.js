// ============================================
// ВСТАНОВЛЕННЯ ВАРІАНТУ
// ============================================
const VARIANT = 3;

const variants = [
    [], // 0 index skip
    [], // 1
    [], // 2
    // Варіант 3 (Твій)
    [
        { id: 1, title: "Python", subtitle: "Основи програмування", sortLabel: "Оцінка", sortValue: 92, available: true },
        { id: 2, title: "Java", subtitle: "Об'єктно-орієнтоване програмування", sortLabel: "Оцінка", sortValue: 87, available: true },
        { id: 3, title: "C++", subtitle: "Системне програмування", sortLabel: "Оцінка", sortValue: 80, available: false }
    ]
    // Інші варіанти не потрібні для здачі
];

// Вибір даних
const data = variants[VARIANT] || [];
let currentData = [...data];

// ============================================
// ЕЛЕМЕНТИ DOM
// ============================================
const titleEl = document.getElementById('title');
const subtitleEl = document.getElementById('subtitle');
const cardsContainer = document.getElementById('cards');
const sortBtn = document.getElementById('sortBtn');
const onlyAvailableCheckbox = document.getElementById('onlyAvailable');
const countEl = document.getElementById('count');
const emptyMessage = document.getElementById('empty-message');

// ============================================
// ПЕРСОНАЛІЗАЦІЯ (ТВОЇ ДАНІ)
// ============================================
titleEl.textContent = "Дерев'янко Дмитро";
subtitleEl.textContent = `ІН-31/2, варіант ${VARIANT}`;

// ============================================
// ФУНКЦІЯ РЕНДЕРИНГУ
// ============================================
function renderCards() {
    // 1. Очищення
    cardsContainer.innerHTML = '';

    // 2. Фільтрація
    let renderList = currentData;
    if (onlyAvailableCheckbox.checked) {
        renderList = currentData.filter(item => item.available === true);
    }

    // 3. Перевірка на порожнечу
    if (renderList.length === 0) {
        emptyMessage.style.display = 'block';
        cardsContainer.style.display = 'none';
    } else {
        emptyMessage.style.display = 'none';
        cardsContainer.style.display = 'grid';
    }

    // 4. Оновлення лічильника
    countEl.textContent = `Показано: ${renderList.length} елементів`;

    // 5. Створення карток
    renderList.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';

        const title = document.createElement('div');
        title.className = 'card-title';
        title.textContent = item.title;

        const subtitle = document.createElement('div');
        subtitle.className = 'card-subtitle';
        subtitle.textContent = item.subtitle;

        const meta = document.createElement('div');
        meta.className = 'card-meta';

        const sortInfo = document.createElement('span');
        sortInfo.className = 'sort-value';
        sortInfo.textContent = `${item.sortLabel}: ${item.sortValue}`;

        const status = document.createElement('span');
        status.className = `status ${item.available ? 'available' : 'unavailable'}`;
        status.textContent = item.available ? 'Доступно' : 'Недоступно';

        meta.appendChild(sortInfo);
        meta.appendChild(status);

        card.appendChild(title);
        card.appendChild(subtitle);
        card.appendChild(meta);

        cardsContainer.appendChild(card);
    });
}

// ============================================
// ФУНКЦІЯ СОРТУВАННЯ
// ============================================
function sortCards() {
    currentData.sort((a, b) => b.sortValue - a.sortValue);
    renderCards();
}

// ============================================
// ОБРОБНИКИ ПОДІЙ
// ============================================
sortBtn.addEventListener('click', sortCards);
onlyAvailableCheckbox.addEventListener('change', renderCards);

// Запуск
renderCards();
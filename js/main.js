import { initializeModalForm, clearForm } from "../js/modal.js";

const modalWindow = document.querySelector("#modal");
const modalBody = document.querySelector("#modalBody");
const openModalBtn = document.getElementById("openFeedbackBtn");
const closeModalBtn = document.getElementById("closeModal");
const supportMenu = document.getElementById("supportMenu");
const dropdownBtn = document.getElementById("supportMenuBtn");
const viewElements = document.querySelectorAll(".reveal"); // Всі елементи, які потрібно анімувати при появі

const menuToCategoryValue = {
    "Питання": "general",
    "Технічна підтримка": "support",
    "Повідомити про помилку": "bug",
    "Запропонувати вдосконалення": "suggestion",
    "Залишити відгук": "feedback",
    "Інше": "other",
};

function closeModal() {
    modalWindow.classList.remove("active");
    openModalBtn?.focus(); // Повертаємо фокус на кнопку відкриття до блокування модалки
    modalWindow.inert = true; // Робимо модалку повністю недоступною

    clearForm(); // Очищення форми при закритті модалки
}

async function openModal(neededCategory = null) {
    modalWindow.classList.add("active");
    modalWindow.inert = false;

    if (!modalBody.innerHTML.trim()) {
        try {
            // Отримуємо форму
            const response = await fetch("./modal-form.html");
            if (!response.ok) throw new Error("Помилка завантаження форми");

            modalBody.innerHTML = await response.text();

            // Ініціалізуємо форму
            initializeModalForm(modalBody.querySelector("#feedbackForm"));
        } catch (err) {
            console.error(err);
        }
    }

    // Оновлюємо категорію при кожному відкритті модального вікна
    const categoryInput = modalBody.querySelector("#category");
    if (categoryInput) {
        if (neededCategory !== null && menuToCategoryValue[neededCategory]) {
            categoryInput.value = menuToCategoryValue[neededCategory];
        } else {
            // Якщо відкрили звичайною кнопкою без категорії, то скидаємо до плейсхолдера
            categoryInput.value = "";
        }
    }
}

openModalBtn.addEventListener("click", openModal);

closeModalBtn.addEventListener("click", () => {
    const verticalPosition = window.scrollY;
    const horizontalPosition = window.scrollX;
    closeModal();
    window.scrollTo(horizontalPosition, verticalPosition); // Повертаємося до попередньої позиції прокрутки
});

modalWindow.addEventListener("click", (evt) => {
    if (evt.target === modalWindow) {
        const verticalPosition = window.scrollY;
        const horizontalPosition = window.scrollX;
        closeModal();
        window.scrollTo(horizontalPosition, verticalPosition); // Повертаємося до попередньої позиції прокрутки
    }
});

function openDropDown() {
    supportMenu.classList.add("active");
    // Для того аби стрілка розверталася
    dropdownBtn.setAttribute("aria-expanded", true);
}

function closeDropDown() {
    supportMenu.classList.remove("active");
    dropdownBtn.setAttribute("aria-expanded", false);
}

// Закриваємо дропдаун при кліку поза його межами
dropdownBtn.addEventListener("click", () => {
    if (supportMenu.classList.contains("active")) {
        closeDropDown();
    } else {
        openDropDown();
    }
});

// Відкриваємо модалку з відповідною категорією при кліку на елемент меню
supportMenu.addEventListener("click", (evt) => {
    const listItem = evt.target.closest("li");

    if (!listItem || !supportMenu.contains(listItem)) {
        return;
    }

    const selectedCategory = listItem.textContent.trim();
    openModal(selectedCategory);
    closeDropDown();
});

// Об'єкт спостерігача для анімації елементів при появі на екрані
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active"); // Додаємо клас для анімації
                observer.unobserve(entry.target); // Вимикаємо спостереження після першої анімації
            }
        });
    },
    {
        threshold: 0.1, // Відсоток видимості елемента, при якому спрацьовує анімація
    },
);

viewElements.forEach((element) => {
    observer.observe(element);
});

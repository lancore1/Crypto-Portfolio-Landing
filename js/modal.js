import { z } from "../node_modules/zod/index.js";

// Схема валідації Zod
const feedbackSchema = z.object({
    firstName: z.string().trim().min(1),
    lastName: z.string().trim().min(1),
    email: z.email(z.trim()),
    phone: z
        .string()
        .trim()
        .refine(
            (val) =>
                val === "" ||
                /^\+380\s?\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$/.test(val),
            "Некоректний формат телефону",
        ),
    category: z.string().min(1),
    message: z.string().trim().min(5),
});

export function initializeModalForm(form) {
    if (!form) return;

    // Отримуємо DOM-елементів
    const firstName = document.getElementById("firstName");
    const lastName = document.getElementById("lastName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const category = document.getElementById("category");
    const message = document.getElementById("message");

    const submitBtn = form.querySelector("#submit-btn");
    const resetBtn = form.querySelector("#reset-btn");

    const formFields = form.querySelectorAll("input, select, textarea");
    const formButtons = form.querySelectorAll("button");

    // Валідуємо усі введені дані у форму
    function validateForm() {
        const formData = {
            firstName: firstName.value,
            lastName: lastName.value,
            email: email.value,
            phone: phone.value,
            category: category.value,
            message: message.value,
        };

        return feedbackSchema.safeParse(formData).success;
    }

    // Очищення форми
    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            console.log("Виконується очищення форми");
            clearForm();
        });
    }

    // Обробка надсилання форми
    form.addEventListener("submit", (evt) => {
        evt.preventDefault(); // Аби форма не перезавантажувалася після надсилання

        if (!validateForm()) {
            alert("Помилка! Будь ласка, перевірте та виправте введені дані.");
            return;
        }

        alert("Запит прийнято! Ми зв'яжемося з вами найближчим часом.");
        form.reset();
    });

    // Зміна оформлення кнопок при наведенні курсора
    formButtons.forEach((button) => {
        button.addEventListener("mouseover", () => {
            button.classList.add("btn-hovered");
        });

        button.addEventListener("mouseout", () => {
            button.classList.remove("btn-hovered");
        });
    });
}

export function clearForm() {
    const form = document.getElementById("feedbackForm");
    if (form) {
        form.reset();
    }
}

// Робимо функцію доступною глобально для main.js
window.initializeModalForm = initializeModalForm;

// Автозапуск, якщо modal-form відкрито окремо
const standaloneForm = document.getElementById("feedbackForm");
if (standaloneForm) {
    initializeModalForm(standaloneForm);
}

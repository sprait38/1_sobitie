(function () {
    document.addEventListener('DOMContentLoaded', _ => {
        const form = document.querySelector('.form'),
              container = document.querySelector('.container'),
              inputs = form.querySelectorAll('input');

        // Допустимые символы: кириллица (включая ё/Ё), пробел и дефис.
        const allowedKey = /^[а-яёА-ЯЁ\s-]$/;
        const notAllowed = /[^а-яёА-ЯЁ\s-]/g;

        const normalize = value => {
            let corrected = value.replace(notAllowed, '');         // удаляем недопустимые символы
            corrected = corrected.replace(/\s+/g, ' ');            // несколько пробелов -> один
            corrected = corrected.replace(/-+/g, '-');             // несколько дефисов -> один
            corrected = corrected.replace(/^[\s-]+|[\s-]+$/g, ''); // обрезаем края
            if (!corrected) return '';
            return corrected.charAt(0).toUpperCase() + corrected.slice(1).toLowerCase();
        };

        inputs.forEach(field => {
            field.addEventListener('keypress', event => {
                // Не мешаем управляющим клавишам (Backspace, Enter, стрелки и т. п.)
                // и комбинациям с Ctrl/Cmd (копирование, вставка, выделение).
                if (event.ctrlKey || event.metaKey || event.altKey) return;
                if (event.key.length > 1) return;

                if (!allowedKey.test(event.key)) {
                    event.preventDefault();
                }
            });

            field.addEventListener('blur', () => {
                field.value = normalize(field.value);
            });
        });

        form.addEventListener('submit', event => {
            event.preventDefault();

            const surname = normalize(form.querySelector('input[name="surname"]').value),
                  name = normalize(form.querySelector('input[name="name"]').value),
                  patronymic = normalize(form.querySelector('input[name="patronymic"]').value);

            const fio = [surname, name, patronymic].filter(Boolean).join(' ');

            // Не добавляем пустой абзац, если ничего не введено.
            if (fio) {
                const paragraph = document.createElement('p');
                paragraph.textContent = fio;
                container.append(paragraph);
            }

            document.querySelectorAll('.form input').forEach(field => {
                field.value = '';
            });
        });
    });
})();

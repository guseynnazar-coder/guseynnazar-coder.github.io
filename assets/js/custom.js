
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const fields = form.querySelectorAll('input');
    const submitButton = document.getElementById('submitButton');
    const clearButton = document.getElementById('clearButton');
    const formResult = document.getElementById('formResult');
    const averageResult = document.getElementById('averageResult');

    function formatPhone(value) {
        let digits = value.replace(/\D/g, '');
        if (digits.startsWith('370')) {
            digits = digits.slice(3);
        } else if (digits === '3' || digits === '37') {
            return '+' + digits;
        } else if (digits.startsWith('0') || digits.startsWith('8')) {
            digits = digits.slice(1);
        }
        digits = digits.slice(0, 8);
        if (!digits) return '';
        let result = '+370 ' + digits.slice(0, 3);
        if (digits.length > 3) result += ' ' + digits.slice(3);
        return result;
    }

    function validateField(field) {
        const value = field.value.trim();
        if (!value) return 'This field is required.';

        if (field.id === 'firstName' || field.id === 'lastName') {
            if (!/^\p{L}+$/u.test(value)) return 'Use letters only.';
        }
        if (field.id === 'email') {
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || field.validity.typeMismatch) {
                return 'Enter a valid email address.';
            }
        }
        if (field.id === 'phone') {
            if (!/^\+370 6\d{2} \d{5}$/.test(value)) {
                return 'Use the format +370 6xx xxxxx.';
            }
        }
        if (field.type === 'number') {
            const rating = Number(value);
            if (!Number.isInteger(rating) || rating < 1 || rating > 10) {
                return 'Enter a whole number from 1 to 10.';
            }
        }
        return '';
    }

    function showError(field) {
        const error = validateField(field);
        document.getElementById(field.id + 'Error').textContent = error;
        field.classList.toggle('lw11-invalid', error !== '');
        field.setAttribute('aria-invalid', String(error !== ''));
    }

    function updateButton() {
        submitButton.disabled = Array.from(fields).some(function (field) {
            return validateField(field) !== '';
        });
    }

    fields.forEach(function (field) {
        field.addEventListener('input', function () {
            if (field.id === 'phone') field.value = formatPhone(field.value);
            showError(field);
            updateButton();
        });
        field.addEventListener('blur', function () {
            showError(field);
            updateButton();
        });
    });

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        updateButton();
        if (submitButton.disabled) return;

        const data = {
            firstName: document.getElementById('firstName').value.trim(),
            lastName: document.getElementById('lastName').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value.trim(),
            rating1: Number(document.getElementById('rating1').value),
            rating2: Number(document.getElementById('rating2').value),
            rating3: Number(document.getElementById('rating3').value)
        };
        console.log(data);

        const labels = ['First name', 'Last name', 'Email', 'Phone number',
            'Address', 'Design rating', 'Content rating', 'Ease of use rating'];
        formResult.replaceChildren();
        Object.values(data).forEach(function (value, index) {
            const line = document.createElement('p');
            line.textContent = labels[index] + ': ' + value;
            formResult.appendChild(line);
        });
        formResult.hidden = false;

        const average = (data.rating1 + data.rating2 + data.rating3) / 3;
        averageResult.textContent = data.firstName + ' ' + data.lastName + ': ' + average.toFixed(2);
    });

    clearButton.addEventListener('click', function () {
        form.reset();
        fields.forEach(function (field) {
            field.classList.remove('lw11-invalid');
            field.removeAttribute('aria-invalid');
            document.getElementById(field.id + 'Error').textContent = '';
        });
        formResult.replaceChildren();
        formResult.hidden = true;
        averageResult.textContent = '';
        updateButton();
    });

    updateButton();
});

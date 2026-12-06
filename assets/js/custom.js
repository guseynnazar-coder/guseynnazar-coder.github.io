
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

// LW12 - Interactive skill progress
document.addEventListener('DOMContentLoaded', function () {
    const skills = [
        { name: 'HTML Basics', status: 'Planned', xp: 30 },
        { name: 'Git and GitHub', status: 'Planned', xp: 35 },
        { name: 'Adobe Illustrator', status: 'In Progress', xp: 40 },
        { name: 'MATLAB', status: 'In Progress', xp: 45 },
        { name: 'Python', status: 'In Progress', xp: 50 },
        { name: 'CSS Styling', status: 'Completed', xp: 55 },
        { name: 'C++ Programming', status: 'Completed', xp: 60 },
        { name: 'Graphic Design', status: 'Completed', xp: 65 }
    ];

    const statuses = ['Planned', 'In Progress', 'Completed'];
    const columns = {
        'Planned': document.getElementById('plannedSkills'),
        'In Progress': document.getElementById('workingSkills'),
        'Completed': document.getElementById('finishedSkills')
    };
    const storageKey = 'huseynSkillProgress';

    function saveSkills() {
        try {
            localStorage.setItem(storageKey, JSON.stringify(skills));
        } catch (error) {
            console.warn('Skill progress could not be saved.', error);
        }
    }

    function loadSkills() {
        try {
            const saved = JSON.parse(localStorage.getItem(storageKey));
            if (Array.isArray(saved)) {
                skills.forEach(function (skill) {
                    const oldSkill = saved.find(function (item) {
                        return item && item.name === skill.name;
                    });
                    if (oldSkill && statuses.includes(oldSkill.status)) {
                        skill.status = oldSkill.status;
                    }
                });
            }
        } catch (error) {
            console.warn('Using initial skill progress.', error);
        }
    }

    function renderSkills() {
        statuses.forEach(function (status) {
            columns[status].replaceChildren();
        });

        skills.forEach(function (skill, index) {
            const card = document.createElement('article');
            card.className = 'progress-card';

            const name = document.createElement('h4');
            name.textContent = skill.name;
            const xp = document.createElement('span');
            xp.textContent = skill.xp + ' XP';
            const select = document.createElement('select');
            select.setAttribute('aria-label', 'Status of ' + skill.name);

            statuses.forEach(function (status) {
                const option = document.createElement('option');
                option.value = status;
                option.textContent = status;
                select.appendChild(option);
            });
            select.value = skill.status;
            select.addEventListener('change', function () {
                changeStatus(index, select.value);
            });

            card.append(name, xp, select);
            columns[skill.status].appendChild(card);
        });
    }

    function changeStatus(index, status) {
        skills[index].status = status;
        saveSkills();
        renderSkills();
        updateProgress();
    }

    function getLevel(xp) {
        if (xp >= 300) {
            return { level: 4, rank: 'Professional', start: 300, next: 300 };
        } else if (xp >= 150) {
            return { level: 3, rank: 'Specialist', start: 150, next: 300 };
        } else if (xp >= 50) {
            return { level: 2, rank: 'Trainee', start: 50, next: 150 };
        } else {
            return { level: 1, rank: 'Beginner', start: 0, next: 50 };
        }
    }

    function updateProgress() {
        let totalXP = 0;
        let completed = 0;
        skills.forEach(function (skill) {
            if (skill.status === 'Completed') {
                totalXP += skill.xp;
                completed++;
            }
        });

        const level = getLevel(totalXP);
        document.getElementById('totalXP').textContent = totalXP + ' XP';
        document.getElementById('currentLevel').textContent = 'Level ' + level.level;
        document.getElementById('currentRank').textContent = level.rank;
        document.getElementById('totalSkills').textContent = skills.length;
        document.getElementById('completedSkills').textContent = completed;
        document.getElementById('completionRate').textContent = (completed / skills.length * 100) + '%';

        let percent = 100;
        if (level.level < 4) {
            percent = (totalXP - level.start) / (level.next - level.start) * 100;
        }
        document.getElementById('experienceFill').style.width = percent + '%';
        document.getElementById('experienceTrack').setAttribute('aria-valuenow', percent);
        if (level.level === 4) {
            document.getElementById('experienceText').textContent = 'Maximum level reached (100%)';
        } else {
            document.getElementById('experienceText').textContent = totalXP + ' / ' + level.next + ' XP to next level (' + Math.round(percent) + '%)';
        }
    }

    loadSkills();
    renderSkills();
    updateProgress();
});

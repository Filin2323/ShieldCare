const services = [
  {
    title: 'Автострахування',
    description: 'Захист автомобіля від ДТП, пошкоджень, викрадення та непередбачених дорожніх ситуацій.',
    benefits: ['Швидке врегулювання', 'Покриття додаткових ризиків', 'Підтримка 24/7'],
    priceLabel: 'Від 3 800 грн / рік'
  },
  {
    title: 'Медичне страхування',
    description: 'Фінансова підтримка у випадках звернення до лікарів, лікування та діагностики.',
    benefits: ['Амбулаторне лікування', 'Стаціонарне покриття', 'Цілодобова консультація'],
    priceLabel: 'Від 2 900 грн / рік'
  },
  {
    title: 'Туристичне страхування',
    description: 'Страховий захист під час подорожей Україною та за кордоном.',
    benefits: ['Медична допомога', 'Супровід за кордоном', 'Покриття екстрених витрат'],
    priceLabel: 'Від 650 грн / подорож'
  },
  {
    title: 'Майнове страхування',
    description: 'Захист квартири, будинку чи офісу від збитків, аварій та стихійних явищ.',
    benefits: ['Захист майна', 'Компенсація збитків', 'Гнучкі умови покриття'],
    priceLabel: 'Від 4 200 грн / рік'
  }
];

const pricingConfig = {
  auto: { name: 'Автострахування', rate: 0.018 },
  medical: { name: 'Медичне страхування', rate: 0.014 },
  travel: { name: 'Туристичне страхування', rate: 0.01 },
  property: { name: 'Майнове страхування', rate: 0.016 }
};

const termMultiplier = {
  3: 0.55,
  6: 0.85,
  12: 1
};

const extraOptions = {
  fast: { label: 'Швидке врегулювання', value: 450 },
  extended: { label: 'Розширене покриття', value: 700 },
  support: { label: 'Підтримка 24/7', value: 300 }
};

function formatCurrency(value) {
  return new Intl.NumberFormat('uk-UA', { style: 'currency', currency: 'UAH', maximumFractionDigits: 0 }).format(value);
}

function setActiveNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll('.site-nav a').forEach((link) => {
    const href = link.getAttribute('href');
    if ((page === 'home' && href === 'index.html') || href.includes(page)) {
      link.classList.add('active');
    }
  });
}

function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => nav.classList.toggle('open'));
}

function renderServices() {
  const list = document.getElementById('services-list');
  if (!list) return;

  list.innerHTML = services.map((service) => `
    <article class="card service-card">
      <h2>${service.title}</h2>
      <p>${service.description}</p>
      <span class="meta">${service.priceLabel}</span>
      <ul class="clean-list">
        ${service.benefits.map((item) => `<li>${item}</li>`).join('')}
      </ul>
      <p style="margin-top: 16px;"><a class="btn btn-secondary" href="calculator.html">Перейти до калькулятора</a></p>
    </article>
  `).join('');
}

function initCalculator() {
  const form = document.getElementById('policy-form');
  const result = document.getElementById('calc-result');
  const message = document.getElementById('calc-message');
  if (!form || !result || !message) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    message.textContent = '';
    message.className = 'form-message';

    const type = form.insuranceType.value;
    const term = form.term.value;
    const coverage = Number(form.coverage.value);
    const extras = Array.from(form.querySelectorAll('input[name="extras"]:checked')).map((input) => input.value);

    if (!type || !term || !coverage || coverage < 10000) {
      message.textContent = 'Будь ласка, заповніть усі поля та вкажіть суму покриття не менше 10 000 грн.';
      message.classList.add('error');
      result.innerHTML = '<h2>Результат розрахунку</h2><p>Виправте дані форми, щоб побачити орієнтовну вартість поліса.</p>';
      return;
    }

    const base = coverage * pricingConfig[type].rate;
    const termValue = base * termMultiplier[term];
    const extrasSum = extras.reduce((sum, key) => sum + extraOptions[key].value, 0);
    const total = Math.round(termValue + extrasSum);
    const extrasLabels = extras.length ? extras.map((key) => extraOptions[key].label) : ['Без додаткових опцій'];

    result.innerHTML = `
      <h2>Результат розрахунку</h2>
      <ul class="result-list">
        <li><strong>Тип страхування:</strong> ${pricingConfig[type].name}</li>
        <li><strong>Термін:</strong> ${term} міс.</li>
        <li><strong>Сума покриття:</strong> ${formatCurrency(coverage)}</li>
        <li><strong>Опції:</strong> ${extrasLabels.join(', ')}</li>
      </ul>
      <p class="result-price">${formatCurrency(total)}</p>
      <p>Це орієнтовна вартість поліса. Для фінального розрахунку менеджер уточнює деталі програми.</p>
    `;

    message.textContent = 'Розрахунок виконано успішно.';
    message.classList.add('success');
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  const message = document.getElementById('contact-message');
  if (!form || !message) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    message.textContent = '';
    message.className = 'form-message';

    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const text = form.message.value.trim();

    if (name.length < 2 || phone.length < 10 || text.length < 10) {
      message.textContent = 'Перевірте дані: ім’я має містити щонайменше 2 символи, телефон — 10, повідомлення — 10.';
      message.classList.add('error');
      return;
    }

    message.textContent = 'Заявку успішно сформовано. Наш менеджер зв’яжеться з вами найближчим часом.';
    message.classList.add('success');
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  initMobileNav();
  renderServices();
  initCalculator();
  initContactForm();
});

// Mobile navigation
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

// Payment calculator
const fields = ['price', 'down', 'rate', 'term'].map(id => document.getElementById(id));
const paymentEl = document.getElementById('payment');
const loanEl = document.getElementById('loanAmount');
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

function calculate() {
  const price = parseFloat(fields[0].value) || 0;
  const down = parseFloat(fields[1].value) || 0;
  const rate = (parseFloat(fields[2].value) || 0) / 100 / 12;
  const months = (parseInt(fields[3].value, 10) || 30) * 12;
  const principal = Math.max(price - down, 0);

  const payment = rate === 0
    ? principal / months
    : principal * rate / (1 - Math.pow(1 + rate, -months));

  paymentEl.textContent = money.format(payment) + '/mo';
  loanEl.textContent = money.format(principal);
}

fields.forEach(f => f.addEventListener('input', calculate));
calculate();

document.getElementById('year').textContent = new Date().getFullYear();

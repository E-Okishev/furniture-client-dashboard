const authPage = document.querySelector('#authPage');
const dashboardPage = document.querySelector('#dashboardPage');
const authForm = document.querySelector('#authForm');
const logoutButton = document.querySelector('#logoutButton');
const navButtons = document.querySelectorAll('.nav__button');
const sections = document.querySelectorAll('.section');
const pageTitle = document.querySelector('#pageTitle');
const menuButton = document.querySelector('#menuButton');
const sidebar = document.querySelector('.sidebar');

const orders = [
  {
    number: 'FM-2481',
    furnitureType: 'Кухня',
    status: 'В производстве',
    price: 680000,
    paid: 350000,
    rest: 330000,
    progress: 68,
    nextPayment: {
      title: 'Платёж перед доставкой',
      sum: 120000,
      dueDate: '24 мая 2026'
    },
    documents: [
      {
        id: 'contract-fm-2481',
        title: 'Договор № FM-2481',
        status: 'Ожидает подписи',
        signStatus: 'signing_sent',
        signRequiredText: 'Необходимо подписать договор',
        channel: 'Email',
        sentAt: '18.05 в 12:12',
        signedAt: null
      },
      { id: 'measure-fm-2481', title: 'Акт замера помещения', status: 'Подписан', signStatus: 'signed', signedAt: '13.04 в 16:30' },
      { id: 'facades-fm-2481', title: 'Доп. соглашение по фасадам', status: 'На подготовке', signStatus: 'draft' }
    ],
    stages: [
      { title: 'Замер помещения', state: 'done' },
      { title: 'Дизайн-проект согласован', state: 'done' },
      { title: 'Производство мебели', state: 'current' },
      { title: 'Доставка', state: '' },
      { title: 'Монтаж и приёмка', state: '' }
    ]
  },
  {
    number: 'FM-2514',
    furnitureType: 'Гардеробная',
    status: 'На согласовании',
    price: 240000,
    paid: 70000,
    rest: 170000,
    progress: 22,
    nextPayment: {
      title: 'Запуск производства',
      sum: 90000,
      dueDate: '10 июня 2026'
    },
    documents: [
      {
        id: 'agreement-fm-2514',
        title: 'Доп. соглашение № FM-2514',
        status: 'Ожидает подписи',
        signStatus: 'signing_sent',
        signRequiredText: 'Необходимо подписать дополнительное соглашение',
        channel: 'SMS',
        sentAt: '18.05 в 12:12',
        signedAt: null
      },
      { id: 'design-fm-2514', title: 'Дизайн-проект', status: 'На согласовании', signStatus: 'draft' }
    ],
    stages: [
      { title: 'Замер помещения', state: 'done' },
      { title: 'Дизайн-проект согласован', state: 'current' },
      { title: 'Производство мебели', state: '' },
      { title: 'Доставка', state: '' },
      { title: 'Монтаж и приёмка', state: '' }
    ]
  },
  {
    number: 'FM-2290',
    furnitureType: 'Тумба и стеновые панели',
    status: 'Завершён',
    price: 190000,
    paid: 190000,
    rest: 0,
    progress: 100,
    nextPayment: null,
    documents: [
      { id: 'contract-fm-2290', title: 'Договор № FM-2290', status: 'Подписан', signStatus: 'signed', signedAt: '15.02 в 11:20' },
      { id: 'completion-fm-2290', title: 'Акт выполненных работ', status: 'Подписан', signStatus: 'signed', signedAt: '12.03 в 10:15' }
    ],
    stages: [
      { title: 'Замер помещения', state: 'done' },
      { title: 'Дизайн-проект согласован', state: 'done' },
      { title: 'Производство мебели', state: 'done' },
      { title: 'Доставка', state: 'done' },
      { title: 'Монтаж и приёмка', state: 'done' }
    ]
  }
];

const paymentSchedule = [
  { date: '12.04.2026', order: 'FM-2481', sum: '200 000 ₽', status: 'Оплачен' },
  { date: '30.04.2026', order: 'FM-2481', sum: '150 000 ₽', status: 'Оплачен' },
  { date: '', order: 'FM-2481', sum: '120 000 ₽', status: 'Не оплачен' },
  { date: '', order: 'FM-2481', sum: '210 000 ₽', status: 'Не оплачен' },
  { date: '05.05.2026', order: 'FM-2514', sum: '70 000 ₽', status: 'Оплачен' },
  { date: '', order: 'FM-2514', sum: '90 000 ₽', status: 'Не оплачен' }
];

const documents = [
  {
    id: 'contract-fm-2481',
    title: 'Договор № FM-2481',
    order: 'Кухня',
    status: 'todo',
    signStatus: 'signing_sent',
    date: 'Необходимо подписать договор',
    channel: 'Email',
    sentAt: '18.05 в 12:12',
    signedAt: null
  },
  {
    id: 'agreement-fm-2514',
    title: 'Доп. соглашение № FM-2514',
    order: 'Гардеробная',
    status: 'todo',
    signStatus: 'signing_sent',
    date: 'Необходимо подписать дополнительное соглашение',
    channel: 'SMS',
    sentAt: '18.05 в 12:12',
    signedAt: null
  },
  { id: 'measure-fm-2481', title: 'Акт замера помещения', order: 'Кухня', status: 'signed', signStatus: 'signed', date: 'Подписан 13.04.2026', signedAt: '13.04 в 16:30' },
  { id: 'completion-fm-2290', title: 'Акт выполненных работ', order: 'Тумба и стеновые панели', status: 'signed', signStatus: 'signed', date: 'Подписан 12.03.2026', signedAt: '12.03 в 10:15' }
];

const sectionTitles = {
  orders: 'Заказы',
  schedule: 'График платежей',
  documents: 'Документы',
  profile: 'Профиль'
};

function formatMoney(value) {
  return new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
}

function getDocumentBadgeClass(status) {
  if (status === 'Подписан') return 'badge--progress';
  if (status === 'Ожидает подписи' || status === 'На подпись') return 'badge--warning';
  return '';
}

function getDocumentStatusText(document) {
  if (document.signStatus === 'signed') return 'Подписан';
  if (document.signStatus === 'signing_sent') return 'Ожидает подписи';
  return document.status;
}

function openDashboard() {
  authPage.classList.add('is-hidden');
  dashboardPage.classList.remove('is-hidden');
}

function openAuth() {
  dashboardPage.classList.add('is-hidden');
  authPage.classList.remove('is-hidden');
  sidebar.classList.remove('is-open');
}

function switchSection(sectionId) {
  sections.forEach((section) => {
    section.classList.toggle('is-active', section.id === sectionId);
  });

  navButtons.forEach((button) => {
    button.classList.toggle('is-active', button.dataset.section === sectionId);
  });

  pageTitle.textContent = sectionTitles[sectionId];
  sidebar.classList.remove('is-open');
}

function renderOrderStages(stages) {
  return stages.map((stage) => {
    const className = stage.state ? ` timeline__item is-${stage.state}` : 'timeline__item';
    return `<div class="${className}"><span></span><p>${stage.title}</p></div>`;
  }).join('');
}

function renderSignMeta(document) {
  if (document.signStatus === 'signing_sent') {
    return `
      <p class="order-documents__note">${document.signRequiredText || 'Необходимо подписать документ'}</p>
      <p class="order-documents__meta">Ссылка на подпись отправлена на ${document.channel} ${document.sentAt}</p>
    `;
  }

  if (document.signStatus === 'signed') {
    return `<p class="order-documents__meta">Подписано${document.signedAt ? `: ${document.signedAt}` : ''}</p>`;
  }

  return '<p class="order-documents__meta">Документ готовится менеджером</p>';
}

function renderOrderDocuments(documentsList) {
  return documentsList.map((document) => {
    const statusText = getDocumentStatusText(document);

    return `
      <li class="order-documents__item">
        <div>
          <span>${document.title}</span>
          ${renderSignMeta(document)}
        </div>
        <span class="badge ${getDocumentBadgeClass(statusText)}">${statusText}</span>
      </li>
    `;
  }).join('');
}

function renderOrders() {
  const ordersList = document.querySelector('#ordersList');

  ordersList.innerHTML = orders.map((order, index) => {
    const isOpen = index === 0 ? ' is-open' : '';
    const nextPaymentText = order.nextPayment
      ? `${formatMoney(order.nextPayment.sum)} — ${order.nextPayment.title}, до ${order.nextPayment.dueDate}`
      : 'Платежей не осталось';

    return `
      <article class="order-card order-card--accordion${isOpen}">
        <button class="order-card__summary" type="button" aria-expanded="${index === 0}">
          <div>
            <span class="order-card__eyebrow">Заказ № ${order.number}</span>
            <h4>${order.furnitureType}</h4>
          </div>
          <div class="order-card__summary-meta">
            <span class="badge ${order.progress === 100 ? 'badge--progress' : ''}">${order.status}</span>
            <span class="order-card__chevron">⌄</span>
          </div>
        </button>

        <div class="order-card__body">
          <div class="order-details">
            <div class="order-detail"><span>Номер заказа</span><strong>${order.number}</strong></div>
            <div class="order-detail"><span>Вид мебели</span><strong>${order.furnitureType}</strong></div>
            <div class="order-detail"><span>Стоимость</span><strong>${formatMoney(order.price)}</strong></div>
            <div class="order-detail"><span>Статус заказа</span><strong>${order.status}</strong></div>
            <div class="order-detail"><span>Оплачено / осталось</span><strong>${formatMoney(order.paid)} / ${formatMoney(order.rest)}</strong></div>
            <div class="order-progress" aria-label="Готовность заказа ${order.progress}%">
              <div class="order-progress__head">
                <span>Готовность заказа</span>
                <strong>${order.progress}%</strong>
              </div>
              <div class="progress-line">
                <span style="width: ${order.progress}%"></span>
              </div>
            </div>
            <div class="order-detail order-detail--wide"><span>Следующий платёж</span><strong>${nextPaymentText}</strong></div>
          </div>

          <div class="order-card__nested-grid">
            <section class="order-card__nested">
              <div class="panel__header panel__header--compact">
                <h3>Документы: ${order.documents.length}</h3>
              </div>
              <ul class="order-documents">
                ${renderOrderDocuments(order.documents)}
              </ul>
            </section>

            <section class="order-card__nested">
              <div class="panel__header panel__header--compact">
                <h3>Этапы текущего заказа</h3>
              </div>
              <div class="timeline">
                ${renderOrderStages(order.stages)}
              </div>
            </section>
          </div>
        </div>
      </article>
    `;
  }).join('');

  document.querySelectorAll('.order-card__summary').forEach((button) => {
    button.addEventListener('click', () => {
      const card = button.closest('.order-card');
      const isOpen = card.classList.toggle('is-open');
      button.setAttribute('aria-expanded', String(isOpen));
    });
  });
}

function renderPaymentSchedule() {
  const paymentPlanTable = document.querySelector('#paymentPlanTable');

  paymentPlanTable.innerHTML = paymentSchedule.map((item) => {
    const isPaid = item.status === 'Оплачен';
    const badgeClass = isPaid ? 'badge--progress' : 'badge--warning';

    return `
      <tr>
        <td>${item.date || '—'}</td>
        <td>${item.order}</td>
        <td><strong>${item.sum}</strong></td>
        <td><span class="badge ${badgeClass}">${item.status}</span></td>
      </tr>
    `;
  }).join('');
}

function syncOrderDocumentStatus(documentId, signedAt) {
  orders.forEach((order) => {
    order.documents.forEach((document) => {
      if (document.id === documentId) {
        document.signStatus = 'signed';
        document.status = 'Подписан';
        document.signedAt = signedAt;
      }
    });
  });
}

function handleBitrixWebhook(documentId) {
  const document = documents.find((item) => item.id === documentId);

  if (!document) return;

  document.status = 'signed';
  document.signStatus = 'signed';
  document.date = 'Подписан после вебхука Б24';
  document.signedAt = '18.05 в 12:45';

  syncOrderDocumentStatus(documentId, document.signedAt);
  renderOrders();
  renderDocuments(getActiveDocumentFilter());
}

function getActiveDocumentFilter() {
  const activeTab = document.querySelector('.tabs__button.is-active');
  return activeTab ? activeTab.dataset.docFilter : 'all';
}

function renderDocumentCardMeta(document) {
  if (document.signStatus === 'signing_sent') {
    return `
      <p>${document.date}</p>
      <p class="document-card__notice">Ссылка на подпись отправлена на ${document.channel} ${document.sentAt}</p>
    `;
  }

  if (document.signStatus === 'signed') {
    return `
      <p>${document.date}</p>
      <p class="document-card__notice document-card__notice--success">Статус обновлён в ЛК после вебхука Б24${document.signedAt ? ` · ${document.signedAt}` : ''}</p>
    `;
  }

  return `<p>${document.date}</p>`;
}

function renderDocuments(filter = 'all') {
  const documentsGrid = document.querySelector('#documentsGrid');
  const filteredDocuments = filter === 'all'
    ? documents
    : documents.filter((document) => document.status === filter);

  documentsGrid.innerHTML = filteredDocuments.map((document) => {
    const isTodo = document.status === 'todo';
    const statusText = isTodo ? 'Ожидает подписи' : 'Подписан';
    const badgeClass = isTodo ? 'badge--warning' : 'badge--progress';
    return `
      <article class="document-card">
        <div class="document-card__top">
          <div class="document-card__icon">PDF</div>
          <span class="badge ${badgeClass}">${statusText}</span>
        </div>
        <div>
          <h4>${document.title}</h4>
          <p>${document.order}</p>
        </div>
        ${renderDocumentCardMeta(document)}
      </article>
    `;
  }).join('');
}

function init() {
  renderOrders();
  renderPaymentSchedule();
  renderDocuments();

  authForm.addEventListener('submit', (event) => {
    event.preventDefault();
    openDashboard();
  });

  logoutButton.addEventListener('click', openAuth);

  navButtons.forEach((button) => {
    button.addEventListener('click', () => switchSection(button.dataset.section));
  });

  menuButton.addEventListener('click', () => {
    sidebar.classList.toggle('is-open');
  });

  document.querySelectorAll('.tabs__button').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.tabs__button').forEach((tab) => tab.classList.remove('is-active'));
      button.classList.add('is-active');
      renderDocuments(button.dataset.docFilter);
    });
  });
}

init();

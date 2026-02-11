/**
 * Perle Wiki — FAQ accordion & navigation
 */

document.addEventListener('DOMContentLoaded', () => {
  const translations = {
    en: {
      title: 'Perle Labs — Help & FAQ',
      'nav.about': 'About',
      'nav.testnet': 'Testnet',
      'nav.community': 'Community',
      'nav.start': 'Start',
      'nav.wallets': 'Wallets',
      'nav.quests': 'Quests',
      'nav.faq': 'FAQ',
      'nav.troubleshooting': 'Troubleshooting',
      'btn.openApp': 'Open Perle App',
      'hero.subtitle': 'Everything you need to start contributing to AI Knowledge: guides, tips, and answers to common questions.',
      'sidebar.about': 'ℹ️ About Project',
      'sidebar.testnet': '🌐 Testnet',
      'sidebar.community': '🤝 Community',
      'sidebar.start': '🚀 Quick Start',
      'sidebar.wallets': '👛 Wallets (Phantom, Solflare)',
      'sidebar.quests': '📋 Quest Types',
      'sidebar.strategies': '💡 Strategies',
      'sidebar.faq': '❓ FAQ',
      'sidebar.troubleshooting': '🔧 Troubleshooting',
      'section.about': 'ℹ️ About Project',
       'about.desc': 'Perle Labs is a web3-powered AI platform on Solana that connects verified experts with enterprises and research teams to train and improve AI models. Professionals and domain specialists earn rewards and build onchain reputations by completing high-quality data annotation tasks.',
       'about.mission': 'Our Mission',
       'about.missionDesc': 'To deliver enterprise-grade data quality without sacrificing transparency or fairness. We empower subject-matter experts to shape the accuracy and ethics of modern AI.',
       'about.tech': 'Technology',
       'about.techDesc': 'Built on Solana for transparent, efficient infrastructure. We log every contribution onchain with immutable audit trails and distribute performance-based rewards automatically.',
       'section.testnet': '🌐 Testnet Details',
       'testnet.desc': 'Perle Labs is currently in the Alpha Testnet phase. This is an early launch stage where we test quest mechanics, point scoring, and platform stability.',
       'testnet.incentives': 'Incentives',
       'testnet.incentivesDesc': 'All Points earned during the testnet will be converted to project tokens after the Mainnet launch. Early participants get higher multipliers.',
       'testnet.point1': '<strong>Duration:</strong> Q1-Q2 2026',
       'testnet.point2': '<strong>Access:</strong> Public (open to all)',
       'testnet.point3': '<strong>Snapshot:</strong> To be announced',
       'section.community': '🤝 Community & Socials',
       'community.desc': 'Join our community and get the latest updates about Perle Labs.',
       'community.twitter': 'Twitter',
       'community.twitterDesc': 'Follow the latest news and announcements.',
       'community.twitterBtn': 'Go to Twitter →',
       'community.discord': 'Discord',
       'community.discordDesc': 'Chat with other members and get help.',
       'community.discordBtn': 'Join Discord →',
       'community.official': 'Official Pages',
       'community.officialDesc': 'Check out the official documentation and app.',
       'community.officialBtn': 'Official Site →',
       'community.docsBtn': 'Documentation →',
       'footer.credit': 'Created by <a href="https://x.com/Igor02090725577" target="_blank" rel="noopener" class="twitter-link">Blaze Reaper</a>',
      'section.start': '🚀 Quick Start',
      'start.desc': 'Perle is a platform where you can earn points by helping train AI. Your answers and annotations become part of artificial intelligence knowledge.',
      'start.step1': '<strong>Install a wallet</strong> — Phantom or Solflare for Solana',
      'start.step2': '<strong>Go to</strong> <a href="https://app.perle.xyz" target="_blank" rel="noopener">app.perle.xyz</a>',
      'start.step3': '<strong>Connect your wallet</strong> with the "Connect Wallet" button',
      'start.step4': '<strong>Choose a quest</strong> and start completing tasks',
      'start.step5': '<strong>Earn points</strong> for each completed task',
      'start.cta': 'Start now →',
      'section.wallets': '👛 Wallets: Phantom and Solflare',
      'wallets.desc': 'Perle runs on Solana. You need a wallet to store keys and confirm transactions.',
      'wallets.phantom': 'Phantom',
      'wallets.phantom.desc': 'A popular wallet with a simple interface. Available as an extension for Chrome, Brave, Firefox, Edge.',
      'wallets.solflare': 'Solflare',
      'wallets.solflare.desc': 'An alternative to Phantom. Supports browser extensions and mobile apps.',
      'wallets.installPhantom': 'How to install Phantom',
      'wallets.installPhantom.step1': 'Download the extension from <a href="https://phantom.app" target="_blank" rel="noopener">phantom.app</a>',
      'wallets.installPhantom.step2': 'Create a new wallet or import an existing one',
      'wallets.installPhantom.step3': 'Store your seed phrase in a safe place (never share it)',
      'wallets.installPhantom.step4': 'On Perle, click "Connect Wallet" and choose Phantom',
      'wallets.getSol': 'How to get SOL for fees',
      'wallets.getSol.desc': 'On Solana you need a small amount of SOL to pay transaction fees. You can buy on exchanges (Binance, Coinbase) and send to your address, or use services like <a href="https://faucet.solana.com" target="_blank" rel="noopener">faucet.solana.com</a> (for devnet — the test network).',
      'section.quests': '📋 Quest Types',
      'quests.desc': 'Perle offers different types of tasks. Each has its own reward in points.',
      'quests.type1': '<strong>AI Emotional Labeling</strong> — label emotions in text',
      'quests.type2': '<strong>Context Annotation</strong> — add context to data',
      'quests.type3': '<strong>Quality Review</strong> — review the quality of others’ labels',
      'quests.type4': '<strong>Domain Expert Verification</strong> — expert verification in specialized fields',
      'quests.rewardsDesc': 'Rewards depend on complexity and time. More complex quests give more points.',
      'section.strategies': '💡 Strategies and tips',
      'strategies.tip1': '<strong>Start with simpler quests</strong> — get used to the interface',
      'strategies.tip2': '<strong>Check quality</strong> — mistakes can lower your multiplier',
      'strategies.tip3': '<strong>Be consistent</strong> — regular activity gives a bonus to the multiplier',
      'strategies.tip4': '<strong>Tiers</strong> — Novice → Expert 1 → Expert 2 → Master. Higher tier = higher multiplier',
      'section.faq': '❓ Frequently Asked Questions (FAQ)',
      'faq.q1': 'What are Points and why are they needed?',
      'faq.a1': 'Points are Perle’s internal currency. They reflect your contribution to the platform. Over time they can be used for rewards or access to exclusive features.',
      'faq.q2': 'What is the Multiplier and how to increase it?',
      'faq.a2': 'The multiplier increases points for each completed task. It depends on your activity, work quality, and tier level. Regular questing and high quality help increase the multiplier.',
      'faq.q3': 'Do I need SOL to participate?',
      'faq.a3': 'Yes, a small amount of SOL is needed to pay Solana network fees when confirming transactions. Usually 0.01–0.1 SOL is enough.',
      'faq.q4': 'How can I check my points and history?',
      'faq.a4': 'Open Perle App and connect your wallet — the statistics will appear in your profile. There you will see points balance, rating, and history of completed quests.',
      'faq.q5': 'Is it safe to connect a wallet to Perle?',
      'faq.a5': 'Perle uses the standard Solana Wallet Adapter. Connecting only gives access to the public address for identification. Always verify you are on the official domain app.perle.xyz.',
      'faq.q6': 'What is On-chain proof?',
      'faq.a6': 'This is proof of your contribution on the Solana blockchain. Each transaction has a unique hash that can be checked on Solscan — it’s evidence of task completion.',
      'section.troubleshooting': '🔧 Troubleshooting',
      'tr.q1': 'Wallet does not connect',
      'tr.q1.a1': 'Check that Phantom or Solflare is installed',
      'tr.q1.a2': 'Refresh the page and try again',
      'tr.q1.a3': 'Make sure the extension is not blocked',
      'tr.q1.a4': 'Try another browser (Chrome, Brave are recommended)',
      'tr.q2': 'Transaction fails',
      'tr.q2.a1': 'Check SOL balance — you may not have enough for the fee',
      'tr.q2.a2': 'Try at times of lower network load',
      'tr.q2.a3': 'If you see "Blockhash expired" — try again',
      'tr.q3': 'Points do not appear after completing a quest',
      'tr.q3.a1': 'Some quests require review — wait a few minutes',
      'tr.q3.a2': 'Refresh the page',
      'tr.q3.a3': 'Make sure the quest was completed correctly (do not close the tab before confirmation)'
    },
    uk: {
      title: 'Perle Labs — Довідка та FAQ',
      'nav.about': 'Про проект',
      'nav.testnet': 'Тестнет',
      'nav.community': 'Спільнота',
      'nav.start': 'Початок',
      'nav.wallets': 'Гаманці',
      'nav.quests': 'Квести',
      'nav.faq': 'FAQ',
      'nav.troubleshooting': 'Troubleshooting',
      'btn.openApp': 'Відкрити Perle App',
      'hero.subtitle': 'Усе, що потрібно знати, щоб почати вносити свій внесок до AI Knowledge: інструкції, поради та відповіді на поширені питання.',
      'sidebar.about': 'ℹ️ Про проект',
      'sidebar.testnet': '🌐 Тестнет',
      'sidebar.community': '🤝 Спільнота',
      'sidebar.start': '🚀 Швидкий старт',
      'sidebar.wallets': '👛 Гаманці (Phantom, Solflare)',
      'sidebar.quests': '📋 Типи квестів',
      'sidebar.strategies': '💡 Стратегії',
      'sidebar.faq': '❓ FAQ',
      'sidebar.troubleshooting': '🔧 Troubleshooting',
      'section.about': 'ℹ️ Про проект',
       'about.desc': 'Perle Labs — це web3-платформа на Solana, що з’єднує перевірених експертів з компаніями для навчання AI. Професіонали та спеціалісти заробляють винагороди та будують репутацію в мережі, виконуючи завдання з розмітки даних.',
       'about.mission': 'Наша місія',
       'about.missionDesc': 'Забезпечити якість даних корпоративного рівня зі збереженням прозорості. Ми надаємо експертам можливість впливати на точність та етику сучасного штучного інтелекту.',
       'about.tech': 'Технологія',
       'about.techDesc': 'Побудовано на Solana для прозорої інфраструктури. Ми фіксуємо кожен внесок у блокчейні з незмінним аудиторським слідом та автоматично розподіляємо винагороди.',
       'section.testnet': '🌐 Деталі Тестнету',
       'testnet.desc': 'Зараз Perle Labs знаходиться у фазі Alpha Testnet. Це ранній етап запуску, де ми тестуємо механіку квестів, нарахування балів та стабільність платформи.',
       'testnet.incentives': 'Винагороди (Incentives)',
       'testnet.incentivesDesc': 'Усі бали (Points), зароблені під час тестнету, будуть конвертовані у токени проекту після виходу в Mainnet. Ранні учасники отримують вищі множники.',
       'testnet.point1': '<strong>Тривалість:</strong> Q1-Q2 2026',
       'testnet.point2': '<strong>Доступ:</strong> Public (відкрито для всіх)',
       'testnet.point3': '<strong>Snapshot:</strong> Буде оголошено додатково',
       'section.community': '🤝 Спільнота та Соціальні Мережі',
       'community.desc': 'Приєднуйся до нашої спільноти та отримуй останні оновлення про Perle Labs.',
       'community.twitter': 'Твітер',
       'community.twitterDesc': 'Слідкуй за останніми новинами та анонсами.',
       'community.twitterBtn': 'Перейти до Твітеру →',
       'community.discord': 'Discord',
       'community.discordDesc': 'Спілкуйся з іншими учасниками та отримуй допомогу.',
       'community.discordBtn': 'Приєднатися до Discord →',
       'community.official': 'Офіційні Сторінки',
       'community.officialDesc': 'Переглянь офіційну документацію та застосунок.',
       'community.officialBtn': 'Офіційний Сайт →',
       'community.docsBtn': 'Документація →',
       'footer.credit': 'Створено <a href="https://x.com/Igor02090725577" target="_blank" rel="noopener" class="twitter-link">Blaze Reaper</a>',
      'section.start': '🚀 Швидкий старт',
      'start.desc': 'Perle — це платформа, де ти можеш заробляти бали (points) за допомогу в тренуванні AI. Твої відповіді та анотації стають частиною знань штучного інтелекту.',
      'start.step1': '<strong>Встанови гаманець</strong> — Phantom або Solflare для Solana',
      'start.step2': '<strong>Перейди на</strong> <a href="https://app.perle.xyz" target="_blank" rel="noopener">app.perle.xyz</a>',
      'start.step3': '<strong>Підключ гаманець</strong> кнопкою "Connect Wallet"',
      'start.step4': '<strong>Обери квест</strong> і починай виконувати завдання',
      'start.step5': '<strong>Отримуй бали</strong> за кожне виконане завдання',
      'start.cta': 'Почати зараз →',
      'section.wallets': '👛 Гаманці: Phantom та Solflare',
      'wallets.desc': 'Perle працює на Solana. Тобі потрібен гаманець для зберігання ключів і підтвердження транзакцій.',
      'wallets.phantom': 'Phantom',
      'wallets.phantom.desc': 'Популярний гаманець з простим інтерфейсом. Доступний як розширення для Chrome, Brave, Firefox, Edge.',
      'wallets.solflare': 'Solflare',
      'wallets.solflare.desc': 'Альтернатива Phantom. Підтримує браузерні розширення та мобільні додатки.',
      'wallets.installPhantom': 'Як встановити Phantom',
      'wallets.installPhantom.step1': 'Завантаж розширення з <a href="https://phantom.app" target="_blank" rel="noopener">phantom.app</a>',
      'wallets.installPhantom.step2': 'Створи новий гаманець або імпортуй існуючий',
      'wallets.installPhantom.step3': 'Збережи seed phrase у безпечному місці (ніколи нікому не передавай)',
      'wallets.installPhantom.step4': 'На сайті Perle натисни "Connect Wallet" і вибери Phantom',
      'wallets.getSol': 'Як отримати SOL для комісій',
      'wallets.getSol.desc': 'На Solana потрібна невелика кількість SOL для оплати комісій за транзакції. Можна купити на біржах (Binance, Coinbase) і перевести на свою адресу, або використати сервіси на кшталт <a href="https://faucet.solana.com" target="_blank" rel="noopener">faucet.solana.com</a> (для devnet — тестової мережі).',
      'section.quests': '📋 Типи квестів',
      'quests.desc': 'Perle пропонує різні типи завдань. Кожне має свою винагороду в балах.',
      'quests.type1': '<strong>AI Emotional Labeling</strong> — розмітка емоцій у тексті',
      'quests.type2': '<strong>Context Annotation</strong> — додавання контексту до даних',
      'quests.type3': '<strong>Quality Review</strong> — перевірка якості позначень інших',
      'quests.type4': '<strong>Domain Expert Verification</strong> — експертна верифікація у спеціалізованих галузях',
      'quests.rewardsDesc': 'Винагороди залежать від складності та часу виконання. Більш складні квести дають більше балів.',
      'section.strategies': '💡 Стратегії та поради',
      'strategies.tip1': '<strong>Починай з простіших квестів</strong> — звикни до інтерфейсу',
      'strategies.tip2': '<strong>Перевіряй якість</strong> — помилки можуть знизити твій множник',
      'strategies.tip3': '<strong>Регулярність</strong> — постійна активність дає бонус до множника',
      'strategies.tip4': '<strong>Рівні (tiers)</strong> — Novice → Expert 1 → Expert 2 → Master. Вищий рівень = вищий множник',
      'section.faq': '❓ Часті питання (FAQ)',
      'faq.q1': 'Що таке Points і навіщо вони потрібні?',
      'faq.a1': 'Points — це внутрішня валюта Perle. Вони відображають твій внесок у платформу. Згодом вони можуть бути використані для нагород або доступу до ексклюзивних функцій.',
      'faq.q2': 'Що таке Multiplier і як його підвищити?',
      'faq.a2': 'Multiplier збільшує бали за кожне виконане завдання. Він залежить від твоєї активності, якості роботи та рівня (tier). Регулярне виконання квестів та висока якість допомагають підняти множник.',
      'faq.q3': 'Чи потрібно мати SOL для участі?',
      'faq.a3': 'Так, невелика кількість SOL потрібна для оплати комісій мережі Solana при підтвердженні транзакцій. Зазвичай достатньо 0.01–0.1 SOL.',
      'faq.q4': 'Як перевірити свої бали та історію?',
      'faq.a4': 'Зайди в Perle App, підключ гаманець — статистика відобразиться в профілі. Там ти побачиш баланс балів, рейтинг та історію виконаних квестів.',
      'faq.q5': 'Чи безпечно підключати гаманець до Perle?',
      'faq.a5': 'Perle використовує стандартний Wallet Adapter Solana. Підключення дає доступ лише до публічної адреси для ідентифікації. Завжди перевіряй, що знаходишся на офіційному домені app.perle.xyz.',
      'faq.q6': 'Що таке On-chain proof?',
      'faq.a6': 'Це підтвердження твого внеску в блокчейні Solana. Кожна транзакція має унікальний хеш, який можна перевірити на Solscan — це доказ виконання завдання.',
      'section.troubleshooting': '🔧 Troubleshooting',
      'tr.q1': 'Гаманець не підключається',
      'tr.q1.a1': 'Перевір, чи встановлено Phantom або Solflare',
      'tr.q1.a2': 'Онови сторінку і спробуй ще раз',
      'tr.q1.a3': 'Переконайся, що розширення не заблоковано',
      'tr.q1.a4': 'Спробуй інший браузер (Chrome, Brave рекомендовані)',
      'tr.q2': 'Транзакція не проходить',
      'tr.q2.a1': 'Перевір баланс SOL — може не вистачати на комісію',
      'tr.q2.a2': 'Спробуй під час меншого навантаження мережі',
      'tr.q2.a3': 'Якщо помилка "Blockhash expired" — повтори спробу',
      'tr.q3': 'Бали не з’являються після виконання квесту',
      'tr.q3.a1': 'Деякі квести потребують перевірки — зачекай кілька хвилин',
      'tr.q3.a2': 'Онови сторінку',
      'tr.q3.a3': 'Переконайся, що квест було завершено коректно (не закрив вкладку до підтвердження)'
    }
  };
  function applyLanguage(lang) {
    document.title = translations[lang]?.title || document.title;
    document.documentElement.setAttribute('lang', lang);
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const value = translations[lang]?.[key];
      if (value) el.innerHTML = value;
    });
  }
  const select = document.getElementById('lang-select');
  const saved = localStorage.getItem('lang') || 'en';
  if (select) {
    select.value = saved;
    select.addEventListener('change', (e) => {
      const lang = e.target.value;
      localStorage.setItem('lang', lang);
      applyLanguage(lang);
    });
  }
  applyLanguage(saved);
  // FAQ Accordion
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Highlight active section on scroll (sidebar)
  const sections = document.querySelectorAll('.wiki-section');
  const sidebarLinks = document.querySelectorAll('.sidebar-link');

  function updateActiveLink() {
    const scrollY = window.scrollY;
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 150;
      const height = sec.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        current = sec.getAttribute('id') || '';
      }
    });
    sidebarLinks.forEach(link => {
      const href = link.getAttribute('href') || '';
      if (href === '#' + current) {
        link.style.color = 'var(--neon-cyan)';
        link.style.background = 'var(--glass)';
      } else {
        link.style.color = '';
        link.style.background = '';
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink);
  updateActiveLink();
});

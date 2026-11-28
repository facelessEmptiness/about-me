/**
 * Всё содержимое страницы. Каждый факт взят из источника (см. GLOSSARY.md):
 * CV — Nadir-Shugai-Backend-Go-Developer.pdf (не в git), GH — публичный GitHub,
 * сессии — история Claude Code по проектам Ассоциации. Вёрстка в components/.
 */

export type Link = { label: string; href: string };

export type Project = {
  name: string;
  period?: string;
  kind: string;
  summary: string;
  stack: string[];
  /** Что сделал именно я. */
  contribution: string[];
  links: Link[];
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  points: string[];
};

export const profile = {
  name: "Надир Шугай",
  role: "Backend-разработчик (Go)",
  coreStack: ["Go", "gRPC", "PostgreSQL", "Redis", "Docker"],
  headline: "Backend-разработчик на Go. Осваиваю Next.js и продуктовую разработку с AI.",
  /** Заголовки «HTTP-ответа» на первом экране и в OG-картинке. */
  httpHeaders: [
    ["X-Role", "backend; lang=go"],
    ["X-Open-To", "remote, internship"],
    ["X-Learning", "next.js, ai-products"],
  ] as [string, string][],

  contacts: [
    { label: "Telegram", href: "https://t.me/nadirrrSh" },
    { label: "GitHub", href: "https://github.com/facelessEmptiness" },
  ] satisfies Link[],

  about: [
    "Три стажировки в IT-компаниях и дипломный проект, который работает в облаке. Пишу REST- и gRPC-сервисы на PostgreSQL и Redis, покрываю их интеграционными тестами и упаковываю в Docker.",
    "Сейчас веду реальные проекты через Claude Code, в том числе на стеке, который до этого не знал. Пишет код агент; моя работа — поставить задачу, проверить результат, найти ошибку до продакшена.",
  ],

  interests: [
    {
      title: "Backend",
      text: "Проектировать API и схемы данных так, чтобы их было легко тестировать и трудно сломать.",
    },
    {
      title: "Основы ИБ",
      text: "В проектах уже встречались JWT и RBAC в API Gateway, TLS на продакшене, ограничение частоты запросов в Redis. Хочу разобраться в безопасности системно, а не по случаю.",
    },
  ],

  mainProject: {
    name: "CareerBond",
    period: "2025 – 2026",
    kind: "Дипломный проект, команда",
    summary:
      "Платформа трудоустройства студентов: связывает студентов, работодателей и университеты Казахстана. Веб-сайт и Android-приложение, работает в облаке.",
    stack: ["Go", "gRPC", "REST", "PostgreSQL", "Redis", "Docker", "Nginx"],
    contribution: [
      "Автор около 43% коммитов команды.",
      "С нуля написал API Gateway (JWT-аутентификация, RBAC) и сервис аутентификации.",
      "Реализовал конечный автомат статусов обязательств по гранту.",
      "Интеграционные тесты на Testcontainers, gRPC-тесты через bufconn.",
      "Развернул на Oracle Cloud: весь стек в Docker, Nginx как reverse proxy, TLS от Let’s Encrypt.",
      "Push-уведомления в мобильном приложении (FCM).",
    ],
    links: [
      { label: "careerbond.app", href: "https://careerbond.app" },
      {
        label: "Код (мой форк)",
        href: "https://github.com/facelessEmptiness/Zhan028-Development-of-an-information-system-for-student-employment",
      },
    ],
  } satisfies Project,

  /** Закрытые проекты: без ссылок и внутренних деталей (docs/adr/0002). */
  aiProjects: {
    client: "Ассоциация бизнес-тренеров",
    intro:
      "Два закрытых проекта, где я отвечаю за разработку, а код пишет Claude Code. Я ставлю задачи, читаю диффы и находки ревью, проверяю исправления, веду ветки и pull request’ы, выкатываю.",
    items: [
      {
        name: "Платформа Ассоциации",
        kind: "Веб-платформа, в разработке",
        summary:
          "Цифровая площадка рынка корпоративного обучения Казахстана: каталог бизнес-тренеров, запросы компаний на обучение, отзывы с подтверждением, ежегодный рейтинг, админ-панель. Сайт на трёх языках.",
        stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "Playwright", "GitHub Actions"],
        contribution: [
          "Стек для меня новый — тем важнее проверка: 141 автотест и 28 браузерных сценариев в CI.",
          "Модель данных на 92 таблицы PostgreSQL, staging и production с миграциями и автооткатом.",
          "88 из 113 коммитов в репозитории — мои.",
        ],
        links: [],
      },
      {
        name: "Telegram-боты наставники",
        kind: "Боты в продакшене",
        summary:
          "Отвечают на вопросы предпринимателей по базе статей (RAG): ответ строится только на найденных фрагментах. Один код — два бота: бизнес-наставник и бот по благополучию; казахский, русский, английский.",
        stack: ["Python", "aiogram", "RAG", "Docker", "Prometheus", "Grafana"],
        contribution: [
          "Добавил /reminder: пользователь сам выбирает время утреннего и вечернего сообщения.",
          "Переносил изменения из тестового бота в рабочий без конфликтов и выкатывал через Portainer.",
        ],
        links: [],
      },
    ] satisfies Project[],
  },

  petProject: {
    name: "URL Shortener",
    kind: "По заданию roadmap.sh",
    summary:
      "REST API для коротких ссылок: создание, редирект и статистика переходов. Слои handler → service → repository, Redis для кэша и ограничения частоты запросов.",
    stack: ["Go", "Gin", "PostgreSQL", "Redis", "Docker Compose"],
    contribution: [],
    links: [{ label: "GitHub", href: "https://github.com/facelessEmptiness/url-shortener" }],
  } satisfies Project,

  experience: [
    {
      role: "Backend-разработчик, стажировка",
      company: "NuSa LLP",
      period: "март – май 2026",
      points: [
        "Backend CRM для компьютерного клуба на Go (Gin) и PostgreSQL по Clean Architecture: 23 модуля — бронирования, прайсинг с историей цен, инвентарь, касса, отчёты.",
        "Схема БД в 3НФ, миграции golang-migrate отдельным сервисом в Docker Compose, отчётность на агрегирующих SQL-запросах с учётом истории цен.",
      ],
    },
    {
      role: "Backend-разработчик, стажировка",
      company: "ТОО «Ghalam»",
      period: "июнь – июль 2025",
      points: [
        "Сервис поиска спутниковых снимков по региону и дате съёмки на Go и PostgreSQL: раньше снимки лежали в файловой системе без читаемых метаданных.",
      ],
    },
    {
      role: "Стажёр, проверка данных компьютерного зрения",
      company: "SERGEK GROUP",
      period: "декабрь 2024 – февраль 2025",
      points: [
        "Вручную сверил около 1000 номеров из записей транспортного потока с распознаванием системы: около 30% не совпало, отчёт ушёл в отдел компьютерного зрения.",
      ],
    },
  ] satisfies Experience[],

  education: {
    school: "Astana IT University",
    degree: "Бакалавр, «Программная инженерия»",
    period: "2023 – 2026",
  },

  languages: ["Казахский — родной", "Русский — C1", "Английский — B2"],

  skills: [
    { group: "Языки", items: ["Go", "SQL", "Bash"] },
    { group: "Backend", items: ["Gin", "REST", "gRPC", "Protocol Buffers", "микросервисы", "Clean Architecture", "JWT"] },
    { group: "Данные", items: ["PostgreSQL", "Redis", "golang-migrate"] },
    { group: "Тесты", items: ["Testcontainers", "bufconn", "Postman"] },
    { group: "Инфраструктура", items: ["Docker", "Nginx", "Linux", "Git", "Oracle Cloud", "Let’s Encrypt"] },
    { group: "AI-разработка", items: ["Claude Code", "скиллы", "ревью AI-кода"] },
  ],

  learning: [
    {
      title: "Next.js и фронтенд",
      text: "На Next.js уже работает платформа Ассоциации, но там код пишет агент. Хочу понимать фреймворк сам и писать интерфейсы так же уверенно, как API.",
    },
    {
      title: "Продуктовая разработка с AI",
      text: "Выпускать функции от идеи до продакшена, где агент пишет код, а я отвечаю за то, чтобы он был правильным.",
    },
    {
      title: "Ваш стек",
      text: "Firebase, Stripe, Trigger.dev и Vercel: хочу освоить их на реальных задачах в продукте.",
    },
  ],

  repo: "https://github.com/facelessEmptiness/about-me",
};

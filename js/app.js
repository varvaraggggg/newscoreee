"use strict";

const LOGO = '<img src="images/newscore.svg" alt="">';
const authors = [
  { name: "Мария Лисова", user: "@maria_lisova" },
  { name: "Илья Сомов", user: "@ilya_somov" },
  { name: "Лена Жарова", user: "@lena_zharova" },
  { name: "Павел Ольхов", user: "@pavel_olkhov" },
  { name: "Ника Ветрова", user: "@nika_vetrova" },
  { name: "Олег Клёнов", user: "@oleg_klenov" },
  { name: "Вера Речная", user: "@vera_rechnaya" },
  { name: "Артём Яров", user: "@artem_yarov" },
  { name: "Денис Липин", user: "@denis_lipin" },
  { name: "Инна Лескова", user: "@inna_leskova" },
];

const events = [
  {
    title: "Прорыв трубы на ул. Московской",
    priority: "🔴 срочно",
    score: 82,
    repeats: 0,
    group: { n: 1, total: 6 },
    media: "фото",
    author: 0,
    time: "14:08",
    body: "На Московской из-под асфальта идёт вода. Правая полоса залита, машины объезжают по левой. Фото сделала только что.",
    why: "Срочно: событие произошло 12 минут назад, ещё 5 человек написали об этом. К сообщению приложено свежее фото.",
  },
  {
    title: "Прорыв трубы на ул. Московской",
    priority: "🔴 срочно",
    score: 76,
    repeats: 0,
    group: { n: 2, total: 6 },
    media: "видео",
    author: 5,
    time: "14:09",
    body: "На Московской вода течёт по правой полосе.",
    why: "Срочно: о прорыве написали ещё 5 человек. К сообщению приложено видео, но в тексте мало деталей.",
  },
  {
    title: "Прорыв трубы на ул. Московской",
    priority: "🔴 срочно",
    score: 71,
    repeats: 0,
    group: { n: 3, total: 6 },
    media: "фото",
    author: 6,
    time: "14:10",
    body: "Вижу воду на дороге рядом с остановкой.",
    why: "Срочно: подтверждает событие и приложено фото. В тексте нет подробностей.",
  },
  {
    title: "Прорыв трубы на ул. Московской",
    priority: "🔴 срочно",
    score: 66,
    repeats: 0,
    group: { n: 4, total: 6 },
    media: "фото",
    author: 7,
    time: "14:15",
    body: "Вода всё ещё прибывает, движение замедлилось.",
    why: "Срочно: сообщает, что вода продолжает прибывать, и приложено фото. Это новая информация по событию.",
  },
  {
    title: "Прорыв трубы на ул. Московской",
    priority: "🔴 срочно",
    score: 52,
    repeats: 0,
    group: { n: 5, total: 6 },
    media: "только текст",
    author: 8,
    time: "14:11",
    body: "Машины объезжают затопленный участок по левой полосе.",
    why: "Срочно: описывает, как движутся машины. Только текст, без фото и видео.",
  },
  {
    title: "Прорыв трубы на ул. Московской",
    priority: "🔴 срочно",
    score: 44,
    repeats: 0,
    group: { n: 6, total: 6 },
    media: "только текст",
    author: 9,
    time: "14:13",
    body: "Подтверждаю, на Московской прорвало трубу.",
    why: "Срочно: коротко подтверждает событие. Деталей нет, только текст.",
  },
  {
    title: "ДТП на мосту",
    priority: "🔴 срочно",
    score: 90,
    repeats: 0,
    author: 1,
    time: "14:12",
    body: "На мосту столкнулись две машины. В сторону центра движение замедлилось.",
    why: "Срочно: авария на мосту, движение затруднено. Сообщение подробное и написано с места. Обстоятельства ДТП ещё проверяются.",
  },
  {
    title: "Отключение света в Арбеково",
    priority: "🟡 важно",
    score: 78,
    repeats: 0,
    author: 2,
    time: "13:55",
    body: "В нашем доме в Арбеково пропало электричество. У соседей через дорогу свет есть.",
    why: "Важно: отключение света. Пока об этом написал один человек, других подтверждений нет.",
  },
  {
    title: "Объявление о выставке",
    priority: "⚪ обычное",
    score: 88,
    repeats: 0,
    author: 3,
    time: "13:40",
    body: "В субботу в городском выставочном зале откроется выставка графики. Начало в 15:00.",
    why: "Обычное: событие запланировано заранее, подходит для афиши. Время и место указаны точно.",
  },
  {
    title: "Слух о закрытии школы",
    priority: "⚪ обычное",
    score: 22,
    repeats: 0,
    author: 4,
    time: "13:31",
    body: "В соседском чате пишут, что школу якобы закроют со следующей недели. Кто-нибудь знает подробности?",
    why: "Обычное: официального подтверждения нет, сообщение пересказывает слух. Других сообщений об этом нет.",
    check: true,
  },
];

const mediaBox = (media) =>
  !media || media === "только текст"
    ? ""
    : '<div class="photo compact">' +
      (media === "видео" ? "▶ &nbsp; Видео" : "▧ &nbsp; Фото") +
      "</div>";

const hints = {
  start: "Нажимает «Запустить», чтобы открыть чат.",
  welcome: "Знакомится с ботом и начинает подключение.",
  how: "Узнаёт, как заявки попадают в очередь и кто принимает решение.",
  connect: "Добавляет бота в чат предложки и указывает канал.",
  forward: "Присылает ссылку на свой канал.",
  connected: "Проверяет, какой канал подключился, и открывает меню.",
  home: "Смотрит сводку и выбирает раздел.",
  queue: "Просматривает заявки по приоритету и открывает нужную.",
  card: "Читает заявку и объяснение оценки, затем выбирает действие.",
  accepted: "Смотрит принятые новости.",
  declined: "Смотрит отклонённые новости.",
  passed: "Смотрит пропущенные новости.",
  author: "Смотрит, кто прислал сообщение, и пишет ему в Telegram.",
  settings: "Настраивает уведомления, правила отбора и подписку.",
  rules: "Описывает, какие новости считать срочными и важными.",
  paid: "Видит подтверждение оплаты.",
  support: "Находит, куда написать в поддержку.",
  plan: "Проверяет стоимость подписки и условия пробного периода.",
  empty: "Проверяет подсказку по доступным командам.",
};

const commands = [
  ["/start", "Запустить", "welcome"],
  ["/menu", "Главное меню", "home"],
  ["/connect", "Подключить предложку", "connect"],
  ["/queue", "Очередь", "queue"],
  ["/accepted", "Принятые", "accepted"],
  ["/declined", "Отклонённые", "declined"],
  ["/passed", "Пропущенные", "passed"],
  ["/settings", "Настройки", "settings"],
  ["/plan", "Подписка", "plan"],
  ["/support", "Поддержка", "support"],
  ["/help", "Как это работает", "how"],
];

const chat = document.querySelector("#chat");
const back = document.querySelector("#back");
const menu = document.querySelector("#menu");
const panel = document.querySelector("#commands");
const input = document.querySelector("#message");
const status = document.querySelector("#status");
let current = { screen: "start", id: 0 };
const history = [];
let connected = false;
let ready = false;
let replyTimer;
const settings = { urgent: "", important: "", alerts: true };
let ruleField = "";
const SUPPORT = "@newscore_support";
let subscribedUntil = "";

const btn = (label, action, id = 0, primary = false) =>
  '<button type="button" data-action="' +
  action +
  '" data-id="' +
  id +
  '"' +
  (primary ? ' class="primary"' : "") +
  ">" +
  label +
  "</button>";
const html = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char],
  );

function messageTime() {
  return new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
}

function bubble(content, actions = "", outgoing = false, time = messageTime()) {
  return (
    '<div class="thread' +
    (outgoing ? " out" : "") +
    '"><div class="bubble">' +
    content +
    '<span class="time">' +
    time +
    (outgoing ? ' <span class="checks" aria-label="Прочитано">✓✓</span>' : "") +
    "</span></div>" +
    (actions ? '<div class="actions">' + actions + "</div>" : "") +
    "</div>"
  );
}

function eventInfo(event) {
  const state = { taken: "✓ Взято в работу", rejected: "✕ Отклонено", skipped: "Пропущено" }[
    event.state
  ];
  const pn = event.priority.replace(/^\S+\s/, ""),
    pc = pn === "срочно" ? "u" : pn === "важно" ? "i" : "o";
  const sc = event.score < 50 ? "low" : "ok";
  return (
    '<div class="meta"><span class="pr ' +
    pc +
    '">' +
    pn[0].toUpperCase() +
    pn.slice(1) +
    '</span><span class="pr ' +
    sc +
    '">Надёжность ' +
    event.score +
    "/100</span>" +
    (event.repeats ? "ещё " + event.repeats + " похожих" : "") +
    (event.group
      ? '<span class="pr o">' + event.group.n + "/" + event.group.total + "</span>"
      : "") +
    "</div>" +
    (event.check ? '<span class="badge">Требует проверки</span>' : "") +
    (state
      ? '<div><span class="badge ' +
        (event.state === "rejected" ? "rej" : event.state === "skipped" ? "skip" : "taken") +
        '">' +
        state +
        "</span></div>"
      : "")
  );
}

function renderScreen(screen, id) {
  const event = events[id];
  switch (screen) {
    case "start":
      return bubble(
        '<div class="intro">' +
          LOGO +
          '<h2>NewScore</h2><div class="tag">Предложка с приоритетами</div><p>Собираю сообщения читателей в одну очередь, объединяю повторы одного события, показываю срочное и объясняю каждую оценку.</p></div>',
        btn("Запустить", "welcome", 0, true),
      );
    case "welcome":
      return bubble(
        "Я помогаю разбирать предложку: собираю сообщения в очередь, группирую повторы и показываю, что проверять в первую очередь. Публикуете всегда вы.",
        btn("Подключить предложку", "connect", 0, true) + btn("Как это работает", "how"),
      );
    case "how":
      return bubble(
        "<h2>Как это работает</h2><ol><li>Сообщения читателей попадают в общую очередь.</li><li>Я объединяю повторы и объясняю оценку срочности и надёжности.</li><li>Редактор проверяет материалы и решает, что публиковать.</li></ol>",
        connected ? btn("Главное меню", "home") : btn("Подключить предложку", "connect"),
      );
    case "connect":
      return bubble(
        "<h2>Подключить предложку</h2><p>Подключение занимает пару минут. Первые 14 дней бесплатно.</p><ol><li>Откройте чат предложки, куда читатели присылают новости, и добавьте в него NewScore." +
          (ready ? " ✓" : "") +
          "</li><li>Пришлите сюда ссылку на ваш канал, чтобы я знал, к какому каналу относится эта предложка.</li></ol>",
        connected
          ? btn("Предложка уже подключена", "connected")
          : ready
            ? btn("Прислать ссылку на канал", "forward", 0, true)
            : btn("Бот добавлен в чат предложки", "ready", 0, true),
      );
    case "forward":
      return bubble(
        '<h2>Ссылка на канал</h2><p>Например: <strong>t.me/novosti_penzy</strong></p><p class="meta">Можно написать и @имя канала.</p>',
        btn("Отправить t.me/novosti_penzy", "finishConnect", 0, true),
      );
    case "connected":
      return bubble(
        "<h2>Предложка подключена</h2><p>Канал «Новости Пензы» привязан к этой предложке.</p><p>Пробный период: 14 дней бесплатно.</p>",
        btn("Главное меню", "home", 0, true),
      );
    case "home": {
      const removed = events.filter((item) =>
        ["rejected", "skipped", "taken"].includes(item.state),
      ).length;
      const total = 23 - removed;
      const messageWord = new Intl.PluralRules("ru").select(total);
      const noun = { one: "сообщение", few: "сообщения", many: "сообщений", other: "сообщения" }[
        messageWord
      ];
      return bubble(
        "<h2>Новости Пензы</h2><p>В очереди " +
          total +
          " " +
          noun +
          ": " +
          events.filter((item) => item.priority.includes("срочно") && !item.state).length +
          " срочных.</p>",
        btn("Очередь", "queue", 0, true) +
          btn("Принятые", "accepted") +
          btn("Отклонённые", "declined") +
          btn("Пропущенные", "passed") +
          btn("Настройки", "settings"),
      );
    }
    case "queue": {
      const active = events
        .map((item, index) => ({ item, index }))
        .filter(({ item }) => !["rejected", "skipped", "taken"].includes(item.state));
      let groupShown = false;
      return active.length
        ? active
            .map(({ item, index }) => {
              if (item.group) {
                if (groupShown) return "";
                groupShown = true;
                const left = active.filter((entry) => entry.item.group).length;
                return bubble(
                  "<h2>" +
                    item.title +
                    "</h2>" +
                    eventInfo(Object.assign({}, item, { group: null, repeats: left - 1 })),
                  btn("Открыть", "repeatQueue", index) + btn("Пропустить", "skipGroup"),
                );
              }
              return bubble(
                "<h2>" + item.title + "</h2>" + eventInfo(item),
                btn("Открыть", "card", index) +
                  (item.state ? "" : btn("Пропустить", "skip", index)),
              );
            })
            .join("")
        : bubble("Все заявки из подборки разобраны.", btn("Главное меню", "home"));
    }
    case "repeatQueue": {
      const left = events
        .map((item, index) => ({ item, index }))
        .filter(({ item }) => item.group && !["rejected", "skipped", "taken"].includes(item.state));
      return left.length
        ? left
            .map(({ item, index }, position) =>
              bubble(
                "<h2>" +
                  item.title +
                  "</h2>" +
                  eventInfo(item) +
                  (position === 0
                    ? '<p class="meta">Сообщения об одном событии. Выше те, где больше деталей и есть фото или видео.</p>'
                    : "") +
                  mediaBox(item.media) +
                  "<p>" +
                  item.body +
                  '</p><p class="meta">' +
                  authorLink(item.author) +
                  " · " +
                  item.time +
                  "</p>",
                btn("В работу", "take", index, true) +
                  btn("Отклонить", "reject", index) +
                  btn("Подробнее", "card", index) +
                  (position === left.length - 1 ? btn("К очереди", "queue") : ""),
              ),
            )
            .join("")
        : bubble("Все сообщения об этом событии разобраны.", btn("К очереди", "queue"));
    }
    case "card": {
      const next = ["taken", "rejected"].includes(event.state)
        ? events.findIndex((item, index) => index > id && !item.state)
        : -1;
      const nextId =
        next === -1 && ["taken", "rejected"].includes(event.state)
          ? events.findIndex((item) => !item.state)
          : next;
      return bubble(
        "<h2>" +
          event.title +
          "</h2>" +
          eventInfo(event) +
          "" +
          (event.group
            ? mediaBox(event.media)
            : '<div class="photo" role="img" aria-label="Заглушка фотографии">▧ &nbsp; Фото из предложки</div>') +
          "<p>" +
          event.body +
          '</p><p class="meta">' +
          authorLink(event.author) +
          " · " +
          event.time +
          '</p><div class="why"><strong>Почему такая оценка</strong><p>' +
          event.why +
          " Оценка автоматическая, окончательное решение за вами.</p></div>",
        (!event.state || event.state === "skipped" ? btn("В работу", "take", id, true) : "") +
          (event.state !== "taken" && event.state !== "rejected"
            ? btn("Отклонить", "reject", id)
            : "") +
          (nextId === -1 ? "" : btn("Перейти к следующей новости", "card", nextId, true)) +
          (["taken", "rejected", "skipped"].includes(event.state)
            ? btn("Вернуть в очередь", "restore", id)
            : "") +
          btn("Автор: " + authors[event.author].user, "author", event.author) +
          (event.group && events.some((item) => item.group && !item.state)
            ? btn("К повторам", "repeatQueue")
            : btn("К очереди", "queue")),
      );
    }
    case "accepted":
    case "declined":
    case "passed": {
      const state = { accepted: "taken", declined: "rejected", passed: "skipped" }[screen];
      const list = events
        .map((item, index) => ({ item, index }))
        .filter(({ item }) => item.state === state);
      return (
        (list.length
          ? ""
          : bubble(
              "<h2>" +
                { taken: "Принятые", rejected: "Отклонённые", skipped: "Пропущенные" }[state] +
                '</h2><p class="meta">Здесь пока ничего нет.</p>',
              btn("Очередь", "queue", 0, true),
            )) +
        list
          .map(({ item, index }) =>
            bubble(
              "<h2>" + item.title + "</h2>" + eventInfo(item),
              (state === "skipped"
                ? btn("В работу", "take", index, true) +
                  btn("Отклонить", "reject", index) +
                  btn("Открыть", "card", index)
                : btn("Открыть", "card", index)) + btn("Вернуть в очередь", "restore", index),
            ),
          )
          .join("")
      );
    }
    case "settings":
      return bubble(
        "<h2>Настройки · Новости Пензы</h2>" +
          '<div class="srow"><span>Уведомления о срочном</span><b>' +
          (settings.alerts ? "включены" : "выключены") +
          "</b></div>" +
          '<div class="srow"><span>Правила отбора</span><b>' +
          (settings.urgent || settings.important ? "заданы" : "не заданы") +
          "</b></div>" +
          '<div class="srow"><span>Подписка</span><b>' +
          (subscribedUntil ? "активна до " + subscribedUntil : "бесплатная версия") +
          "</b></div>",
        btn("Уведомления: " + (settings.alerts ? "выключить" : "включить"), "toggleAlerts") +
          btn("Правила отбора", "rules") +
          btn("Подписка", "plan") +
          btn("Поддержка", "support") +
          btn("Главное меню", "home"),
      );
    case "rules": {
      const row = (title, key) =>
        "<p><strong>" +
        title +
        "</strong><br>" +
        (settings[key] ? html(settings[key]) : '<span class="meta">не описано</span>') +
        "</p>";
      const prompt = ruleField
        ? '<p class="why"><strong>Напишите в поле сообщения, ' +
          (ruleField === "urgent"
            ? "какие новости считать срочными"
            : "какие новости считать важными") +
          ".</strong></p>"
        : "";
      return bubble(
        '<h2>Правила отбора</h2><p>Настройка необязательна. Бот работает и без неё. Но если описать, какие новости для вашего канала срочные, а какие важные, он будет точнее расставлять метки.</p><p class="meta">Например: срочно - перекрыли дорогу или отключили свет в целом районе; важно - решения городской администрации.</p>' +
          row("Срочные новости", "urgent") +
          row("Важные новости", "important") +
          prompt,
        btn(
          settings.urgent ? "Изменить: что срочное" : "Описать, что срочное",
          "editRule",
          0,
          ruleField === "urgent",
        ) +
          btn(
            settings.important ? "Изменить: что важное" : "Описать, что важное",
            "editRule",
            1,
            ruleField === "important",
          ) +
          btn("Назад к настройкам", "settings"),
      );
    }
    case "plan":
      return subscribedUntil
        ? bubble(
            "<h2>Подписка</h2><p>Подписка активна до <strong>" +
              subscribedUntil +
              '</strong>.</p><p class="meta">500 ₽ в месяц за канал.</p>',
            btn("Настройки", "settings"),
          )
        : bubble(
            "<h2>Подписка</h2><p>Сейчас у вас <strong>бесплатная версия</strong>: пробный период, осталось 14 дней.</p><p>Платная подписка: <strong>500 ₽ в месяц</strong> за канал.</p>",
            btn("Купить подписку на месяц - 500 ₽", "invoice", 0, true) +
              btn("Назад к настройкам", "settings"),
          );
    case "invoice":
      return bubble(
        '<h2>Оплата подписки</h2><p>NewScore, подписка на 1 месяц</p><p>Канал «Новости Пензы»</p><div class="srow"><span>Способ оплаты</span><b>СБП</b></div><div class="srow"><span>Итого</span><b>500 ₽</b></div>',
        btn("Оплатить 500 ₽", "confirmPay", 0, true) + btn("Отмена", "plan"),
      );
    case "paid":
      return bubble(
        "<h2>Подписка оформлена</h2><p>Оплачено 500 ₽. Подписка активна до <strong>" +
          subscribedUntil +
          "</strong>.</p>",
        btn("Настройки", "settings") + btn("Главное меню", "home", 0, true),
      );
    case "support":
      return bubble(
        "<h2>Поддержка</h2><p>Если бот работает не так, как нужно, или нужна помощь с подключением, напишите нам в Telegram: <strong>" +
          SUPPORT +
          "</strong></p>",
        btn("Назад к настройкам", "settings"),
      );
    default:
      return bubble("<p>Выберите команду через «Меню» или введите /help.</p>");
  }
}

function closeMenu() {
  panel.hidden = true;
  menu.setAttribute("aria-expanded", "false");
}

const phone = document.querySelector(".phone");
const title = document.querySelector("header strong");
const avatar = document.querySelector(".avatar");
const replies = [
  "Я ещё на Московской. Вода по-прежнему идёт из-под асфальта, могу прислать ещё одно фото.",
  "Я ехал в сторону центра. Обе машины ещё на мосту, про пострадавших ничего не знаю.",
  "У нас света пока нет. Позвонила в аварийную службу, жду ответа.",
  "Уточнил у организаторов. Открытие в субботу в 15:00, вход свободный.",
  "Я видела это только в чате соседей. В школе пока ничего не подтвердили.",
  "Видео снимал сам на Московской. Могу прислать оригинал.",
  "Я стояла у остановки на Московской. Вода уже дошла до бордюра.",
  "Сейчас машины едут в один ряд. Снимок сделал пару минут назад.",
  "Я проезжал там сам. Левая полоса пока свободна, снять за рулём не мог.",
  "Я проходила мимо. Вода течёт прямо на дорогу, причину пока не знаю.",
];
const conversations = authors.map(() => ({ messages: [], draft: "", typing: false }));
let botDraft = "";

function authorLink(id) {
  return (
    '<button type="button" class="author-name" data-action="author" data-id="' +
    id +
    '">' +
    html(authors[id].name) +
    "</button>"
  );
}

function renderConversation(id) {
  const author = authors[id];
  const conversation = conversations[id];
  title.textContent = author.name;
  status.textContent = conversation.typing ? "печатает…" : author.user;
  avatar.textContent = author.name
    .split(" ")
    .map((part) => part[0])
    .join("");
  phone.setAttribute("aria-label", "Личный чат с автором " + author.name);
  chat.innerHTML = conversation.messages
    .map((message) => bubble(html(message.text), "", message.outgoing, message.time))
    .join("");
  chat.scrollTop = chat.scrollHeight;
}

function addMessage(id, text, outgoing) {
  const message = { text, outgoing, time: messageTime() };
  conversations[id].messages.push(message);
  if (current.screen !== "author" || current.id !== id) return;
  chat.insertAdjacentHTML("beforeend", bubble(html(text), "", outgoing, message.time));
  chat.scrollTop = chat.scrollHeight;
}

function sendToAuthor(id, value) {
  const conversation = conversations[id];
  addMessage(id, value, true);
  if (conversation.messages.length !== 1) return;
  conversation.typing = true;
  status.textContent = "печатает…";
  setTimeout(() => {
    conversation.typing = false;
    addMessage(id, replies[id], false);
    if (current.screen === "author" && current.id === id) status.textContent = authors[id].user;
  }, 1250);
}

function switchComposer(next) {
  if (current.screen === "author") {
    conversations[current.id].draft = input.value;
    input.value = botDraft;
  }
  if (next.screen === "author") {
    botDraft = input.value;
    input.value = conversations[next.id].draft;
  }
}

function draw(animate = false) {
  clearTimeout(replyTimer);
  const { screen, id, outgoing } = current;
  const personal = screen === "author";
  phone.classList.toggle("personal", personal);
  menu.hidden = personal;
  input.setAttribute("aria-label", personal ? "Сообщение автору" : "Сообщение или команда");
  back.disabled = history.length === 0;
  input.placeholder =
    screen === "rules" && ruleField
      ? ruleField === "urgent"
        ? "Что считать срочным"
        : "Что считать важным"
      : "Сообщение";
  if (personal) {
    renderConversation(id);
    return;
  }
  title.textContent = "NewScore";
  avatar.innerHTML = LOGO;
  phone.setAttribute("aria-label", "Чат с ботом NewScore");
  const userBubble = outgoing ? bubble(html(outgoing), "", true) : "";
  const showReply = () => {
    status.textContent = "бот";
    chat.innerHTML = userBubble + renderScreen(screen, id);
    chat.scrollTop = current.scrollTop || 0;
  };
  if (!animate) {
    showReply();
    return;
  }
  status.textContent = "печатает…";
  chat.innerHTML = userBubble + bubble('<span class="dots">NewScore печатает…</span>');
  chat.scrollTop = 0;
  replyTimer = setTimeout(showReply, 290);
}

function go(screen, id = 0, outgoing = "", replace = false) {
  switchComposer({ screen, id });
  if (!replace)
    history.push(screen === "author" ? { ...current, scrollTop: chat.scrollTop } : current);
  current = { screen, id, outgoing };
  closeMenu();
  draw(true);
}

function dispatch(action, id, label) {
  const redirect = ["home", "queue", "accepted", "declined", "passed", "settings", "rules"];
  if (!connected && redirect.includes(action)) {
    go("connect", 0, label);
    return;
  }
  switch (action) {
    case "ready":
      ready = true;
      go("connect", 0, label, true);
      break;
    case "finishConnect":
      connected = true;
      go("connected", 0, label.replace(/^Отправить /, ""));
      break;
    case "take":
    case "reject":
    case "skip":
      events[id].state = { take: "taken", reject: "rejected", skip: "skipped" }[action];
      go(action === "skip" ? "queue" : "card", id, label, true);
      break;
    case "skipGroup":
      events.forEach((item) => {
        if (item.group && !item.state) item.state = "skipped";
      });
      go("queue", 0, label, true);
      break;
    case "restore":
      events[id].state = undefined;
      go("card", id, label, true);
      break;
    case "toggleAlerts":
      settings.alerts = !settings.alerts;
      go("settings", 0, label, true);
      break;
    case "rules":
      ruleField = "";
      go("rules", 0, label);
      break;
    case "editRule":
      ruleField = id === 0 ? "urgent" : "important";
      go("rules", 0, label, true);
      break;
    case "confirmPay": {
      const d = new Date();
      d.setMonth(d.getMonth() + 1);
      subscribedUntil = d
        .toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" })
        .replace(" г.", "");
      go("paid", 0, label);
      break;
    }
    default:
      go(action, id, label);
  }
}

document.querySelector("aside").addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (button) dispatch(button.dataset.action, Number(button.dataset.id), button.textContent);
});
document.querySelector(".phone").addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (button) dispatch(button.dataset.action, Number(button.dataset.id), button.textContent);
});

chat.addEventListener("change", (event) => {
  const field = event.target;
  if (field.dataset.setting)
    settings[field.dataset.setting] = field.type === "checkbox" ? field.checked : field.value;
});
chat.addEventListener("input", (event) => {});

panel.innerHTML =
  btn("Запустить", "welcome").replace("<button", '<button class="only-mobile"') +
  btn("Очередь", "queue", 0, true) +
  commands
    .filter(
      ([command]) =>
        !["/start", "/menu", "/connect", "/queue", "/plan", "/support", "/help"].includes(command),
    )
    .map(([command, label, screen]) => btn(label, screen))
    .join("");
menu.addEventListener("click", () => {
  panel.hidden = !panel.hidden;
  menu.setAttribute("aria-expanded", String(!panel.hidden));
});
back.addEventListener("click", () => {
  if (!history.length) return;
  const previous = history.pop();
  switchComposer(previous);
  current = previous;
  closeMenu();
  draw();
});
function sendMessage() {
  const value = input.value.trim();
  if (!value) {
    input.focus();
    return;
  }
  input.value = "";
  if (current.screen === "author") {
    sendToAuthor(current.id, value);
    input.focus();
    return;
  }
  const match = commands.find(([command]) => command === value.toLowerCase());
  if (match) dispatch(match[2], 0, value);
  else if (["connect", "forward"].includes(current.screen) && /t\.me\/|^@/.test(value)) {
    dispatch("finishConnect", 0, value);
  } else if (current.screen === "rules" && ruleField && !value.startsWith("/")) {
    settings[ruleField] = value;
    ruleField = "";
    go("rules", 0, value);
  } else go("empty", 0, value);
}
document.querySelector("#compose").addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage();
});
document.querySelector("#send").addEventListener("click", sendMessage);
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    sendMessage();
  }
});
draw();

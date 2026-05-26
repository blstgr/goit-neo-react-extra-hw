# Книга контактів

Фінальна версія додаткової домашньої роботи з теми «Робота з користувачами».
Застосунок створено на Vite та React і працює з приватною колекцією контактів
через бекенд [connections-api.goit.global](https://connections-api.goit.global/).

## Посилання для здачі

- Вихідні файли:
  [https://github.com/blstgr/goit-neo-react-extra-hw](https://github.com/blstgr/goit-neo-react-extra-hw)
- Робоча сторінка:
  [https://goit-neo-react-extra-hw-nine.vercel.app](https://goit-neo-react-extra-hw-nine.vercel.app)

## Можливості

- реєстрація, логін, логаут і відновлення користувача за JWT;
- збереження токена у `localStorage` через `redux-persist`;
- приватний маршрут `/contacts`;
- отримання, додавання, видалення та редагування контактів;
- очищення контактів у Redux після виходу з акаунта;
- пошук контактів за іменем і номером телефону;
- підтвердження видалення у модальному вікні;
- повідомлення про успішні та помилкові операції через `react-hot-toast`;
- стилізація компонентів і сторінок через CSS-модулі.

## Технології

- React
- Vite
- Redux Toolkit
- React Redux
- Redux Persist
- React Router DOM
- Formik
- Yup
- Axios
- React Hot Toast
- CSS Modules

## Маршрути

- `/` — домашня сторінка;
- `/register` — реєстрація нового користувача;
- `/login` — вхід існуючого користувача;
- `/contacts` — приватна сторінка контактів.

## Запуск локально

```bash
npm install
npm run dev
```

## Перевірка

```bash
npm run lint
npm run build
```

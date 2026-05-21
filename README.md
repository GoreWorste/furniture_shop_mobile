# МебельСервис — Expo (Android / iOS)

Мобильное приложение на **React Native + Expo Router**. Подключается к тому же API, что и сайт FurnitureService.

## Требования

**Node.js ≥ 20.19** (Expo 54 / Metro не работают на Node 18).

```bash
# если установлен nvm:
cd mobile
nvm use    # читает .nvmrc → Node 20
node -v    # должно быть v20.x или v22.x
```

## Быстрый старт

```bash
cd mobile
nvm use
cp .env.example .env
# Отредактируйте EXPO_PUBLIC_API_URL — IP ПК в Wi‑Fi, не 127.0.0.1

npm install
npm start
```

Если падает с `ETIMEDOUT` / `TypeError: terminated` — Expo не достучался до интернета (VPN, файрвол). Запуск **без сети**:

```bash
EXPO_OFFLINE=1 npx expo start --port 8082
```

Порт **8081** у вас занят Docker (Adminer) — используйте **8082** (`npm start` уже так настроен).

Дальше:
- **a** — открыть на Android-эмуляторе  
- **Expo Go** на телефоне — отсканировать QR (телефон и ПК в одной сети)

## URL API

| Среда | EXPO_PUBLIC_API_URL |
|--------|---------------------|
| Эмулятор Android | `http://10.0.2.2:3001/api` |
| Телефон (Wi‑Fi) | `http://192.168.x.x:3001/api` |
| Продакшн | `https://ваш-сервер.ru/api` |

Бэкенд должен слушать `0.0.0.0:3001`.

## Сборка APK (EAS)

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build -p android --profile preview
```

Или локально: `npx expo run:android` (нужен Android Studio).

## Роли

| Роль | Вкладки |
|------|---------|
| Клиент | Мои заказы, Профиль |
| Мастер | Заказы (статистика + фильтры), Склад, меню → История |
| Админ | Дашборд, Заказы, Люди, Склад, меню → История |

## Старый Kivy-клиент

Python/KivyMD в корне репозитория (`main.py`) — устаревший вариант. Для телефона используйте **этот Expo-проект**.

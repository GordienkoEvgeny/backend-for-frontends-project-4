[![CI](https://github.com/GordienkoEvgeny/backend-for-frontends-project-4/actions/workflows/ci.yml/badge.svg)](https://github.com/GordienkoEvgeny/backend-for-frontends-project-4/actions/workflows/ci.yml)
[![hexlet-check](https://github.com/GordienkoEvgeny/backend-for-frontends-project-4/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/GordienkoEvgeny/backend-for-frontends-project-4/actions)

# Загрузчик страниц (JS)

На базовом уровне научитесь работать с асинхронным кодом в JavaScript, писать тесты на Mock / Stub, работать с ошибками и исключениями, DOM, promises, async / await, работать с HTTP.

Учебный проект Хекслета: https://ru.hexlet.io/programs/backend-for-frontends
Как это должно работать: https://asciinema.org/a/dVKok25V5xW2SkjMF4LE8fZOw

## Стек

- JavaScript

## Установка

1. Клонируйте репозиторий и перейдите в папку проекта:

```bash
git clone https://github.com/GordienkoEvgeny/backend-for-frontends-project-4.git
cd backend-for-frontends-project-4
```

2. Установите зависимости:
   ```bash
   npm install
   ```
3. Сделайте пакет доступным глобально:
   ```bash
   npm link
   ```

## Использование

- Вывод справки: `page-loader --help`
- Скачивание страницы: `page-loader https://ru.hexlet.io/courses`
- С указанием директории: `page-loader --output /var/tmp https://ru.hexlet.io/courses`
- С отладкой: `DEBUG=page-loader,axios page-loader https://ru.hexlet.io/courses`

* [Запись прогресса загрузки](https://asciinema.org/a/tZeL2O1FugAkxS0D)
* [Запись обработки ошибок](https://asciinema.org/a/xPEJZOYspdW5HcpJ)
* [Запись логирования](https://asciinema.org/a/3jCrVbfS6ZfdDj77)
* [Запись работы утилиты](https://asciinema.org/a/d1ItvTJsVUn0F2bB)

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.

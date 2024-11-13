# Тестовое задание для QA инженера SIMA-LAND.RU
123456
Полезные ссылки:

- [Ссылка на sima-land.ru](https://sima-land.ru/);
- [API документация](https://www.sima-land.ru/api/v3/help/);
- [Playwright документация](https://playwright.dev/)

Результаты выполнения всех заданий необходимо написать в Google-таблицу. Для проверки кандидат предоставляет ссылку на эту таблицу.

## Задание №1 Знание SQL запросов.

1. Перейти в открытую песочницу [SQL-Academy](https://sql-academy.org/ru/sandbox);
2. Проверить, что открыта база "Air travels";
3. С помощью запросов к базе вывести на экран:

- Всю информацию обо всех авиакомпаниях;
- Всю информацию о только одном любом пассажире;
- Места и ID пассажиров, летевших рейсом 1123;
- ID рейса из Лондона в Париж;
- ID рейсов, которыми летал Kevin Costner.

В google-таблицу записать запрос для каждого пункта

## Задание №2 Создание тест-кейсов.

1. Зайти на страницу [rabota.sima-land.ru/QAtest](https://rabota.sima-land.ru/QAtest);
2. Написать 10 тест-кейсов с позитивными и 10 тест-кейсов с негативными сценариями работы функционала страницы;

## Задание №3 Bug-report.

Сравнить страницу [rabota.sima-land.ru/QAtest](https://rabota.sima-land.ru/QAtest) с [макетом](https://www.figma.com/file/njSHQX3lBiEXvTVLQTssah/%D0%A2%D0%B5%D1%81%D1%82%D0%BE%D0%B2%D0%BE%D0%B5-%D0%B7%D0%B0%D0%B4%D0%B0%D0%BD%D0%B8%D0%B5-QA?node-id=79%3A3879).
Написать bug-reports в свободной форме на баги, которые удастся найти на странице.  

## Задание №4 Написание сценария для автотеста на Playwright

Ссылка на документацию Playwright есть в разделе "Полезные ссылки".

**Шаги автотеста:**
- Перейти на главную [www.sima-land.ru](https://www.sima-land.ru/)
- В хедере нажать на кнопку "Войти"
- Ввести логин: `qa_test@test.ru`
- Ввести пароль: `qa_test`
- Нажать кнопку "Войти"
- Проверить, что авторизация прошла успешно

Разместить код на [GitHub](https://github.com/)

Пример [кода](https://github.com/Kravetstema/test-task-for-qa-engineer/blob/main/src/tests/example.test.ts)

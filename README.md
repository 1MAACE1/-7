Лабораторная работа №7. jQuery – сравнительный анализ

Задача A: Манипуляция DOM и события (вкладки):

![alt text](TaskA1.png)
![alt text](TaskA2.png)
![alt text](TaskA3.png)

Задача B: Анимация: плавная прокрутка к якорю:

![alt text](TaskB1.png)

Задача C: AJAX запросы и загрузка данных:

![alt text](TaskC1.png)
![alt text](TaskC2.png)

Задача D: экосистема jQuery UI:

![alt text](TaskD1.png)

1. Какие jQuery-функции использовались?

В проекте были применены следующие функции библиотеки jQuery и jQuery UI:

 jQuery

- $(document).ready(...)
Проверка загрузки DOM и готовности jQuery.
Использовано в начале файла script.js.

- $('.tab-btn').on('click', ...)
Обработчик клика на кнопках вкладок (в комментариях к коду).

- $('.tab-btn').removeClass('active')

- $('.tab-content').removeClass('active')

- $(this).addClass('active')
Работа с классами в реализации вкладок.

- $.get('https://api.quotable.io/random
', callback)
AJAX-запрос за случайной цитатой (jQuery-версия в комментариях).

jQuery UI

- $('#draggable').draggable()
Быстро добавляет поддержку drag-and-drop.

- $('#datepicker').datepicker()
Превращает обычный input в календарь.



2. Что показалось быстрее / проще — jQuery или чистый JS?

jQuery проще в задачах:

- Быстрое вмешательство в DOM
$('.tab-btn').removeClass('active') ощутимо короче, чем
buttons.forEach(btn => btn.classList.remove('active')).

- Анимации (плавная прокрутка)
$('html, body').animate({ scrollTop: target.offset().top }, 500);

- AJAX без boilerplate
$.get(url, callback)

Vanilla JS проще в задачах:

- Современные API встроены в браузер
querySelectorAll, classList, scrollIntoView({behavior:'smooth'}) — уже стандартизированы.

- Нет лишней зависимости
Не нужно подключать библиотеку, сайт загружается быстрее.

- Читаемость и “нативность” кода
Современный JavaScript предсказуем, улучшен и унифицирован браузерами.



3. Что из этого вы бы оставили, если писали современный сайт?

Использовать чистый JavaScript:

- Переключение вкладок
- Плавная прокрутка
- AJAX через fetch
- Работа с классами, DOM и событиями

Но оставить jQuery UI (или аналог), если нужны:

- drag-and-drop компоненты,
- datepicker/календарь,
- сложные виджеты с готовой функциональностью.

$(document).ready(function() {
 // Это выполнится, когда страница будет готова
 console.log('jQuery готов к работе!');
 // Можете даже добавить что-то видимое:
 $('body').css('background-color', '#f9f9f9');
});
/*
$(function() {
    $(".tab-btn").on("click", function() {

        // 1. Удаляем active у всех кнопок и контента
        $(".tab-btn").removeClass("active");
        $(".tab-content").removeClass("active");

        // 2. Добавляем active нажатой кнопке
        $(this).addClass("active");

        // 3. Получаем ID вкладки из data-tab
        const tabId = $(this).data("tab"); // например "tab-1"

        // 4. Находим соответствующий .tab-content и активируем его
        $("#" + tabId).addClass("active");
    });
});
*/
document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".tab-btn");
    const contents = document.querySelectorAll(".tab-content");

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {

            // 1. Удаляем active у всех кнопок и контента
            buttons.forEach(b => b.classList.remove("active"));
            contents.forEach(c => c.classList.remove("active"));

            // 2. Добавляем active нажатой кнопке
            btn.classList.add("active");

            // 3. Берём значение data-tab, например "tab-1"
            const tabId = btn.dataset.tab;

            // 4. Находим div с соответствующим ID и добавляем ему active
            document.getElementById(tabId).classList.add("active");
        });
    });
});



/*$(document).ready(function () {
  $('a[href^="#"]').on('click', function (e) {
    e.preventDefault(); // отмена стандартного перехода

    const targetId = $(this).attr('href'); // например "#section1"
    const target = $(targetId);

    if (target.length) {
      $('html, body').animate(
        {
          scrollTop: target.offset().top
        },
        500 // длительность анимации в мс
      );
    }
  });
});*/

 document.addEventListener('DOMContentLoaded', function () { 
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault(); // блокируем стандартный переход

      const targetId = this.getAttribute('href'); // например "#section1"
      const target = document.querySelector(targetId);

      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});

/*$(document).ready(function () {
  $('#loadQuote').on('click', function () {

    $.get('https://api.quotable.io/random', function (data) {
      // Вставляем текст цитаты
      $('blockquote p').text(data.content);

      // Вставляем автора
      $('blockquote cite').text(data.author);
    });

  });
});
 */


document.addEventListener('DOMContentLoaded', function () {
  const loadBtn = document.getElementById('loadQuote');

  loadBtn.addEventListener('click', function () {

    fetch('http://api.quotable.io/random')
      .then(response => response.json())
      .then(data => {
        // Вставляем текст цитаты
        document.querySelector('blockquote p').textContent = data.content;

        // Вставляем автора
        document.querySelector('blockquote cite').textContent = data.author;
      })
      .catch(err => {
        console.error('Ошибка загрузки цитаты:', err);
      });

  });
});

$(function() {
    $("#draggable").draggable();
    $("#datepicker").datepicker();
});






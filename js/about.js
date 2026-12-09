// Загружаем файл с данными об авторе и программе.
fetch("./data/about.json")

    // Превращаем ответ сервера в объект JavaScript.
    .then(response => response.json())

    // Выводим данные в пустые блоки страницы.
    .then(data => {
        document.getElementById("program").innerHTML = `
            <h3>${data.program.name}</h3>
            <p>${data.program.description}</p>
            <a class="text-link" href="${data.program.url}">
                Сайт образовательной программы
            </a>
        `;

        document.getElementById("student").innerHTML = `
            <img src="${data.student.photo}"
                 class="person-photo"
                 alt="Фотография студента">

            <div class="person-info">
                <h3>${data.student.name}</h3>
                <p>${data.student.email}</p>
                <a class="text-link" href="${data.student.task1_url}">
                    Контрольная работа № 1
                </a>
                <a class="text-link" href="${data.student.task2_url}">
                    Контрольная работа № 2
                </a>
            </div>
        `;

        document.getElementById("supervisor").innerHTML = `
            <img src="${data.supervisor.photo}"
                 class="person-photo"
                 alt="Фотография руководителя">

            <div class="person-info">
                <h3>${data.supervisor.name}</h3>
                <p>${data.supervisor.email}</p>
                <a class="text-link" href="${data.supervisor.url}">
                    Страница руководителя
                </a>
            </div>
        `;

        document.getElementById("manager").innerHTML = `
            <img src="${data.manager.photo}"
                 class="person-photo"
                 alt="Фотография менеджера">

            <div class="person-info">
                <h3>${data.manager.name}</h3>
                <p>${data.manager.email}</p>
                <a class="text-link" href="${data.manager.url}">
                    Страница менеджера
                </a>
            </div>
        `;
    })

    // Показываем сообщение, если файл не загрузился.
    .catch(error => {
        console.log(error);

        document.getElementById("program").innerHTML =
            "<p>Не удалось загрузить данные.</p>";

        document.getElementById("student").innerHTML =
            "<p>Не удалось загрузить данные.</p>";

        document.getElementById("supervisor").innerHTML =
            "<p>Не удалось загрузить данные.</p>";

        document.getElementById("manager").innerHTML =
            "<p>Не удалось загрузить данные.</p>";
    });

// Загружаем файл с данными о районах.
fetch("./data/districts.json")

    // Превращаем ответ сервера в данные JavaScript.
    .then(response => response.json())

    // Работаем с полученным массивом районов.
    .then(data => {

        // Находим пустой список на странице.
        const districtList = document.getElementById("district-list");

        // Для каждого района создаём одну HTML-карточку.
        districtList.innerHTML = data.map(district => `
            <li class="district-card">
                <img src="${district.image}"
                     alt="${district.name}">

                <div class="district-card__body">
                    <p class="eyebrow">${district.okrug}</p>
                    <h2>${district.name}</h2>
                    <p>${district.description}</p>

                    <dl class="district-details">
                        <div>
                            <dt>Что посмотреть</dt>
                            <dd>${district.highlight}</dd>
                        </div>
                        <div>
                            <dt>Ближайшее метро</dt>
                            <dd>${district.metro}</dd>
                        </div>
                    </dl>

                    <a class="button" href="./review.html">
                        Оценить район
                    </a>
                </div>
            </li>
        `).join("");
    })

    // Показываем сообщение, если файл не загрузился.
    .catch(error => {
        console.log(error);

        document.getElementById("district-list").innerHTML = `
            <li class="error-message">
                Данные не загрузились. Запустите сайт через локальный сервер.
            </li>
        `;
    });

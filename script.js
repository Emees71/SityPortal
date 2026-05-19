/* =====================================
   ГОРОДСКОЙ ПОРТАЛ
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       ТЕКУЩИЙ ПОЛЬЗОВАТЕЛЬ
    ===================================== */

    const currentUser =
        JSON.parse(
            localStorage.getItem("currentUser")
        );


    /* =====================================
       РЕГИСТРАЦИЯ
    ===================================== */

    const registerForm =
        document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener(
            "submit",
            (e) => {

                e.preventDefault();

                const fullName =
                    document.getElementById("fullName").value;

                const email =
                    document.getElementById("registerEmail").value;

                const password =
                    document.getElementById("registerPassword").value;

                const role =
                    email === "admin@cityportal.ru"
                        ? "admin"
                        : "citizen";

                const user = {

                    fullName,
                    email,
                    password,
                    role
                };

                const users =
                    JSON.parse(
                        localStorage.getItem("users")
                    ) || [];

                users.push(user);

                localStorage.setItem(
                    "users",
                    JSON.stringify(users)
                );

                alert(
                    "Регистрация успешна"
                );

                window.location.href =
                    "login.html";
            }
        );
    }


    /* =====================================
       ВХОД
    ===================================== */

    const loginForm =
        document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener(
            "submit",
            (e) => {

                e.preventDefault();

                const email =
                    document.getElementById("loginEmail").value;

                const password =
                    document.getElementById("loginPassword").value;

                const users =
                    JSON.parse(
                        localStorage.getItem("users")
                    ) || [];

                const foundUser =
                    users.find(
                        user =>
                            user.email === email &&
                            user.password === password
                    );

                if (foundUser) {

                    localStorage.setItem(
                        "currentUser",
                        JSON.stringify(foundUser)
                    );

                    window.location.href =
                        "index.html";

                } else {

                    alert(
                        "Неверный логин или пароль"
                    );
                }
            }
        );
    }


    /* =====================================
       HEADER AUTH
    ===================================== */

    const authButtons =
        document.getElementById("authButtons");

    if (authButtons && currentUser) {

        authButtons.innerHTML = `

            <div class="profile-menu">

                <a
                    href="profile.html"
                    class="profile-icon"
                >
                    👤
                </a>

                <button
                    class="logout-btn"
                    id="headerLogoutBtn"
                >
                    Выйти
                </button>

            </div>
        `;

        const headerLogoutBtn =
            document.getElementById(
                "headerLogoutBtn"
            );

        if (headerLogoutBtn) {

            headerLogoutBtn.addEventListener(
                "click",
                () => {

                    localStorage.removeItem(
                        "currentUser"
                    );

                    window.location.href =
                        "index.html";
                }
            );
        }
    }


    /* =====================================
       ПРОФИЛЬ
    ===================================== */

    const profileInfo =
        document.getElementById("profileInfo");

    if (profileInfo) {

        if (!currentUser) {

            window.location.href =
                "login.html";

            return;
        }

        profileInfo.innerHTML = `

            <p>
                <b>ФИО:</b>
                ${currentUser.fullName}
            </p>

            <br>

            <p>
                <b>Email:</b>
                ${currentUser.email}
            </p>

            <br>

            <p>
                <b>Роль:</b>
                ${currentUser.role}
            </p>
        `;
    }


    /* =====================================
       БЛОК СОЗДАНИЯ ОБРАЩЕНИЯ
    ===================================== */

    const appealCreateBlock =
        document.getElementById(
            "appealCreateBlock"
        );

    if (appealCreateBlock) {

        if (currentUser) {

            appealCreateBlock.innerHTML = `

                <div class="create-appeal-card">

                    <h2>
                        Создать обращение
                    </h2>

                    <form id="appealForm">

                        <input
                            type="text"
                            id="name"
                            placeholder="Тема обращения"
                            required
                        >

                        <input
                            type="text"
                            value="${currentUser.fullName}"
                            readonly
                        >

                        <input
                            type="email"
                            value="${currentUser.email}"
                            readonly
                        >

                        <textarea
                            id="message"
                            placeholder="Текст обращения"
                            required
                        ></textarea>

                        <button type="submit">
                            Отправить обращение
                        </button>

                    </form>

                </div>
            `;

        } else {

            appealCreateBlock.innerHTML = `

                <div class="guest-warning big-warning">

                    Только авторизованные
                    пользователи могут
                    создавать обращения

                </div>
            `;
        }
    }


    /* =====================================
       СОЗДАНИЕ ОБРАЩЕНИЯ
    ===================================== */

    document.addEventListener(
        "submit",
        (e) => {

            if (
                e.target &&
                e.target.id === "appealForm"
            ) {

                e.preventDefault();

                const appeal = {

                    title:
                        document.getElementById("name").value,

                    email:
                        currentUser.email,

                    description:
                        document.getElementById("message").value,

                    messages: [

                        {
                            author:
                                currentUser.fullName,

                            text:
                                document.getElementById("message").value
                        }
                    ]
                };

                const appeals =
                    JSON.parse(
                        localStorage.getItem("appeals")
                    ) || [];

                appeals.push(appeal);

                localStorage.setItem(
                    "appeals",
                    JSON.stringify(appeals)
                );

                alert(
                    "Обращение отправлено"
                );

                location.reload();
            }
        }
    );


    /* =====================================
       ТАБЛИЦА ОБРАЩЕНИЙ
    ===================================== */

    const appealsTableBody =
        document.getElementById(
            "appealsTableBody"
        );

    if (appealsTableBody) {

        const appeals =
            JSON.parse(
                localStorage.getItem("appeals")
            ) || [];

        appealsTableBody.innerHTML = "";

        appeals.forEach(
            (appeal, index) => {

                let messagesHTML = "";

                if (appeal.messages) {

                    appeal.messages.forEach(
                        message => {

                            messagesHTML += `

                                <div class="chat-message">

                                    <b>
                                        ${message.author}:
                                    </b>

                                    <p>
                                        ${message.text}
                                    </p>

                                </div>
                            `;
                        }
                    );
                }

                const row = `

                    <tr>

                        <td>
                            ${index + 1}
                        </td>

                        <td>
                            ${appeal.title}
                        </td>

                        <td>
                            ${appeal.email}
                        </td>

                        <td>

                            <div class="chat-history">

                                ${messagesHTML}

                            </div>

                            ${currentUser ? `

                                <textarea
                                    class="answer-input"
                                    id="answer-${index}"
                                    placeholder="Написать сообщение..."
                                ></textarea>

                                <button
                                    class="answer-btn"
                                    data-index="${index}"
                                >
                                    Отправить
                                </button>

                            ` : `

                                <p class="guest-warning">
                                    Войдите в аккаунт,
                                    чтобы отвечать
                                    на обращения
                                </p>

                            `}

                        </td>

                    </tr>
                `;

                appealsTableBody.innerHTML += row;
            }
        );


        /* =====================================
           ОТПРАВКА СООБЩЕНИЙ
        ===================================== */

        const answerButtons =
            document.querySelectorAll(
                ".answer-btn"
            );

        answerButtons.forEach(
            button => {

                button.addEventListener(
                    "click",
                    () => {

                        const index =
                            button.dataset.index;

                        const appeals =
                            JSON.parse(
                                localStorage.getItem(
                                    "appeals"
                                )
                            ) || [];

                        const answerInput =
                            document.getElementById(
                                `answer-${index}`
                            );

                        if (
                            !answerInput.value.trim()
                        ) {

                            return;
                        }

                        if (
                            !appeals[index].messages
                        ) {

                            appeals[index].messages = [];
                        }

                        appeals[index].messages.push({

                            author:
                                currentUser.fullName,

                            text:
                                answerInput.value
                        });

                        localStorage.setItem(
                            "appeals",
                            JSON.stringify(appeals)
                        );

                        alert(
                            "Сообщение отправлено"
                        );

                        location.reload();
                    }
                );
            }
        );
    }

});
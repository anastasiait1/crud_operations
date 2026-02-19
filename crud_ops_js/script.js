const usersContainer = document.querySelector("#users-container");
const createUserBtn = document.querySelector("#btn-create");
const editUserBtn = document.querySelector("#btn-edit");
const removeUserBtn = document.querySelector("#btn-remove");
const MOCK_API_URL = "https://699348458f29113acd409072.mockapi.io/users";

let users = [];

createUserBtn.addEventListener("click", () => createUserAsync());
editUserBtn.addEventListener("click", () => editUserAsync());
removeUserBtn.addEventListener("click", () => removeUserAsync());

//-------------отрисовка пользователей
const renderUsers = () => {
  usersContainer.innerHTML = "";
  users.forEach((user) => {
    const userWrapper = document.createElement("section");
    const userName = document.createElement("h3");
    const userCity = document.createElement("p");
    const userAvatar = document.createElement("img");

    userName.textContent = `Name: ${user.name}`;
    userCity.textContent = `City: ${user.city}`;
    userAvatar.src = user.avatar;

    userWrapper.append(userName, userCity, userAvatar);
    usersContainer.append(userWrapper);
  });
};

//---------создание нового пользователя (create из crud)-----------
const createUserAsync = async () => {
  try {
    const response = await fetch(MOCK_API_URL, {
      method: "POST",
      body: JSON.stringify({
        name: "Dmitry",
        city: "Minsk",
        avatar:
          "https://img.freepik.com/free-photo/black-cat-crossing-neon-city-street_23-2152005296.jpg?semt=ais_hybrid&w=740&q=80",
      }),
      headers: { "Content-type": "application/json" },
    });
    const newCreatedUser = await response.json();
    users.push(newCreatedUser);
    renderUsers();

    console.log("новый пользователь успешно создан");
  } catch (error) {
    console.error("ошибка при создании нового пользователя", error.message);
  }
};

//---------получение всех пользователей (read из crud)-----------
const getUsersAsync = async () => {
  try {
    console.log("process start");
    const response = await fetch(MOCK_API_URL);
    users = await response.json();

    renderUsers();
  } catch (error) {
    console.error("catched error", error.message);
  } finally {
    console.log("process finish");
  }
};

getUsersAsync();

//---------изменение существующего пользователя (update из crud)-----------
const editUserAsync = async () => {
  try {
    const ID = "1"; //в реальности значение всегда динамичное

    const response = await fetch(`${MOCK_API_URL}/${ID}`, {
      method: "PUT",
      body: JSON.stringify({
        name: "Olga",
        city: "Grodno",
        avatar:
          "https://i.pinimg.com/originals/24/ac/ef/24acef8b3a6a45d7239480bcc4ff0193.jpg",
      }),
      headers: { "Content-type": "application/json" },
    });
    const editedUser = await response.json();
    users = users.map((user) => {
      if (user.id === editedUser.id) {
        return editedUser;
      }
      return user;
    });
    renderUsers();

    console.log("пользователь успешно отредактирован");
  } catch (error) {
    console.error("ошибка при редактировании пользователя", error.message);
  }
};

//---------удаление существующего пользователя (update из crud)-----------
const removeUserAsync = async () => {
  try {
    const ID = "2"; //в реальности значение всегда динамичное

    const response = await fetch(`${MOCK_API_URL}/${ID}`, {
      method: "DELETE",
    });

    if (response.status === 404) {
      throw new Error(`id ${ID} не валидный`);
    }

    const deletedUser = await response.json();
    users = users.filter((user) => user.id !== deletedUser.id);
    renderUsers();

    console.log("пользователь успешно удален");
  } catch (error) {
    console.error("ошибка при удалении пользователя", error.message);
  }
};

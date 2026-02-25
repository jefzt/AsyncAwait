const user = { id: 1, name: "Juan" };

const tasks = [
  { userId: 1, title: "Estudiar JavaScript" },
  { userId: 1, title: "Hacer ejercicios de Promesas" }
];

function getUser() {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      const error = false;

      if (error) {
        reject("No se pudo obtener el usuario");
      } else {
        resolve(user);
      }
    }, 2000);
  });
}

function getTasksByUser(userId) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      const userTasks = [];

      for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].userId === userId) {
          userTasks.push(tasks[i]);
        }
      }

      if (userTasks.length > 0) {
        resolve(userTasks);
      } else {
        reject("El usuario no tiene tareas");
      }
    }, 2000);
  });
}

async function loadUserTasks() {
  try {
    console.log("Cargando usuario...");
    const u = await getUser();
    console.log("Usuario cargado:", u);

    console.log("Cargando tareas...");
    const t = await getTasksByUser(u.id);
    console.log("Tareas del usuario:", t);

  } catch (error) {
    console.error("Error:", error);
  }
}

loadUserTasks();
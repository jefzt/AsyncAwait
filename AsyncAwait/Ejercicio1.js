const users = [
  { id: 1, name: "Juan" },
  { id: 2, name: "María" },
  { id: 3, name: "Carlos" }
];

function getUsers() {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {

      const error = Math.random() < 0.3;

      if (error) {
        reject("Error al cargar los usuarios");
      } else {
        resolve(users);
      }

    }, 2000);
  });
}

async function loadUsers() {
  try {
    console.log("Cargando usuarios...");

    const data = await getUsers();

    console.log("Usuarios cargados correctamente:");
    console.log(data);

  } catch (error) {
    console.error("Ocurrió un error:", error);
  }
}

loadUsers();
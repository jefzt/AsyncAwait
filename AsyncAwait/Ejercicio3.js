const usuarioDB = {
  email: "admin@email.com",
  password: "1234"
};

function login(email, password) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {

      if (email === usuarioDB.email && password === usuarioDB.password) {
        resolve("Login exitoso");
      } else {
        reject("Credenciales incorrectas");
      }

    }, 2000);
  });
}

async function startLogin() {
  try {
    console.log("Iniciando sesión...");

    const mensaje = await login("admin@email.com", "1234");
    console.log(mensaje);

  } catch (error) {
    console.error("Error:", error);
  }
}

startLogin();
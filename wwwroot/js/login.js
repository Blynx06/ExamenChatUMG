async function login() {

    const usuario =
        document.getElementById("usuario").value;

    const password =
        document.getElementById("password").value;

    try {

        const response = await fetch(
            "https://backcvbgtmdesa.azurewebsites.net/api/login/authenticate",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    Username: usuario,
                    Password: password
                })
            });

        const data = await response.json();

        console.log(data);

        localStorage.setItem(
            "token",
            data.token || data.Token
        );

        localStorage.setItem(
            "usuario",
            usuario
        );

        window.location.href = "chat.html";

    }
    catch (error) {

        alert("Error de autenticación");

        console.error(error);
    }
}
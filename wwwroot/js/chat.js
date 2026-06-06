async function enviarMensaje() {

    const token = localStorage.getItem("token");

    const usuario = localStorage.getItem("usuario");

    const mensaje =
        document.getElementById("mensaje").value;

    try {

        const response = await fetch(
            "https://backcvbgtmdesa.azurewebsites.net/api/Mensajes",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token
                },
                body: JSON.stringify({
                    Cod_Sala: 0,
                    Login_Emisor: usuario,
                    Contenido: mensaje
                })
            });

        if (response.ok) {

            alert("Mensaje enviado");

            document.getElementById("mensaje").value = "";

            cargarMensajes();
        }
        else {

            alert("Error al enviar mensaje");
        }
    }
    catch (error) {

        console.error(error);
    }
}

async function cargarMensajes() {

    try {

        const response =
            await fetch("/api/chat");

        const mensajes =
            await response.json();

        let html = "";

        mensajes.forEach(m => {

            html += `
                <div class="mensaje">
                    <strong>${m.login_Emisor}</strong>
                    <p>${m.contenido}</p>
                    <small>${m.fechaHora}</small>
                </div>
            `;
        });

        document.getElementById("mensajes").innerHTML =
            html;
    }
    catch (error) {

        console.error(error);
    }
}

cargarMensajes();
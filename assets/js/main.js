//Este codigo se ejecuta cuando la pagina se termina de cargar
document.addEventListener("DOMContentLoaded", function(){
    const sendBtn = document.getElementById("sendBtn");
    const input = document.getElementById("messagesInput");
    const messages = document.getElementById("messages");



    //Funcion que permite agregar el mensaje del ususario al chat
    function agregarMensaje(texto) {
        const msg = document.createElement("div"); //crear nuevo elemento
        msg.classList.add("messages", "user"); //asignar clases
        msg.textContent = texto; //asignar texto al div
        messages.appendChild(msg); //agregar el mensaje al area del chat
        messages.scrollTop = messages.scrollHeight; //mandar al final del chat
    }

    //funcion para enviar el mensaje
    function enviarMensaje() {
        const texto = input.value.trim();
        if (texto === "") return;

        agregarMensaje(texto);
    }

    //capturar eventos
    sendBtn.addEventListener("click", enviarMensaje);

    input.addEventListener("keypress", function (e) {
       if (e.key === "Enter") {
         enviarMensaje();
       }
    });
});


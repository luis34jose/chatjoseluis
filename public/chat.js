// Conexión al servidor de socket.io
var socket = io.connect("http://localhost:4000");

// Referencias a elementos del DOM
var persona = document.getElementById('persona'),
    appChat = document.getElementById('app-chat'),
    panelBienvenida = document.getElementById('panel-bienvenida'),
    usuario = document.getElementById('usuario'),
    mensaje = document.getElementById('mensaje'),
    botonEnviar = document.getElementById('enviar'),
    escribiendoMensaje = document.getElementById('escribiendo-mensaje'),
    output = document.getElementById('output');

// 🎵 Cargar audio de notificación
var sonidoMensaje = new Audio('notificacion.mp3');

// Enviar mensaje
botonEnviar.addEventListener('click', function(){
    if (mensaje.value.trim() !== "") {
        socket.emit('chat', {
            mensaje: mensaje.value,
            usuario: usuario.value
        });
        mensaje.value = "";
    }
});

// Notificar escritura
mensaje.addEventListener('keypress', function(){
    socket.emit('typing', {
        texto: true,
        nombre: usuario.value
    });
});

// Recibir mensajes
socket.on('chat', function(data){
    escribiendoMensaje.innerHTML = "";
    output.innerHTML += '<p><strong>' + data.usuario + ':</strong> ' + data.mensaje + '</p>';
    output.scrollTop = output.scrollHeight;

    // 🎵 Reproducir sonido SOLO si el mensaje no lo enviaste tú
    if (data.usuario !== usuario.value) {
        sonidoMensaje.play().catch(err => console.log("Error al reproducir audio:", err));
    }
});

// Recibir notificación de escritura
socket.on('typing', function(data){
    if (data && data.texto) {
        escribiendoMensaje.innerHTML = '<p><em>' + data.nombre + ' está escribiendo...</em></p>';
    } else {
        escribiendoMensaje.innerHTML = '';
    }
});

// Función para entrar al chat
function ingresarAlChat(){
    if (persona.value.trim() !== "") {
        panelBienvenida.style.display = "none";
        appChat.style.display = "block";
        var nombreDeUsuario = persona.value;
        usuario.value = nombreDeUsuario;
        usuario.readOnly = true;
    }
}

window.addEventListener("devicemotion", function(event){
    document.getElementById("info").innerHTML = `
        <h3>Datos del Acelerómetro</h3>
        <p><strong>X:</strong> ${event.acceleration.x}</p>
        <p><strong>Y:</strong> ${event.acceleration.y}</p>
        <p><strong>Z:</strong> ${event.acceleration.z}</p>
    `;
});

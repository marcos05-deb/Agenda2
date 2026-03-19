const eventos = document.getElementById('eventos');
const nuevoEvento = document.getElementById('nuevo-evento');
const formulario = document.getElementById('formulario');
const formEvento = document.getElementById('form-evento');
const guardarEvento = document.getElementById('guardar-evento');

nuevoEvento.addEventListener('click', () => {
    formulario.style.display = 'block';
});

guardarEvento.addEventListener('click', (e) => {
    e.preventDefault();
    const titulo = document.getElementById('titulo').value;
    const fecha = document.getElementById('fecha').value;
    const hora = document.getElementById('hora').value;
    const descripcion = document.getElementById('descripcion').value;

    fetch('/api/eventos', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            titulo,
            fecha,
            hora,
            descripcion
        })
    })
    .then((res) => res.json())
    .then((data) => {
        const evento = document.createElement('LI');
        evento.textContent = `${titulo} - ${fecha} ${hora}`;
        eventos.appendChild(evento);
        formulario.style.display = 'none';
        formEvento.reset();
    })
    .catch((err) => console.error(err));
});

fetch('/api/eventos')
.then((res) => res.json())
.then((data) => {
    data.forEach((evento) => {
        const eventoLi = document.createElement('LI');
        eventoLi.textContent = `${evento.titulo} - ${evento.fecha} ${evento.hora}`;
        eventos.appendChild(eventoLi);
    });
})
.catch((err) => console.error(err));
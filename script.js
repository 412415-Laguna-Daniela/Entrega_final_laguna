document.addEventListener("DOMContentLoaded", () => {
  class Turno {
    constructor(nombre, email, comentario, fecha, hora) {
      this.nombre = nombre.trim();
      this.email = email.trim();
      this.comentario = comentario.trim();
      this.fecha = fecha;
      this.hora = hora;
      this.fechaAlta = new Date().toLocaleString();
    }

    emailValido() {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return regex.test(this.email);
    }
  }

  const calendario = document.getElementById("calendario");
  const horariosDiv = document.getElementById("horarios");
  const resultado = document.getElementById("resultadoTurno");
  const formTurno = document.getElementById("formTurno");
  const turnosGuardados = document.getElementById("turnosGuardados");

  const inputNombre = document.getElementById("nombre");
  const inputEmail = document.getElementById("email");
  const inputComentario = document.getElementById("comentario");
  const inputFecha = document.getElementById("fechaSeleccionada");
  const inputHora = document.getElementById("horaSeleccionada");

  const horariosDisponibles = ["18:00", "18:45", "19:30", "20:15"];
  let fechaSeleccionada = "";

    generarCalendario();
  mostrarTurnosGuardados();

  function generarCalendario() {
    const hoy = new Date();
    const anio = hoy.getFullYear();
    const mes = hoy.getMonth();
    const nombreMeses = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];

    document.getElementById("mesActual").textContent = `${nombreMeses[mes]} ${anio}`;

    const primerDia = new Date(anio, mes, 1);
    const ultimoDia = new Date(anio, mes + 1, 0);
    const diasEnMes = ultimoDia.getDate();

    const diasSemana = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

    diasSemana.forEach(dia => {
      const div = document.createElement("div");
      div.classList.add("dia-header");
      div.textContent = dia;
      calendario.appendChild(div);
    });

    let inicio = primerDia.getDay();
    inicio = inicio === 0 ? 6 : inicio - 1;

    for (let i = 0; i < inicio; i++) {
      const empty = document.createElement("div");
      calendario.appendChild(empty);
    }

    for (let i = 1; i <= diasEnMes; i++) {
      const dia = new Date(anio, mes, i);
      const boton = document.createElement("button");
      boton.textContent = i;
      boton.addEventListener("click", () => seleccionarDia(dia));
      calendario.appendChild(boton);
    }
  }

  function seleccionarDia(diaSeleccionado) {
    horariosDiv.innerHTML = "";
    resultado.innerHTML = "";
    formTurno.style.display = "none";

    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    diaSeleccionado.setHours(0, 0, 0, 0);

    if (diaSeleccionado < hoy) {
      horariosDiv.innerHTML = "<p>❌ No se puede seleccionar una fecha pasada.</p>";
      return;
    }

    fechaSeleccionada = diaSeleccionado.toISOString().split("T")[0];
    const turnos = obtenerTurnos();

    horariosDisponibles.forEach((hora) => {
      const yaTomado = turnos.some(t => t.fecha === fechaSeleccionada && t.hora === hora);

      const btn = document.createElement("button");
      btn.textContent = hora;
      btn.disabled = yaTomado;
      if (yaTomado) btn.style.backgroundColor = "#ccc";

      btn.addEventListener("click", () => {
        inputFecha.value = fechaSeleccionada;
        inputHora.value = hora;
        formTurno.style.display = "block";
      });

      horariosDiv.appendChild(btn);
    });
  }

  formTurno.addEventListener("submit", function (e) {
    e.preventDefault();

    const turno = new Turno(
      inputNombre.value,
      inputEmail.value,
      inputComentario.value,
      inputFecha.value,
      inputHora.value
    );

    if (!turno.emailValido()) {
      mostrarResultado("❌ Email inválido", "error");
      return;
    }

    const turnos = obtenerTurnos();
    turnos.push(turno);
    localStorage.setItem("turnos", JSON.stringify(turnos));

    mostrarResultado("⏳ Guardando turno, por favor espera...", "info");

    setTimeout(() => {
      try {
        const turnos = obtenerTurnos();
        turnos.push(turno);
        localStorage.setItem("turnos", JSON.stringify(turnos));

        mostrarResultado("✅ Turno guardado con éxito", "success");
        formTurno.reset();
        formTurno.style.display = "none";
        horariosDiv.innerHTML = "";
        calendario.innerHTML = "";
        generarCalendario();
        mostrarTurnosGuardados();
      } catch (error) {
        console.error("Error al guardar el turno:", error);
        mostrarResultado("❌ Error al guardar el turno. Intentalo nuevamente.", "error");
      }
    }, 2000);
  });

  function mostrarResultado(mensaje, tipo = "success") {
    Swal.fire({
      icon: tipo, // "success", "error", "info", "warning"
      title: mensaje,
      showConfirmButton: false,
      timer: 2000
    });
  }

  function obtenerTurnos() {
    try {
      return JSON.parse(localStorage.getItem("turnos")) || [];
    } catch (error) {
      console.error("Error al leer los turnos:", error);
      return [];
    }
  }

  function mostrarTurnosGuardados() {
    const turnos = obtenerTurnos();
    turnosGuardados.innerHTML = "<h3>📋 Turnos guardados</h3>";

    if (turnos.length === 0) {
      turnosGuardados.innerHTML += "<p>No hay turnos registrados.</p>";
      return;
    }

    turnos.forEach((t, index) => {
      const div = document.createElement("div");
      div.innerHTML = `
        <p><strong>${t.nombre}</strong> - ${t.fecha} a las ${t.hora}<br>
        Email: ${t.email}<br>
        Comentario: ${t.comentario}<br>
        Registrado: ${t.fechaAlta}</p>
        <button data-index="${index}">❌ Eliminar</button>
        <hr>
      `;
      turnosGuardados.appendChild(div);
    });

    turnosGuardados.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = btn.dataset.index;
        turnos.splice(index, 1);
        localStorage.setItem("turnos", JSON.stringify(turnos));
        mostrarTurnosGuardados();
        calendario.innerHTML = "";
        generarCalendario();
      });
    });
  }
});

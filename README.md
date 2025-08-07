# Turnero Médico Web

Este proyecto es una aplicación web simple para **reservar turnos médicos**, desarrollada con **HTML**, **CSS** y **JavaScript**, usando **SweetAlert2** para mostrar mensajes al usuario.

## 🚀 Funcionalidades

- Calendario mensual para seleccionar fecha.
- Visualización de horarios disponibles por día.
- Formulario para registrar nombre, email y comentario.
- Guardado de turnos en `localStorage`.
- Validación de email antes de guardar.
- Manejo de errores y mensajes usando **SweetAlert2**.
- Eliminación de turnos guardados.

## 🛠️ Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- [SweetAlert2](https://sweetalert2.github.io/)

## ✅ Cómo usar

1. Abrí `index.html` en el navegador.
2. Ingresá a turnos arriba a la derecha.
3. Seleccioná una fecha disponible desde el calendario.
4. Elegí un horario entre los disponibles.
5. Completá el formulario con tu nombre, email y comentario.
6. Confirmá y se guardará tu turno en el navegador.
7. Los turnos quedan visibles en la misma página y se pueden eliminar.

---

## ⚠️ Consideraciones

- El sistema guarda los turnos en `localStorage`, por lo tanto se pierden si se borra el almacenamiento del navegador.
- Los horarios ya reservados se desactivan automáticamente para evitar duplicados.
- No se pueden seleccionar fechas anteriores al día actual.

---

## 👩‍💻 Desarrollado por

**Daniela Laguna** – Proyecto académico de práctica con JavaScript.
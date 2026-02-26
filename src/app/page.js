"use client";

export default function Home() {

  const verPortafolio = () => {
    alert("Aquí irá tu portafolio");
  };

  const descargarPDF = () => {
    alert("Aquí irá la descarga del PDF");
  };

  const contactar = () => {
    alert("Aquí irá contacto");
  };

  const modo = () => {
    document.body.classList.toggle("dark");
  };

  return (
    <div className="carta">

      <header className="encabezado">
        <img src="/duka.jpg" alt="Foto o logo personal" className="logo" />
        <h1>Carta de Presentación</h1>
      </header>

      <section className="contenido">
        <p>
          Mi nombre es <strong>Rangel Neri Juan</strong>, y por medio de la presente
          me permito presentar mi portafolio de evidencias, el cual refleja los
          conocimientos y habilidades adquiridas a lo largo de mi formación.
        </p>

        <p>
          Este proyecto ha sido desarrollado utilizando tecnologías web como
          <strong> HTML, CSS y JavaScript</strong>, aplicando buenas prácticas de
          organización y diseño para lograr una estructura clara y funcional.
        </p>

        <p>
          Mi objetivo es demostrar mi capacidad para desarrollar soluciones web,
          así como mi compromiso con el aprendizaje continuo y la mejora profesional.
        </p>

        <p>
          Agradezco de antemano el tiempo y la atención brindada a la revisión
          de este portafolio.
        </p>
      </section>

      <div className="botones">
        <button onClick={verPortafolio}>Ver Portafolio</button>
        <button onClick={descargarPDF}>Descargar PDF</button>
        <button onClick={contactar}>Contacto</button>
        <button onClick={modo}>Modo Oscuro</button>
      </div>

      <footer className="despedida">
        <p>Atentamente,</p>
        <p><strong>Rangel Neri Juan</strong></p>
        <p>
          Carrera: Ing. en Tecnologías de la Información y Comunicaciones / Grupo: 9TA
        </p>
        <p>Correo: L211130249@gamadero.tecnm.mx</p>
      </footer>

    </div>
  );
}
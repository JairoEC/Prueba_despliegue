import React, { useState } from "react";

const Contacto: React.FC = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    celular: '',
    correo: '',
    mensaje: ''
  })
  const [estado, setEstado] = useState<'idle' | 'enviando' | 'ok' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setEstado('enviando')

    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: formData.nombre,
          apellido: formData.apellido,
          celular: formData.celular,
          correo: formData.correo,
          mensaje: formData.mensaje
        })
      })

      const data = await res.json()
      if (data.ok) setEstado('ok')
      else setEstado('error')

    } catch {
      setEstado('error')
    }
  }

  return (
    <>
      <div id="container-module-bannerCotizar">
        <img
          src="images/vecteezy_industry-engineer-under-checking-the-industry-cooling-tower_6668318.jpg"
          alt="Banner Cotizar"
        />
      </div>

      <div id="container-footer_cotizar">
        <div className="center">
          <div className="row-formfooter_cotizar">

            <div className="date-footer_cotizar" data-aos="fade-right">
              <ul>
                <li>
                  <div className="icon_cotizar">
                    <img src="/icons/location.svg" alt="Ubicación" />
                  </div>
                  <div className="text-icon_cotizar">
                    <h3>Ubicación</h3>
                    <p>Ciudadela Chalaca Mz. D Lt. 30, Callao</p>
                  </div>
                </li>

                <li>
                  <div className="icon_cotizar">
                    <img src="/icons/mail.svg" alt="icons" />
                  </div>
                  <div className="text-icon_cotizar">
                    <h3>E-mail</h3>
                    <a href="mailto:gianfrancohilariogutierrez@gmail.com">
                      gianfrancohilariogutierrez@gmail.com
                    </a>
                  </div>
                </li>

                <li>
                  <div className="icon_cotizar">
                    <img src="/icons/call.svg" alt="Teléfono" />
                  </div>
                  <div className="text-icon_cotizar">
                    <h3>Teléfonos</h3>
                    <a href="tel:938420878">938420878 - 980596485</a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="form-footer_cotizar" data-aos="fade-left" data-aos-delay="200">
              <h2>Asesoría Gratuita</h2>

              <form className="cotizar-formulario" onSubmit={handleSubmit}>

                <div className="cotizar-campo">
                  <input
                    type="text"
                    name="nombre"
                    placeholder="Nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                  />
                </div>

                <div className="cotizar-campo">
                  <input
                    type="text"
                    name="apellido"
                    placeholder="Apellido"
                    value={formData.apellido}
                    onChange={handleChange}
                  />
                </div>

                <div className="cotizar-campo">
                  <input
                    type="tel"
                    name="celular"
                    placeholder="Celular"
                    value={formData.celular}
                    onChange={handleChange}
                  />
                </div>

                <div className="cotizar-campo">
                  <input
                    type="email"
                    name="correo"
                    placeholder="Correo electrónico"
                    value={formData.correo}
                    onChange={handleChange}
                  />
                </div>

                <div className="cotizar-campo cotizar-campo-full">
                  <textarea
                    name="mensaje"
                    placeholder="Cuéntanos sobre tu proyecto o requerimiento"
                    value={formData.mensaje}
                    onChange={handleChange}
                  />
                </div>

                <div className="cotizar-campo-full cotizar-boton">
                  <input
                    type="submit"
                    value={estado === 'enviando' ? 'Enviando...' : 'Enviar'}
                    disabled={estado === 'enviando'}
                  />
                </div>

                {estado === 'ok' && (
                  <p style={{ color: 'green' }}>¡Mensaje enviado correctamente!</p>
                )}
                {estado === 'error' && (
                  <p style={{ color: 'red' }}>Error al enviar, intenta de nuevo.</p>
                )}

              </form>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default Contacto;
import React from 'react'
import { Row, Col, Button, Container } from 'react-bootstrap'
import { motion } from 'framer-motion'
import { FaWhatsapp, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLaptop } from 'react-icons/fa'

const Contact = () => {
  return (
    <section id="contacto" className="py-5 bg-light">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-5"
        >
          <h6 className="text-accent text-uppercase fw-bold ls-2">Hablemos</h6>
          <h2 className="display-5 fw-bold text-primary mb-3">Contacto</h2>
          <p className="lead text-muted mx-auto" style={{ maxWidth: '700px' }}>
            Si sientes que es momento de empezar tu proceso, estoy aquí para escucharte.
          </p>
        </motion.div>

        <Row className="justify-content-center">
          <Col lg={8}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-4 p-md-5 rounded-3 shadow-sm h-100"
            >
              <h4 className="fw-bold text-primary mb-4">Información de contacto</h4>
              
              <ul className="list-unstyled mb-4">
                <li className="mb-3 d-flex align-items-center">
                  <div className="bg-light p-2 rounded-circle text-primary me-3">
                    <FaEnvelope />
                  </div>
                  <a href="mailto:anaherrerapsicologia@gmail.com" className="text-decoration-none text-body" data-umami-event="email">anaherrerapsicologia@gmail.com</a>
                </li>
                <li className="mb-3 d-flex align-items-center">
                  <div className="bg-light p-2 rounded-circle text-primary me-3">
                    <FaPhoneAlt />
                  </div>
                  <a href="tel:+34623755502" className="text-decoration-none text-body" data-umami-event="telefono">623 755 502</a>
                </li>
                <li className="mb-3 d-flex align-items-center">
                  <div className="bg-light p-2 rounded-circle text-primary me-3">
                    <FaMapMarkerAlt />
                  </div>
                  <span>Consulta en O Rosal y A Guarda (Pontevedra)</span>
                </li>
                <li className="mb-0 d-flex align-items-center">
                   <div className="bg-light p-2 rounded-circle text-primary me-3">
                    <FaLaptop />
                  </div>
                  <span>Terapia Online disponible</span>
                </li>
              </ul>

              <hr className="text-muted my-4" />

              <div className="d-grid">
                 <Button 
                  variant="outline-success" 
                  href="https://wa.me/34623755502" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="d-flex align-items-center justify-content-center gap-2 py-2"
                  data-umami-event="whatsapp-contacto"
                >
                  <FaWhatsapp size={20} />
                  Contactar por WhatsApp
                </Button>
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Contact

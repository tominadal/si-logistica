'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Truck, Package, Check, MoveRight, Phone, Boxes, Grid2X2, LayoutGrid, Mail } from 'lucide-react'

const services = [
  { title: 'Traslado para empresas', text: 'Logística corporativa y distribución adaptada a las necesidades de PyMEs y grandes empresas.', icon: Truck, wide: true },
  { title: 'Mudanzas empresariales y particulares', text: 'Profesionales capacitados para el traslado seguro de oficinas, corporaciones y hogares a todo el país.', icon: Package },
  { title: 'Distribución nacional', text: 'Entregas en Capital y GBA con móviles exclusivos. Envíos al interior a través de expresos de primera línea.', icon: MoveRight },
  { title: 'Traslado de músicos y equipos', text: 'Servicio especializado para el movimiento de instrumentos y equipamiento técnico con máxima seguridad.', icon: Boxes },
  { title: 'Recepción y almacenaje', text: 'Almacén central con playón exclusivo para recepción de carga y espacios controlados.', icon: Check },
  { title: 'Fletes y mini-fletes', text: 'Unidades livianas para entregas rápidas y ágiles en C.A.B.A. y todo el país, monitorizadas satelitalmente.', icon: Phone },
  { title: 'Mensajería', text: 'Servicio ágil de mensajería empresarial para el envío de documentación y paquetería.', icon: Mail },
]

export function Services() {
  const [view, setView] = useState<'bento' | 'grid'>('bento')

  return (
    <section id="servicios" className="services section">
      <div className="services-head">
        <div>
          <div className="section-kicker">03 / SERVICIOS</div>
          <h2>Una solución<br /><span>en movimiento.</span></h2>
        </div>
        <div className="view-toggle" role="group" aria-label="Vista de servicios">
          <button aria-label="Vista bento" className={view === 'bento' ? 'active' : ''} onClick={() => setView('bento')}><Grid2X2 strokeWidth={1} /></button>
          <button aria-label="Vista grilla" className={view === 'grid' ? 'active' : ''} onClick={() => setView('grid')}><LayoutGrid strokeWidth={1} /></button>
        </div>
      </div>
      <div className={`service-grid ${view}`}>
        {services.map((s, i) => {
          const waLink = `https://wa.me/5491160010784?text=Hola,%20me%20interesa%20el%20servicio%20de%20${encodeURIComponent(s.title)}`
          return (
            <motion.article
              whileHover={{ y: -6 }}
              key={s.title}
              className={s.wide ? 'wide' : ''}
              onClick={() => window.open(waLink, '_blank')}
              style={{ cursor: 'pointer' }}
            >
              <s.icon strokeWidth={1} />
              <span>0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ArrowUpRight strokeWidth={1} />
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}

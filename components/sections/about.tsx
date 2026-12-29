import { MoveRight } from 'lucide-react'

export function About() {
  return (
    <section id="nosotros" className="intro section">
      <div className="section-kicker">01 / NOSOTROS</div>
      <div>
        <h2>Todo lo que necesitás<br /><span>para la logística.</span></h2>
        <p>Con esfuerzo y responsabilidad hemos sabido ganar nuestro lugar en el rubro del transporte logístico. Desde nuestros comienzos, crecimos junto a nuestros clientes cubriendo y adaptándonos a sus necesidades. Aunque somos una empresa familiar con la ventaja de no tercerizar servicios para mantener menores costos, nos destacamos por nuestra gran versatilidad para adaptarnos a las altas exigencias operativas de PyMEs, medianas y grandes empresas.</p>
        <a href="#contacto" className="text-link">Conocé nuestra forma de trabajar <MoveRight strokeWidth={1} className="h-4 w-4" /></a>
      </div>
    </section>
  )
}

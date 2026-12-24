import { services } from '../data/services.ts'

export default function Services({ onPick }: { onPick: (id: string) => void }) {
  return (
    <section className="services wrap" id="services">
      <div className="top" data-show>
        <h2>Услуги и&nbsp;цены</h2>
        <p>Цену называем до&nbsp;начала и&nbsp;не&nbsp;меняем по&nbsp;ходу. Если какая-то процедура вам не&nbsp;нужна, так и&nbsp;скажем.</p>
      </div>
      <ul className="trio">
        {services.map((s) => (
          <li key={s.id} data-show>
            <div className="ph"><img src={`img/${s.img}.webp`} alt={s.alt} width="1000" height="1200" loading="lazy" /></div>
            <h3>{s.name}</h3>
            <p>{s.text}</p>
            <dl>{s.prices.map(([name, price]) => <div key={name}><dt>{name}</dt><dd>{price}</dd></div>)}</dl>
            <a className="btn" href="#request" onClick={() => onPick(s.id)}>Записаться<span className="sr">: {s.name}</span></a>
          </li>
        ))}
      </ul>
    </section>
  )
}

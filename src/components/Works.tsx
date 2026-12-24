const works = [
  { img: 'work-curls', alt: 'Девушка с пышными естественными кудрями', w: 1400, h: 1400 },
  { img: 'work-updo', alt: 'Собранная причёска из мягких жгутов, вид сзади', w: 1400, h: 800 },
  { img: 'work-nails', alt: 'Маникюр в молочных и сиреневых тонах', w: 900, h: 900 },
  { img: 'work-makeup', alt: 'Невеста с рыжими волосами и лёгким макияжем', w: 900, h: 900 },
]

export default function Works() {
  return (
    <section className="works wrap" id="works">
      <div className="top" data-show>
        <h2>Недавние работы</h2>
        <p>Кудри, которым вернули форму, причёска на&nbsp;свадьбу сестры, маникюр на&nbsp;каждый день и&nbsp;утро одной невесты.</p>
      </div>
      <ul>{works.map((w) => <li key={w.img} className="ph" data-show><img src={`img/${w.img}.webp`} alt={w.alt} width={w.w} height={w.h} loading="lazy" /></li>)}</ul>
    </section>
  )
}

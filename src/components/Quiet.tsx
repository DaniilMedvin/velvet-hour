const lines = [
  { word: 'Тихо', text: 'Музыку включаем, только если попросите. Разговор начинаете вы, а молчать здесь нормально.' },
  { word: 'Тепло', text: 'Плед, травяной чай и мягкий свет. Телефон можно оставить в ящике с зарядкой.' },
  { word: 'Без спешки', text: 'Между гостями двадцать минут запаса. Никто не ждёт за дверью, пока вы допиваете чай.' },
]

export default function Quiet() {
  return (
    <section className="quiet">
      <div className="wrap">
        <h2 className="sr">Как у нас</h2>
        <ul>
          {lines.map((l) => <li key={l.word}><h3 data-show>{l.word}</h3><p data-show>{l.text}</p></li>)}
        </ul>
        <img src="img/wash.webp" alt="Мастер моет волосы гостье в полутёмном зале" width="1100" height="1400" loading="lazy" />
      </div>
    </section>
  )
}

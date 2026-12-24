const masters = [
  { name: 'Оксана Мельник', job: 'Волосы', img: 'master-hair', alt: 'Мастер укладывает волнистые волосы',
    text: 'Двенадцать лет стрижёт и красит. Любит мягкие переходы цвета, которые не нужно обновлять каждый месяц. Отговорит от чёлки, если сомневаетесь.' },
  { name: 'Дарина Коваль', job: 'Ногти', img: 'master-nails', alt: 'Мастер обрабатывает ногти гостьи',
    text: 'Работает медленно и очень аккуратно. Держит палитру из сорока спокойных оттенков и помнит, какой вы выбрали в прошлый раз.' },
  { name: 'Ирина Левченко', job: 'Лицо', img: 'master-face', alt: 'Мастер ухаживает за бровями лежащей гостьи',
    text: 'Косметолог с медицинским образованием. Объясняет, что делает и зачем, а на массаже лица гости обычно засыпают. Это лучший отзыв.' },
]

export default function Masters() {
  return (
    <section className="masters wrap" id="masters">
      <h2 data-show>Три мастера, у&nbsp;каждого своё дело</h2>
      <ul>
        {masters.map((m) => (
          <li key={m.name} data-show>
            <div className="ph"><img src={`img/${m.img}.webp`} alt={m.alt} width="1100" height="800" loading="lazy" /></div>
            <h3>{m.name}</h3>
            <p className="job">{m.job}</p>
            <p>{m.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

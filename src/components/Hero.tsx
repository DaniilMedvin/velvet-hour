export default function Hero() {
  return (
    <section className="hero wrap" id="top">
      <h1>Час тишины для&nbsp;себя</h1>
      <div className="lead">
        <p>Velvet Hour — камерный салон красоты на&nbsp;Подоле: волосы, ногти и&nbsp;уход за&nbsp;лицом. Всего три кресла, поэтому здесь не&nbsp;гудят десять фенов сразу.</p>
        <p>Оставьте имя и&nbsp;телефон, администратор перезвонит и&nbsp;подберёт время.</p>
        <a className="btn" href="#request">Оставить заявку</a>
      </div>
      <img className="small" src="img/oil.webp" alt="Флакон с маслом на светлой ткани рядом с веткой эвкалипта" width="760" height="1240" />
      <img className="big" src="img/hero.webp" alt="Женщина со спины поправляет длинные волнистые волосы на розовом фоне" width="1500" height="1250" fetchPriority="high" />
    </section>
  )
}

import Logo from './Logo.tsx'

export default function Footer() {
  return (
    <footer className="foot" id="contacts">
      <div className="wrap">
        <h2>Вишнёвый переулок, Подол, Киев</h2>
        <dl>
          <div><dt>Как найти</dt><dd>Семь минут пешком от&nbsp;метро «Контрактовая площадь». Тёмная деревянная дверь во&nbsp;дворе, звонок справа.</dd></div>
          <div><dt>Открыто</dt><dd>Вторник–воскресенье, 10:00–20:00. В&nbsp;понедельник отдыхаем.</dd></div>
          <div><dt>Написать</dt><dd><a href="mailto:hello@velvethour.example">hello@velvethour.example</a></dd></div>
        </dl>
        <Logo />
        <p className="note">Учебный проект: салон, мастера, адрес и&nbsp;цены вымышлены.</p>
      </div>
    </footer>
  )
}

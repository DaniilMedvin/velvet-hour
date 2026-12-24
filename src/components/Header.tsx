import { useRef } from 'react'
import Logo from './Logo.tsx'

const links = [
  { href: '#services', text: 'Услуги и цены' },
  { href: '#masters', text: 'Мастера' },
  { href: '#works', text: 'Работы' },
  { href: '#contacts', text: 'Контакты' },
]

export default function Header() {
  const menu = useRef<HTMLElement>(null)

  return (
    <>
      <header className="head">
        <nav aria-label="Разделы">{links.map((l) => <a key={l.href} href={l.href}>{l.text}</a>)}</nav>
        <button className="burger" popoverTarget="menu">Меню</button>
        <a className="home" href="#top" aria-label="Velvet Hour, в начало"><Logo /></a>
        <a className="call" href="#request">Записаться</a>
      </header>
      <nav id="menu" ref={menu} popover="auto" aria-label="Меню" onClick={() => menu.current?.hidePopover()}>
        {links.map((l) => <a key={l.href} href={l.href}>{l.text}</a>)}
      </nav>
    </>
  )
}

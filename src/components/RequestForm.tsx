import { useRef, useState, type SubmitEvent } from 'react'
import { services } from '../data/services.ts'
import { validateRequest } from '../utils/validateRequest.ts'

interface Props {
  service: string
  onServiceChange: (id: string) => void
}

export default function RequestForm({ service, onServiceChange }: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [checked, setChecked] = useState(false)
  const [accepted, setAccepted] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)

  // После первой отправки ошибки обновляются по мере ввода
  const errors = checked ? validateRequest(name, phone) : {}

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault()
    const found = validateRequest(name, phone)
    setChecked(true)
    setAccepted(!found.name && !found.phone)
    if (found.name) nameRef.current?.focus()
    else if (found.phone) phoneRef.current?.focus()
  }

  return (
    <section className="request" id="request">
      <div className="wrap">
        <form noValidate onSubmit={handleSubmit} onChange={() => setAccepted(false)}>
          <h2>Оставьте заявку, мы&nbsp;перезвоним</h2>
          <p>Администратор позвонит с&nbsp;10:00 до&nbsp;20:00, ответит на&nbsp;вопросы и&nbsp;подберёт время. Предоплата не&nbsp;нужна.</p>
          <label>
            Имя
            <input ref={nameRef} name="name" autoComplete="given-name" maxLength={100} value={name}
              onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby="name-error" />
            <span className="err" id="name-error">{errors.name}</span>
          </label>
          <label>
            Телефон
            <input ref={phoneRef} name="phone" type="tel" autoComplete="tel" maxLength={30} value={phone}
              onChange={(e) => setPhone(e.target.value)} aria-invalid={!!errors.phone} aria-describedby="phone-error" />
            <span className="err" id="phone-error">{errors.phone}</span>
          </label>
          <label>
            Услуга
            <select name="service" value={service} onChange={(e) => onServiceChange(e.target.value)}>
              <option value="">Ещё выбираю</option>
              {services.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </label>
          <button className="btn">Жду звонка</button>
          <p className="done" role="status">
            {accepted && 'Всё заполнено верно. Это демо-сайт, поэтому заявка никуда не отправлена.'}
          </p>
        </form>
        <img src="img/cream.webp" alt="По руке стекает крем на розовом фоне" width="1100" height="1500" loading="lazy" />
      </div>
    </section>
  )
}

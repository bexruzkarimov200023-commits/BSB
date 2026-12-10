import { ArrowUpRight, Check, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main>
      <section className="contact-page">
        <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-16 sm:px-8 md:pb-28 md:pt-24 lg:px-14">
          <p className="eyebrow"><span className="eyebrow-dot" /> ALOQADA BO‘LAYLIK</p>
          <div className="contact-layout">
            <div className="contact-copy">
              <h1 className="page-title">Har qanday<br /><span>savolga</span> tayyormiz.</h1>
              <p className="page-lede">Hamkorlik, robotlar yoki shunchaki qiziqish — yozing, suhbatlashamiz.</p>
              <div className="contact-methods">
                <a href="mailto:salom@robo.uz"><span><Mail size={18} /></span><div><small>EMAIL</small><strong>salom@robo.uz</strong></div><ArrowUpRight size={16} /></a>
                <a href="tel:+998712000000"><span><Phone size={18} /></span><div><small>TELEFON</small><strong>+998 71 200 00 00</strong></div><ArrowUpRight size={16} /></a>
                <div className="contact-method"><span><MapPin size={18} /></span><div><small>MANZIL</small><strong>Toshkent, O‘zbekiston</strong></div></div>
              </div>
              <div className="contact-note"><MessageCircle size={16} /><span>Odatda 1 ish kuni ichida javob beramiz.</span></div>
            </div>
            <div className="contact-form-card">
              {submitted ? (
                <div className="form-success" role="status">
                  <span><Check size={26} /></span>
                  <p className="eyebrow">FORMA TEKSHIRILDI</p>
                  <h2>Rahmat, ma’lumotlaringiz to‘ldirildi.</h2>
                  <p>Hozircha saytga xabar jo‘natish tizimi ulanmagan, shuning uchun ma’lumot saqlanmadi. Biz bilan <a href="mailto:salom@robo.uz">email orqali</a> bog‘lanishingiz mumkin.</p>
                  <button type="button" className="button-outline mt-5" onClick={() => setSubmitted(false)}>Yana xabar yozish</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <p className="eyebrow">BIZGA YOZING</p>
                  <h2>Suhbatni boshlaymiz.</h2>
                  <label className="form-label">Ismingiz<input required name="name" autoComplete="name" placeholder="Masalan, Aziz" /></label>
                  <label className="form-label">Email manzilingiz<input required type="email" name="email" autoComplete="email" placeholder="aziz@email.com" /></label>
                  <label className="form-label">Xabaringiz<textarea required name="message" rows="4" placeholder="Nima haqida gaplashamiz?" /></label>
                  <button type="submit" className="button-dark w-full justify-center">Xabarni yuborish <ArrowUpRight size={16} /></button>
                  <p className="form-footnote">Yuborish orqali ma’lumotlaringizni ko‘rib chiqishimizga rozilik bildirasiz.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

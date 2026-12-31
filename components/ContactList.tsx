import Image from 'next/image';
import { contacts } from '@/data/contacts';
export function ContactList() {
  return (
    <section className="contact" aria-labelledby="contact-title">
      <div className="contact-heading"><span /><h2 id="contact-title">CONTACT</h2><span /></div>
      <div className="contact-grid" aria-label="Contact information">
        {contacts.map((item) => {
          const content = <><Image className="contact-icon" src={item.icon} alt="" aria-hidden width={27} height={27} /><span>{item.value}</span></>;
          return item.href ? <a key={item.title} href={item.href} aria-label={`${item.title}: ${item.value}`} target={item.external ? '_blank' : undefined} rel={item.external ? 'noopener noreferrer' : undefined}>{content}</a> : <div key={item.title} aria-label={`${item.title}: ${item.value}`}>{content}</div>;
        })}
      </div>
    </section>
  );
}
import { prices } from '@/data/prices';
const money = new Intl.NumberFormat('en-US');
export function PriceList() {
  return (
    <section className="price-list" aria-label="Price list">
      <div className="price-header"><span>Type of Work</span><span>Price (Toman)</span></div>
      <div>{prices.map((item) => <div className="price-row" key={item.name}><div className="service">{item.name}</div><div className={`price${item.price === null ? ' unavailable' : ''}`}>{item.price === null ? item.note : money.format(item.price)}</div></div>)}</div>
    </section>
  );
}
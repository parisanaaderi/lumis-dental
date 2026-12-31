import { Brand } from '@/components/Brand';
import { ContactList } from '@/components/ContactList';
import { Footer } from '@/components/Footer';
import { PriceList } from '@/components/PriceList';

export default function Home() {
  return (
    <main className="page">
      <div className="vein vein-a" aria-hidden="true" />
      <div className="vein vein-b" aria-hidden="true" />
      <div className="vein vein-c" aria-hidden="true" />
      <div className="spark spark-a" aria-hidden="true" />
      <div className="spark spark-b" aria-hidden="true" />
      <section className="content">
        <Brand />
        <div className="heading"><span /><h1>PRICE LIST</h1><span /></div>
        <PriceList />
        <ContactList />
        <Footer />
      </section>
    </main>
  );
}
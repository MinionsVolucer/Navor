import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function PlaceholderPage({ title, eyebrow, active }) {
  return (
    <>
      <Header active={active} />
      <section className="page-hero">
        <div className="grid-bg"></div>
        <div className="container">
          <div className="page-hero-inner">
            <div className="breadcrumbs"><Link href="/">início</Link><span>/</span><span>{title.toLowerCase()}</span></div>
            <div className="eyebrow">{eyebrow}</div>
            <h1>{title}</h1>
            <p className="lead">Esta página está sendo migrada para o novo Next.js. Conteúdo completo voltará em breve.</p>
            <div className="page-hero-ctas">
              <Link href="/" className="btn btn-primary">Voltar à home <span className="btn-arrow">→</span></Link>
              <Link href="/contato" className="btn btn-ghost">Falar com vendas</Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

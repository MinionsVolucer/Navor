import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function InstitucionalLayout({ children }) {
  return (
    <>
      <Header active="institucional" />
      {children}
      <Footer />
    </>
  );
}

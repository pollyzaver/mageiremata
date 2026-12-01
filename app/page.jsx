import ChalkFilter from "@/components/ChalkFilter";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TodayBoard from "@/components/TodayBoard";
import MenuBook from "@/components/MenuBook";
import Reviews from "@/components/Reviews";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import Effects from "@/components/Effects";

export default function Home() {
  return (
    <>
      <ChalkFilter />
      <Header />
      <main>
        <Hero />
        <div className="stone-wall">
          <About />
          <TodayBoard />
        </div>
        <MenuBook />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <Effects />
    </>
  );
}

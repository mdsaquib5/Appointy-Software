import Providers from "@/components/ui/provider";

export default function Home() {
  return (
    <main>
      <section className="hero-section text-center">
        <div className="container">
          <h1 className="hero-title">
            Book Your Professional <span>Appointment</span>
          </h1>
          <p className="hero-subtitle">
            Discover and book appointments with top-rated specialists across various fields including health, wellness, and art.
          </p>
        </div>
      </section>

      <Providers />
    </main>
  );
}
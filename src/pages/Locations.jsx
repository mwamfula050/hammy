import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Locations() {
  const locations = ["Tanga, Tanzania", "Zanzibar, Tanzania", "Mombasa, Kenya"];

  return (
    <>
      <Navbar />
      <section className="py-12 px-6 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">Our Locations</h1>
        <ul className="list-disc list-inside space-y-2 text-center">
          {locations.map((loc, index) => (
            <li key={index}>{loc}</li>
          ))}
        </ul>
        <div className="mt-6 text-center">
          <p>We deliver to multiple areas across East Africa. Contact us for more details!</p>
        </div>
      </section>
      <Footer />
    </>
  );
}

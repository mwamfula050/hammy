import CountUp from "react-countup";
import { useEffect } from "react";

function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-gray-50 text-gray-800 font-sans">

      {/* HERO SECTION */}
      <div className="relative h-[70vh] bg-[url('https://images.unsplash.com/photo-1504307651254-35680f356dfd')] bg-cover bg-center">

        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-green-900/70"></div>

        <div className="relative flex items-center justify-center h-full text-center px-6">
          <div className="max-w-3xl">

            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
              HAMMY DISTRIBUTER COMPANY LIMITED
            </h1>

            <p className="mt-5 text-gray-200 text-lg leading-relaxed">
              We specialize in the supply and distribution of high-quality construction materials
              across Tanzania, including Unguja and Pemba, with excellence, trust, and professionalism.
            </p>

            {/* BADGES */}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm">Fast Delivery</span>
              <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm">Trusted Company</span>
              <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm">Nationwide Service</span>
            </div>

          </div>
        </div>
      </div>

      {/* STATS SECTION */}
      <div className="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-3 gap-6 text-center">

        {[
          { end: 10, label: "Years Experience" },
          { end: 500, label: "Projects Completed" },
          { end: 100, label: "Client Satisfaction %" }
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition p-8 border-t-4 border-green-500"
          >
            <h2 className="text-5xl font-extrabold text-green-600">
              <CountUp end={item.end} />+
            </h2>
            <p className="text-gray-600 mt-2 font-semibold">{item.label}</p>
          </div>
        ))}

      </div>

      {/* ABOUT SECTION */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">

          <div>
            <h2 className="text-3xl font-bold mb-4 text-gray-900">
              Who We Are
            </h2>

            <p className="text-gray-600 leading-relaxed mb-4">
              HAMMY DISTRIBUTER COMPANY LIMITED is a trusted logistics and distribution company
              specializing in construction materials across Tanzania and beyond.
            </p>

            <p className="text-gray-600 leading-relaxed">
              We focus on reliability, efficiency, and customer satisfaction by ensuring safe,
              timely, and professional delivery services to all our clients.
            </p>

            {/* CORE VALUES */}
            <div className="mt-6 grid grid-cols-2 gap-4 text-sm text-gray-600">
              <p>✔ Reliability</p>
              <p>✔ Quality Service</p>
              <p>✔ Fast Delivery</p>
              <p>✔ Customer Trust</p>
            </div>

          </div>

          {/* COMPANY HIGHLIGHTS (REPLACED BLOCK) */}
          <div className="bg-white rounded-2xl shadow-xl p-6">

            <h3 className="text-center text-lg font-bold text-green-700 mb-6">
              Company Highlights
            </h3>

            <div className="grid grid-cols-2 gap-4 text-center">

              <div className="bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition">
                <div className="text-3xl">🚚</div>
                <h4 className="font-bold mt-2">Safe Delivery</h4>
                <p className="text-xs text-gray-500">Secure transport</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition">
                <div className="text-3xl">🌍</div>
                <h4 className="font-bold mt-2">Nationwide</h4>
                <p className="text-xs text-gray-500">All regions</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition">
                <div className="text-3xl">⏱️</div>
                <h4 className="font-bold mt-2">On Time</h4>
                <p className="text-xs text-gray-500">Fast delivery</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition">
                <div className="text-3xl">📞</div>
                <h4 className="font-bold mt-2">Support</h4>
                <p className="text-xs text-gray-500">24/7 service</p>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center mb-10">
            Why Choose Us
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            {[
              { title: "Modern Transport", text: "We use reliable logistics systems for safe delivery." },
              { title: "Trusted Partners", text: "We work with top suppliers across Tanzania." },
              { title: "On-Time Delivery", text: "We respect deadlines and client schedules." }
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
                <h3 className="font-bold text-lg text-green-700">{item.title}</h3>
                <p className="text-gray-600 mt-2">{item.text}</p>
              </div>
            ))}

          </div>
        </div>
      </div>

      {/* TEAM */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center mb-10">
            Meet Our Professional Team
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              {
                role: "Managing Director",
                desc: "Leadership & Strategy",
                img: "https://randomuser.me/api/portraits/men/32.jpg"
              },
              {
                role: "Logistics Manager",
                desc: "Operations & Delivery",
                img: "https://randomuser.me/api/portraits/women/44.jpg"
              },
              {
                role: "Sales Manager",
                desc: "Customer Relations",
                img: "https://randomuser.me/api/portraits/men/65.jpg"
              }
            ].map((t, i) => (
              <div
                key={i}
                className="bg-gray-50 p-6 rounded-2xl shadow-md hover:shadow-2xl transition text-center"
              >
                <img
                  src={t.img}
                  alt={t.role}
                  className="h-24 w-24 mx-auto rounded-full object-cover border-4 border-green-500"
                />
                <h3 className="mt-4 font-bold text-lg">{t.role}</h3>
                <p className="text-gray-600 text-sm">{t.desc}</p>
              </div>
            ))}

          </div>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div className="py-16 bg-gradient-to-r from-gray-100 to-green-50">

        <h2 className="text-3xl font-bold text-center mb-10">
          What Our Clients Say
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 px-6">

          {[
            {
              text: "Fast delivery and high quality materials. Very reliable company.",
              name: "Contractor, Dar es Salaam"
            },
            {
              text: "Best cement supplier we have worked with.",
              name: "Builder, Zanzibar"
            }
          ].map((t, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition border-l-4 border-green-500"
            >
              <p className="text-gray-600 italic">"{t.text}"</p>
              <h4 className="mt-4 font-bold text-green-700">{t.name}</h4>
            </div>
          ))}

        </div>
      </div>

      {/* WHATSAPP BUTTON */}
      <a
        href="https://wa.me/255616161452"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-full shadow-xl transition"
      >
        💬 WhatsApp
      </a>

    </div>
  );
}

export default About;
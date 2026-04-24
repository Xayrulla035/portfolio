import React from 'react';

const servicesData = [
  { title: "Web dasturlash", desc: "React, Next.js bilan SPA va SEO optimallashtirilgan saytlar" },
  { title: "Backend API", desc: "Node.js, Express, Django REST Framework" },
  { title: "Mobil dasturlash", desc: "React Native orqali Android va iOS ilovalar" },
  { title: "Konsultatsiya", desc: "Kod review, dasturlash bo'yicha maslahatlar" }
];

function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <h2>Xizmatlar</h2>
        <div className="services-grid">
          {servicesData.map((service, idx) => (
            <div className="service-card" key={idx}>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
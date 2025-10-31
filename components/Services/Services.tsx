export default function Services() {
  const services = [
    {
      title: "SEO Optimization",
      description: "Improve your search engine rankings and drive organic traffic",
      icon: "🔍"
    },
    {
      title: "Social Media Marketing",
      description: "Build brand awareness and engage with your audience",
      icon: "📱"
    },
    {
      title: "Content Marketing",
      description: "Create valuable content that resonates with your target market",
      icon: "✍️"
    },
    {
      title: "PPC Advertising",
      description: "Drive targeted traffic and generate leads through paid campaigns",
      icon: "🎯"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

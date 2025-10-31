import Image from 'next/image';

export default function Portfolio() {
  const projects = [
    {
      title: "E-commerce Growth",
      description: "200% increase in online sales",
      image: "/portfolio/ecommerce.jpg"
    },
    {
      title: "Brand Awareness",
      description: "500k+ social media reach",
      image: "/portfolio/brand.jpg"
    },
    {
      title: "Lead Generation",
      description: "10x increase in qualified leads",
      image: "/portfolio/leads.jpg"
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Our Success Stories</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg">
              <div className="relative h-48">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-600">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

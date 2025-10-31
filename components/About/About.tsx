export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">About Neway NextGen</h2>
          <p className="text-xl text-gray-600 mb-8">
            We are a team of digital marketing experts passionate about helping businesses grow their online presence. With years of experience and a data-driven approach, we deliver results that matter.
          </p>
          <div className="grid grid-cols-3 gap-8 mt-12">
            <div>
              <h3 className="text-3xl font-bold text-blue-600">500+</h3>
              <p className="text-gray-600">Projects Completed</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-blue-600">98%</h3>
              <p className="text-gray-600">Client Satisfaction</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-blue-600">10+</h3>
              <p className="text-gray-600">Years Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

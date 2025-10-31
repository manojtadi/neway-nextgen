import Image from 'next/image';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-indigo-50">
      <div className="container mx-auto px-6 py-32 grid md:grid-cols-2 gap-12">
        <div className="flex flex-col justify-center">
          <h1 className="text-5xl font-bold mb-6">
            Transform Your Digital Presence
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            We help businesses grow through strategic digital marketing solutions
          </p>
          <button className="bg-blue-600 text-white px-8 py-4 rounded-full w-fit hover:bg-blue-700 transition-colors">
            Get Started
          </button>
        </div>
        <div className="flex items-center justify-center">
          <Image
            src="/marketing-illustration.svg"
            alt="Digital Marketing"
            width={500}
            height={500}
            priority
          />
        </div>
      </div>
    </section>
  );
}

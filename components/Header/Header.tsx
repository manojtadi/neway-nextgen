import Link from 'next/link';

export default function Header() {
  return (
    <header className="fixed w-full bg-white/80 backdrop-blur-md z-50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            Neway NextGen
          </Link>
          <div className="hidden md:flex space-x-8">
            <Link href="#services" className="hover:text-blue-600">Services</Link>
            <Link href="#about" className="hover:text-blue-600">About</Link>
            <Link href="#portfolio" className="hover:text-blue-600">Portfolio</Link>
            <Link href="#contact" className="hover:text-blue-600">Contact</Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

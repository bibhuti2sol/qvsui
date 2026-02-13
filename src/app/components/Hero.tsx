import { ArrowRight } from 'lucide-react';

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-32 md:pt-24 pb-16 min-h-screen flex items-center">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl mb-6 text-[#0A1930]">
              Innovating Your <span className="text-[#3BA5D7]">Digital Future</span>
            </h1>
            <p className="text-xl mb-8 text-gray-600">
              Transform your business with cutting-edge IT solutions. At Quantum Vertex Solutions, 
              we deliver excellence in software development, cloud computing, and digital transformation.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => scrollToSection('services')}
                className="bg-[#3BA5D7] text-white px-8 py-3 rounded-lg hover:bg-[#2A93C5] transition-colors flex items-center gap-2"
              >
                Our Services
                <ArrowRight size={20} />
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="border-2 border-[#0A1930] text-[#0A1930] px-8 py-3 rounded-lg hover:bg-[#0A1930] hover:text-white transition-colors"
              >
                Get Started
              </button>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1683701251422-912fe98f2b5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwb2ZmaWNlJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NjkxNTA2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
              alt="Technology workspace"
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

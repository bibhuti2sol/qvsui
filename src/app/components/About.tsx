            <h3 className="text-3xl mb-8 text-center text-[#0A1930]">
              Meet Our <span className="text-[#3BA5D7]">Founders</span>
            </h3>
import { Target, Award, Users, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import aboutImage from '../../assets/qvs_meeting.png';

export function About() {
  const stats = [
    { icon: Users, value: '500+', label: 'Happy Clients' },
    { icon: Award, value: '10+', label: 'Awards Won' },
    { icon: Target, value: '10+', label: 'Projects Completed' },
    { icon: TrendingUp, value: '98%', label: 'Client Satisfaction' },
  ];

  const founders = [
    {
      name: 'Bibhuti Bhusan',
      role: 'Co-Founder & CTO'
    },
    {
      name: 'Vikash Gupta',
      role: 'Co-Founder, Engineering Head & CFO'
    },
    {
      name: 'Shailesh Jha',
      role: 'Co-Founder & Delivery Head'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img 
              src={aboutImage} 
              alt="Our team"
              className="rounded-2xl shadow-xl"
            />
          </motion.div>
          <div>
            <h2 className="text-4xl mb-6 text-[#0A1930]">
              About <span className="text-[#3BA5D7]">Quantum Vertex Solutions</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Founded with a vision to revolutionize the IT industry, Quantum Vertex Solutions has grown 
              to become a trusted partner for businesses seeking digital transformation.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Headquartered in Bangalore, India's Silicon Valley, our team of expert developers, designers, 
              and strategists work collaboratively to deliver innovative solutions that drive growth and efficiency. 
              We specialize in custom software development, cloud infrastructure, cybersecurity, and digital consulting.
            </p>
            <p className="text-lg text-gray-600">
              With a commitment to excellence and client satisfaction, we've helped hundreds of companies 
              navigate the complexities of modern technology and achieve their business goals.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-[#3BA5D7] rounded-full flex items-center justify-center">
                  <stat.icon size={32} className="text-white" />
                </div>
              </div>
              <div className="text-3xl mb-2 text-[#0A1930]">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Founders */}
        <div className="mt-16">
            <h3 className="text-3xl mb-8 text-center text-[#0A1930]">
              Meet Our <span className="text-[#3BA5D7]">Founders</span>
            </h3>
            <div className="mt-16 bg-gradient-to-r from-[#3BA5D7] to-[#2A93C5] rounded-2xl shadow-xl p-8 md:p-12">
              <div className="grid md:grid-cols-3 gap-10">
                {founders.map((founder, index) => (
                  <div
                    key={index}
                    className="relative group flex flex-col items-center text-center bg-white rounded-2xl p-8 border border-white/40 shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-300"
                  >
                    <div className="w-24 h-24 mb-4 rounded-full bg-gradient-to-br from-[#3BA5D7] to-[#2A93C5] flex items-center justify-center shadow-lg border-4 border-white/30">
                      <Users size={48} className="text-white drop-shadow-lg" />
                    </div>
                    <h4 className="text-2xl font-bold mb-2 text-[#0A1930] drop-shadow-sm">{founder.name}</h4>
                    <p className="text-[#3BA5D7] text-base font-semibold mb-2">{founder.role}</p>
                    <div className="h-1 w-12 bg-gradient-to-r from-[#3BA5D7] to-[#2A93C5] rounded-full mx-auto mb-2 opacity-70" />
                  </div>
                ))}
              </div>
            </div>
        </div>

        {/* Current Projects */}
        <div className="mt-16 bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h3 className="text-3xl mb-8 text-center text-[#0A1930]">
            Our <span className="text-[#3BA5D7]">Achievements</span>
          </h3>
          <div className="space-y-6">
            <div className="border-l-4 border-[#3BA5D7] pl-6 py-2">
              <h4 className="text-xl mb-2 text-[#0A1930]">Delivered Product: Automobile Servicing Solution</h4>
              <p className="text-gray-600 mb-3">
                Successfully delivered a comprehensive automobile servicing solution to Jogamaya Motors. 
                This solution streamlines their service operations and enhances customer experience.
              </p>
              <a 
                href="https://jogamayamotors.great-site.net/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#3BA5D7] hover:underline inline-flex items-center gap-2"
              >
                Visit Jogamaya Motors →
              </a>
            </div>
            <div className="border-l-4 border-[#3BA5D7] pl-6 py-2">
              <h4 className="text-xl mb-2 text-[#0A1930]">Current Project: Centralized Logistics Application</h4>
              <p className="text-gray-600 mb-3">
                Currently partnering with North Express, a leading logistics company, to build their centralized 
                application platform. This solution will revolutionize their logistics operations and improve efficiency.
              </p>
              <a 
                href="https://www.northexpress.in/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#3BA5D7] hover:underline inline-flex items-center gap-2"
              >
                Visit North Express →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';

export function Partners() {
  const partners = [
    { name: 'Microsoft', color: '#00A4EF' },
    { name: 'AWS', color: '#FF9900' },
    { name: 'ZOHO', color: '#C8222D' },
    { name: 'Oracle', color: '#F80000' },
    { name: 'Utho Cloud', color: '#3BA5D7' },
    { name: 'Atlassian', color: '#0052CC' },
  ];

  return (
    <section id="partners" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl mb-4 text-[#0A1930]">
            Our <span className="text-[#3BA5D7]">Partners</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We collaborate with industry-leading technology partners to deliver world-class solutions
          </p>
        </div>

        <div className="overflow-hidden relative">
          <motion.div 
            className="flex gap-8"
            animate={{
              x: [0, -100 * partners.length],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 20,
                ease: "linear",
              },
            }}
          >
            {/* Render partners twice for seamless loop */}
            {[...partners, ...partners].map((partner, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg shadow-md p-8 flex items-center justify-center hover:shadow-xl transition-shadow min-w-[200px]"
              >
                <div className="text-center">
                  <div 
                    className="text-2xl mb-2 whitespace-nowrap"
                    style={{ color: partner.color }}
                  >
                    {partner.name}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="mt-16 bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl mb-4 text-[#0A1930]">Become a Partner</h3>
              <p className="text-lg text-gray-600 mb-6">
                Join our network of technology partners and collaborate with us to deliver 
                innovative solutions to clients worldwide.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-[#3BA5D7] mt-1">✓</span>
                  <span>Access to exclusive resources and training</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#3BA5D7] mt-1">✓</span>
                  <span>Co-marketing opportunities</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#3BA5D7] mt-1">✓</span>
                  <span>Dedicated partner support</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#3BA5D7] mt-1">✓</span>
                  <span>Revenue sharing programs</span>
                </li>
              </ul>
            </div>
            <div>
              <motion.img 
                src="https://images.unsplash.com/photo-1745847768380-2caeadbb3b71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBhcnRuZXJzaGlwJTIwaGFuZHNoYWtlfGVufDF8fHx8MTc2NzgwNDYzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Partnership"
                className="rounded-xl shadow-lg"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

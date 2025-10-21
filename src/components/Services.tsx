import { Camera, Video, Plane, CreditCard as Edit, Image, Globe } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Camera,
      title: 'Wildlife Photography',
      description: 'High-resolution wildlife portraits and action shots captured with professional-grade equipment and expert patience.',
      features: ['4K+ Resolution', 'RAW Format', 'Advanced Post-Processing'],
    },
    {
      icon: Video,
      title: 'Cinematic Videography',
      description: 'Stunning 4K/8K video content that tells compelling stories about nature, conservation, and adventure.',
      features: ['4K/8K Video', 'Color Grading', 'Sound Design'],
    },
    {
      icon: Plane,
      title: 'Drone & Aerial',
      description: 'Breathtaking aerial perspectives of landscapes, wildlife migrations, and remote destinations.',
      features: ['Licensed Pilots', '4K Drone Footage', 'FPV Capabilities'],
    },
    {
      icon: Globe,
      title: 'Eco-Tourism Content',
      description: 'Complete destination branding packages for lodges, parks, and tourism boards.',
      features: ['Brand Strategy', 'Social Media Packages', 'Website Assets'],
    },
    {
      icon: Edit,
      title: 'Editing & Post-Production',
      description: 'Professional editing, color grading, and sound design to bring your vision to life.',
      features: ['Color Correction', 'Audio Mixing', 'Motion Graphics'],
    },
    {
      icon: Image,
      title: 'Stock Licensing',
      description: 'Access our extensive library of premium wildlife and nature content for commercial use.',
      features: ['Exclusive Content', 'Flexible Licensing', 'High Resolution'],
    },
  ];

  return (
    <section id="services" className="bg-neutral-50 py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">Our Services</h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mb-6"></div>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Comprehensive visual content solutions for eco-tourism brands and conservation organizations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors">
                  <Icon className="w-7 h-7 text-emerald-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-3">{service.title}</h3>
                <p className="text-neutral-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-neutral-700">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-neutral-900 to-neutral-800 rounded-3xl p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">Custom Packages Available</h3>
          <p className="text-xl text-neutral-300 mb-8 max-w-2xl mx-auto">
            Every project is unique. Let's discuss your specific needs and create a tailored solution.
          </p>
          <a href="#contact" className="inline-block bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-full transition-all text-lg font-medium shadow-lg hover:shadow-emerald-500/50">
            Get Custom Quote
          </a>
        </div>
      </div>
    </section>
  );
}

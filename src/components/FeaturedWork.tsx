import { Quote, ArrowRight } from 'lucide-react';

export default function FeaturedWork() {
  const projects = [
    {
      client: 'African Wildlife Foundation',
      title: 'Conservation Campaign 2024',
      description: 'A powerful documentary series showcasing endangered species and the heroes protecting them across five African countries.',
      image: 'https://images.pexels.com/photos/572861/pexels-photo-572861.jpeg?auto=compress&cs=tinysrgb&w=800',
      testimonial: 'WildLens Media transformed our conservation message into a visual masterpiece that reached millions worldwide.',
      author: 'Sarah Johnson, Director of Communications',
      results: ['5M+ Views', '300% Donation Increase', '15 Media Features'],
    },
    {
      client: 'Serengeti Luxury Lodges',
      title: 'Brand Content Creation',
      description: 'Complete visual overhaul including aerial footage, wildlife photography, and promotional videos for their premium eco-lodges.',
      image: 'https://images.pexels.com/photos/2869696/pexels-photo-2869696.jpeg?auto=compress&cs=tinysrgb&w=800',
      testimonial: 'The drone footage and wildlife content exceeded our expectations. Bookings increased 40% after the campaign launch.',
      author: 'Michael Torres, Marketing Director',
      results: ['40% Booking Increase', '200+ Assets Delivered', 'Award-Winning Campaign'],
    },
    {
      client: 'Amazon Conservation Alliance',
      title: 'Rainforest Documentary',
      description: 'An immersive 4K documentary capturing the biodiversity of the Amazon and the urgent need for protection.',
      image: 'https://images.pexels.com/photos/975771/pexels-photo-975771.jpeg?auto=compress&cs=tinysrgb&w=800',
      testimonial: 'Stunning cinematography that brought our mission to life. The perfect partner for conservation storytelling.',
      author: 'Dr. Elena Martinez, Executive Director',
      results: ['Film Festival Selection', '8M+ Social Reach', 'Policy Change Impact'],
    },
  ];

  return (
    <section className="bg-neutral-900 py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Featured Work</h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mb-6"></div>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto">
            Case studies showcasing our impact with leading conservation organizations and eco-tourism brands
          </p>
        </div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-dense' : ''
              }`}
            >
              <div className={`relative group ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="aspect-video rounded-2xl overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-lg">
                  <span className="font-bold">{project.client}</span>
                </div>
              </div>

              <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                <h3 className="text-3xl font-bold text-white mb-4">{project.title}</h3>
                <p className="text-neutral-400 text-lg mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="bg-neutral-800/50 backdrop-blur-sm rounded-xl p-6 mb-6 border border-neutral-700">
                  <Quote className="w-8 h-8 text-emerald-500 mb-3" />
                  <p className="text-white italic mb-4 leading-relaxed">"{project.testimonial}"</p>
                  <p className="text-neutral-400 text-sm">— {project.author}</p>
                </div>

                <div className="flex flex-wrap gap-4 mb-6">
                  {project.results.map((result, idx) => (
                    <div key={idx} className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg px-4 py-2">
                      <span className="text-emerald-400 font-semibold text-sm">{result}</span>
                    </div>
                  ))}
                </div>

                <button className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors font-medium group">
                  <span>View Full Case Study</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

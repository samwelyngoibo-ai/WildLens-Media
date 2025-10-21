import { useState } from 'react';
import { Play } from 'lucide-react';

type FilterType = 'all' | 'wildlife' | 'destinations' | 'drone' | 'documentary';

interface PortfolioItem {
  id: number;
  title: string;
  category: FilterType;
  image: string;
  type: 'photo' | 'video';
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const portfolioItems: PortfolioItem[] = [
    {
      id: 1,
      title: 'African Elephant Migration',
      category: 'wildlife',
      image: 'sr2.jpg',
      type: 'photo',
    },
    {
      id: 2,
      title: 'Serengeti Aerial View',
      category: 'drone',
      image: 'https://images.pexels.com/photos/2832034/pexels-photo-2832034.jpeg?auto=compress&cs=tinysrgb&w=800',
      type: 'video',
    },
    {
      id: 3,
      title: 'Maldives Paradise',
      category: 'destinations',
      image: 'https://images.pexels.com/photos/3155666/pexels-photo-3155666.jpeg?auto=compress&cs=tinysrgb&w=800',
      type: 'photo',
    },
    {
      id: 4,
      title: 'Amazon Wildlife Documentary',
      category: 'documentary',
      image: 'https://images.pexels.com/photos/2835436/pexels-photo-2835436.jpeg?auto=compress&cs=tinysrgb&w=800',
      type: 'video',
    },
    {
  id: 5,
  title: 'Wildebeest Migration',
  category: 'wildlife',
  image: '/images/wildbeest.jpeg',
  type: 'photo',
}
,
    {
      id: 6,
      title: 'Iceland Northern Lights',
      category: 'destinations',
      image: 'https://images.pexels.com/photos/1933316/pexels-photo-1933316.jpeg?auto=compress&cs=tinysrgb&w=800',
      type: 'photo',
    },
    {
      id: 7,
      title: 'Drone Over Rainforest',
      category: 'drone',
      image: 'https://images.pexels.com/photos/975771/pexels-photo-975771.jpeg?auto=compress&cs=tinysrgb&w=800',
      type: 'video',
    },
    {
      id: 8,
      title: 'Conservation Story',
      category: 'documentary',
      image: 'https://images.pexels.com/photos/1054655/pexels-photo-1054655.jpeg?auto=compress&cs=tinysrgb&w=800',
      type: 'video',
    },
  ];

  const filteredItems = activeFilter === 'all'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeFilter);

  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Wildlife', value: 'wildlife' },
    { label: 'Destinations', value: 'destinations' },
    { label: 'Drone', value: 'drone' },
    { label: 'Documentaries', value: 'documentary' },
  ];

  return (
    <section id="portfolio" className="bg-neutral-900 py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Portfolio</h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mb-6"></div>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto">
            Explore our collection of wildlife photography and cinematic videography from around the world
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`px-6 py-2.5 rounded-full transition-all font-medium ${
                activeFilter === filter.value
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/50'
                  : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                  <span className="text-emerald-400 text-sm uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>
                {item.type === 'video' && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center">
                      <Play className="w-8 h-8 text-white ml-1" fill="white" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-full transition-all text-lg font-medium shadow-lg hover:shadow-emerald-500/50">
            View Full Gallery
          </button>
        </div>
      </div>
    </section>
  );
}

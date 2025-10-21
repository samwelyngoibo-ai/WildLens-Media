import { Calendar, ArrowRight, BookOpen } from 'lucide-react';

export default function Blog() {
  const posts = [
    {
      title: '10 Essential Tips for Wildlife Photography',
      excerpt: 'Master the art of capturing stunning wildlife moments with these professional techniques and camera settings.',
      image: 'https://images.pexels.com/photos/1054655/pexels-photo-1054655.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: 'March 15, 2024',
      category: 'Photography Tips',
      readTime: '8 min read',
    },
    {
  title: '10 Essential Tips for Wildlife Photography',
  excerpt: 'Master the art of capturing stunning wildlife moments with these professional techniques and camera settings.',
  image: '/images/s7.jpg', // make sure this file exists in public/images
  date: 'March 15, 2024',
  category: 'Photography Tips',
  readTime: '8 min read',
},


    {
      title: 'The Future of Eco-Tourism: Sustainable Travel Trends',
      excerpt: 'Exploring how responsible tourism is reshaping the travel industry and protecting natural habitats worldwide.',
      image: 'https://images.pexels.com/photos/3155666/pexels-photo-3155666.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: 'March 10, 2024',
      category: 'Conservation',
      readTime: '6 min read',
    },
    {
      title: 'Behind the Lens: Serengeti Migration Story',
      excerpt: 'An intimate look at the challenges and rewards of documenting one of nature\'s greatest spectacles.',
      image: 'https://images.pexels.com/photos/2832034/pexels-photo-2832034.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: 'March 5, 2024',
      category: 'Travel Stories',
      readTime: '10 min read',
    },
  ];

  return (
    <section className="bg-neutral-50 py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">Insights & Stories</h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mb-6"></div>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Photography tips, conservation stories, and travel guides from our adventures around the world
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <article
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-emerald-500 text-white px-4 py-1.5 rounded-full text-sm font-medium">
                  {post.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-neutral-500 text-sm mb-3">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-3 group-hover:text-emerald-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-neutral-600 mb-4 leading-relaxed">{post.excerpt}</p>
                <button className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 transition-colors font-medium group">
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-full transition-all text-lg font-medium shadow-lg hover:shadow-emerald-500/50">
            View All Articles
          </button>
        </div>
      </div>
    </section>
  );
}

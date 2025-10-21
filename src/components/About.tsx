import { Target, Eye, Leaf, Users, Sparkles, Heart } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="bg-neutral-50 py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">About WildLens Media</h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mb-6"></div>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            We capture and preserve the breathtaking beauty of wildlife and world-class destinations through exceptional visual storytelling.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-8 h-8 text-emerald-500" />
              <h3 className="text-2xl font-bold text-neutral-900">Our Mission</h3>
            </div>
            <p className="text-neutral-600 leading-relaxed">
              WildLens Media empowers eco-tourism brands, wildlife conservation organizations, and global travelers with powerful visual storytelling that inspires awe while promoting sustainability, conservation, and responsible tourism.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <Eye className="w-8 h-8 text-emerald-500" />
              <h3 className="text-2xl font-bold text-neutral-900">Our Vision</h3>
            </div>
            <p className="text-neutral-600 leading-relaxed">
              To become a globally recognized leader in wildlife and tourism visual content creation, known for merging artistic excellence with ecological responsibility and cutting-edge technology.
            </p>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-bold text-neutral-900 text-center mb-12">Core Values</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-500 transition-colors">
                <Sparkles className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-xl font-bold text-neutral-900 mb-2">Excellence</h4>
              <p className="text-neutral-600">High-quality, impactful visual content that exceeds expectations</p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-500 transition-colors">
                <Leaf className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-xl font-bold text-neutral-900 mb-2">Sustainability</h4>
              <p className="text-neutral-600">Promoting eco-friendly practices through compelling storytelling</p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-500 transition-colors">
                <Sparkles className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-xl font-bold text-neutral-900 mb-2">Innovation</h4>
              <p className="text-neutral-600">Leveraging drones, 4K/8K video, and VR technology</p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-500 transition-colors">
                <Users className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-xl font-bold text-neutral-900 mb-2">Collaboration</h4>
              <p className="text-neutral-600">Partnering with brands and NGOs to amplify impact</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl p-12 text-center text-white">
          <Heart className="w-12 h-12 mx-auto mb-4" />
          <h3 className="text-3xl font-bold mb-4">More Than Photography</h3>
          <p className="text-xl leading-relaxed max-w-3xl mx-auto opacity-95">
            WildLens Media is a movement to connect people with nature through powerful storytelling.
            By merging art, technology, and sustainability, we're trusted partners for eco-tourism, conservation, and global media.
          </p>
        </div>
      </div>
    </section>
  );
}

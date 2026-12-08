'use client';

import { useState, useMemo, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navigation from '@/components/sections/navigation';
import Footer from '@/components/sections/footer';
import { Search, MapPin, Filter, Grid, List, Home, Users, TreePine, ArrowRight, ChevronDown } from 'lucide-react';
import RealScoutAdvancedSearch from '@/components/RealScoutAdvancedSearch';
import RealScoutYourListings from '@/components/RealScoutYourListings';
import PropertyCategories from '@/components/sections/property-categories';
import FeaturedCommunities from '@/components/sections/featured-communities';
import { PostHeroOfficeListings } from '@/components/sections/post-hero-office-listings';

import { PhotoBackdrop } from '@/components/sections/photo-backdrop';
import { VISTAS_NEIGHBORHOODS } from '@/constants/vistas-neighborhoods';
// Debounce utility function
const debounce = (func: Function, wait: number) => {
  let timeout: NodeJS.Timeout;
  return function executedFunction(...args: any[]) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

const allCommunities = VISTAS_NEIGHBORHOODS.map((hood) => {
  const accessLabel = hood.access.toLowerCase().includes('gated')
    ? 'Gated'
    : hood.access.toLowerCase().includes('not gated')
      ? 'Open access'
      : 'Access varies';
  return {
    id: hood.slug,
    name: hood.name,
    description: hood.headline,
    detail: `${hood.builder ?? 'Builder varies'} · ${hood.homeCount} · ${hood.sizes}`,
    image: hood.heroImage,
    features: [accessLabel, hood.stories, hood.homeType, hood.styleNote].filter(Boolean),
    category: accessLabel,
  };
});

const categories = ['All', 'Gated', 'Open access', 'Access varies'];

export default function CommunitiesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  // Optimized click handlers using useCallback
  const handleCategoryClick = useCallback((category: string) => {
    setSelectedCategory(category);
  }, []);

  const handleFilterToggle = useCallback(() => {
    setShowFilters(!showFilters);
  }, [showFilters]);

  const handleViewModeChange = useCallback((mode: 'grid' | 'list') => {
    setViewMode(mode);
  }, []);

  const handleSearchChange = useMemo(() => 
    debounce((e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchTerm(e.target.value);
    }, 300), []
  );

  const filteredCommunities = useMemo(() => {
    return allCommunities.filter(community => {
      const matchesSearch = community.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           community.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || community.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* V0 Hero Section */}
      <section className="bg-ink-950 text-white py-24 relative overflow-hidden">
        <PhotoBackdrop src="/images/heroes/hero-communities.jpg" position="center" priority />

        

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            {/* V0 Brand Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-8 py-4 text-blue-200 font-medium mb-8 shadow-lg hover:bg-white/20 hover:shadow-xl transition-all duration-300 hover:scale-105">
              <MapPin className="w-6 h-6" />
              <span>The Vistas Summerlin | Homes by Dr. Jan Duffy</span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold mb-8 bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
              Discover The Vistas Communities
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed mb-12">
              Dr. Jan Duffy tracks The Vistas Summerlin across all subcommunities in Summerlin West
              (ZIP 89138). Compare builders, home counts, and access details, then tour with
              flexible scheduling that works around your calendar.
            </p>
            
            {/* V0 Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search The Vistas communities..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-300 shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <PostHeroOfficeListings
        title="Current Luxury Homes for Sale in The Vistas Summerlin Communities"
        description="Explore our curated selection of luxury homes across The Vistas Summerlin's prestigious communities. Each property offers exceptional value with premium amenities and access to world-class community features."
        sort-order="STATUS_AND_SIGNIFICANT_CHANGE"
        bandKey="communities-index-post-hero"
      />

      {/* SEO Content Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8 text-center">
              The Vistas Summerlin Communities: Luxury Living at Its Finest
            </h2>
            
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
              <p className="text-xl mb-6">
                The Vistas includes distinct subcommunities with different builders, plan sizes, and
                access rules. Start with <Link href="/communities/portofino" className="text-blue-600 hover:text-blue-800 font-semibold underline">Portofino</Link>,{' '}
                <Link href="/communities/kingwood" className="text-blue-600 hover:text-blue-800 font-semibold underline">Kingwood</Link>,{' '}
                <Link href="/communities/canterra" className="text-blue-600 hover:text-blue-800 font-semibold underline">Canterra</Link>, and{' '}
                <Link href="/communities/barrington" className="text-blue-600 hover:text-blue-800 font-semibold underline">Barrington</Link>, then compare the full list below before you tour.
              </p>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-8">
                Latest Summerlin Community News
              </h3>
              
              <p className="mb-6">
                Stay informed about the latest developments in Summerlin communities. Recent neighborhood spotlights include 
                <a href="https://summerlin.com/blog/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 font-semibold underline">Mockingbird by Lennar</a>, 
                <a href="https://summerlin.com/blog/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 font-semibold underline">Ascension by Toll Brothers</a>, and 
                <a href="https://summerlin.com/blog/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 font-semibold underline">Edgewood by Tri Pointe Homes</a>. 
                These new developments showcase the continued growth and innovation in Summerlin's master-planned community.
              </p>
              
              <p className="mb-6">
                Fact-checked neighborhood pages cover builders and plan ranges for pockets such as{' '}
                <Link href="/communities/barrington" className="text-blue-600 hover:text-blue-800 font-semibold underline">Barrington</Link>,{' '}
                <Link href="/communities/kingwood" className="text-blue-600 hover:text-blue-800 font-semibold underline">Kingwood</Link>,{' '}
                <Link href="/communities/santalina" className="text-blue-600 hover:text-blue-800 font-semibold underline">Santalina</Link>,{' '}
                <Link href="/communities/sonesta" className="text-blue-600 hover:text-blue-800 font-semibold underline">Sonesta</Link>, and{' '}
                <Link href="/communities/vistas" className="text-blue-600 hover:text-blue-800 font-semibold underline">The Vistas village hub</Link>.
                Confirm square footage, dues, and SID balances on the MLS sheet for any specific address.
              </p>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-8">
                Luxury Homes for Sale Across All Communities
              </h3>
              
              <p className="mb-6">
                Live MLS inventory is in the listings widget above — prices move with the market, so
                use RealScout rather than a static range. Village amenities include the community
                center at 11312 Parkside Way and Summerlin trail connections. Browse listings above
                or <Link href="/market-reports" className="text-blue-600 hover:text-blue-800 font-semibold underline">view market trends</Link>.
              </p>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-8">
                Downtown Summerlin Lifestyle & Entertainment
              </h3>
              
              <p className="mb-6">
                The Vistas Summerlin residents enjoy easy access to <a href="https://summerlin.com/blog/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 font-semibold underline">Downtown Summerlin</a>, 
                a premier lifestyle and entertainment hub featuring world-class restaurants, retail shopping, and entertainment venues. 
                Recent community highlights include celebrations for the Little League World Series Champions and exciting new additions 
                arriving at Downtown Summerlin, making it an even more vibrant destination for residents.
              </p>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-8">
                The Vistas Community Center & Amenities
              </h3>
              
              <p className="mb-6">
                The Vistas Community Center at 11312 Parkside Way includes courts, fields, and
                green space. Summerlin also publishes a trail network connecting villages and parks.
                See the <Link href="/vistas/parks" className="text-blue-600 hover:text-blue-800 font-semibold underline">parks guide</Link> and{' '}
                <Link href="/vistas/outdoor-recreation" className="text-blue-600 hover:text-blue-800 font-semibold underline">outdoor recreation guide</Link> for details.
              </p>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-8">
                The Vistas Summerlin HOA and Community Features
              </h3>
              
              <p className="mb-6">
                Master assessments differ across Summerlin West, North, and South, and many
                neighborhoods add sub-association dues plus Special Improvement District (SID)
                balances. Use the{' '}
                <Link href="/vistas/hoa-fees" className="text-blue-600 hover:text-blue-800 font-semibold underline">HOA and SID guide</Link>{' '}
                and confirm school zoning by address in the{' '}
                <Link href="/vistas/schools" className="text-blue-600 hover:text-blue-800 font-semibold underline">schools guide</Link>.
              </p>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-8">
                Expert Real Estate Services for The Vistas Communities
              </h3>
              
              <p className="mb-6">
                Dr. Jan Duffy specializes in The Vistas Summerlin real estate market, offering 
                personalized service with flexible scheduling that works around your lifestyle. 
                With over 12 years of experience and an office located at 11312 Parkside Way, 
                Dr. Duffy provides expert guidance for buying or selling in any of The Vistas 
                subcommunities.
              </p>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-8">
                Contact Dr. Jan Duffy for Community Expertise
              </h3>
              
              <p className="mb-6">
                Ready to explore luxury homes in The Vistas Summerlin communities? Contact Dr. Jan Duffy 
                at (702) 500-0607 for expert guidance on finding your perfect home in The Vistas. 
                Her deep knowledge of each subcommunity ensures you'll find the ideal match for 
                your lifestyle and investment goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Controls */}
      <section className="bg-white border-b py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryClick(category)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* View Controls */}
            <div className="flex items-center gap-4">
              <button
                onClick={handleFilterToggle}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span>Filters</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>
              
              <div className="flex border border-gray-300 rounded-xl overflow-hidden">
                <button
                  onClick={() => handleViewModeChange('grid')}
                  aria-label="Grid view"
                  title="Grid view"
                  className={`p-3 transition-colors ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleViewModeChange('list')}
                  aria-label="List view"
                  title="List view"
                  className={`p-3 transition-colors ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-6 p-6 bg-gray-50 rounded-2xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="price-range-filter" className="block text-sm font-semibold text-gray-700 mb-2">Price Range</label>
                  <select id="price-range-filter" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Any Price</option>
                    <option>$500K - $750K</option>
                    <option>$750K - $1M</option>
                    <option>$1M - $1.5M</option>
                    <option>$1.5M+</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="homes-available-filter" className="block text-sm font-semibold text-gray-700 mb-2">Homes Available</label>
                  <select id="homes-available-filter" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Any Amount</option>
                    <option>1-5 Homes</option>
                    <option>6-10 Homes</option>
                    <option>11-15 Homes</option>
                    <option>16+ Homes</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="features-filter" className="block text-sm font-semibold text-gray-700 mb-2">Features</label>
                  <select id="features-filter" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Any Features</option>
                    <option>Gated Community</option>
                    <option>Mountain Views</option>
                    <option>Pool</option>
                    <option>Fitness Center</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Communities Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Results Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                {filteredCommunities.length} Communities Found
              </h2>
              <p className="text-gray-600 mt-2">
                {selectedCategory !== 'All' && `in ${selectedCategory} category`}
              </p>
            </div>
          </div>

          {/* Communities Grid */}
          <div className={`grid gap-8 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-1'
          }`}>
            {filteredCommunities.map((community) => (
              <div
                key={community.id}
                className={`bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105 ${
                  viewMode === 'list' ? 'flex' : ''
                }`}
              >
                {/* Community Image */}
                <div className={`relative ${viewMode === 'list' ? 'w-80 h-64' : 'h-64'}`}>
                  <Image
                    src={community.image}
                    alt={community.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      community.category === 'Gated'
                        ? 'bg-blue-100 text-blue-800'
                        : community.category === 'Open access'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {community.category}
                    </span>
                  </div>
                </div>

                {/* Community Content */}
                <div className={`p-8 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{community.name}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{community.description}</p>
                  
                  <div className="mb-4">
                    <div className="flex items-start space-x-2 text-gray-700">
                      <Home className="w-4 h-4 mt-1 shrink-0" />
                      <span className="text-sm leading-relaxed">{community.detail}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {community.features.slice(0, 3).map((feature) => (
                        <span
                          key={feature}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                        >
                          {feature}
                        </span>
                      ))}
                      {community.features.length > 3 && (
                        <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                          +{community.features.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Link
                    href={`/communities/${community.id}`}
                    className="flex items-center justify-center space-x-2 w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                  >
                    <span>Explore {community.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredCommunities.length === 0 && (
            <div className="text-center py-16">
              <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No communities found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search criteria</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
                className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Property Categories Section */}
      <PropertyCategories />

      {/* Featured Communities Section */}
      <FeaturedCommunities />

      {/* RealScout Integration */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Ready to Find Your Dream Home?
            </h2>
            <p className="text-xl text-gray-600">
              Use our advanced search tools to find the perfect property in The Vistas
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Advanced Property Search</h3>
              <p className="text-gray-600 mb-6">
                Search all available properties across The Vistas communities with detailed filters.
              </p>
              <RealScoutAdvancedSearch />
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Your Saved Listings</h3>
              <p className="text-gray-600 mb-6">
                View and manage your saved properties and get updates on price changes.
              </p>
              <RealScoutYourListings />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

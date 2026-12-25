import { useGallery } from '../../useGallery';
import LocationCard from '../molecules/LocationCard';
import { destinations } from '../../destinations';

function TopLocations() {
  const locations = destinations.slice(0, 6);
  
  const { containerRef, visible: visibleLocations, nextPage, prevPage } = useGallery(locations);

  return (
    <section className="travel-block TopLocations py-12 bg-white w-full">
      <div className="w-full px-4 md:px-8 lg:px-12">
        <div className="flex justify-between items-center mb-6">
          <div className="text-left">
            <h2 className="text-xl font-bold text-left">Top Destinations in Blitar</h2>
            <p className="text-sm text-gray-500 text-left">Discover the most beautiful places in Blitar region</p>
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={prevPage}
              className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-all duration-300"
              aria-label="Previous page"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </button>
            <button 
              onClick={nextPage}
              className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center hover:bg-red-700 transition-all duration-300"
              aria-label="Next page"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>

        <div className="overflow-hidden relative">
          <div ref={containerRef} className="photo-rail grid grid-cols-1 sm:grid-cols-3 gap-4">
          {visibleLocations.map(location => (
            <LocationCard 
              key={location.id}
              image={location.image}
              title={location.title}
            />
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TopLocations;

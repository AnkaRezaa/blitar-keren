import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import LocationCard from '../molecules/LocationCard';

import { destinations } from '../../destinations';
import { useSaved } from '../../useSaved';
function DestinationGrid() {
  const navigate = useNavigate();
  const location = useLocation();
  const [filteredDestinations, setFilteredDestinations] = useState([]);
  const [searchParams, setSearchParams] = useState(null);
  
  const [saved] = useSaved();
  const [onlySaved, setOnlySaved] = useState(false);

  // Mengambil parameter pencarian dari localStorage saat komponen dimuat atau saat location.state berubah
  useEffect(() => {
    setOnlySaved(false);
    setCurrentPage(1);
    const storedSearchParams = localStorage.getItem('destinationSearchParams');
    if (storedSearchParams) {
      const parsedParams = JSON.parse(storedSearchParams);
      setSearchParams(parsedParams);
      
      // Filter destinations based on search parameters
      filterDestinations(parsedParams);
    } else {
      // If there are no search parameters, display all destinations
      setFilteredDestinations(destinations);
    }
  }, [location.state]); // Add location.state as a dependency to trigger re-render
  
  // Function to filter destinations based on search parameters
  const filterDestinations = (params) => {
    let results = [...destinations];
    
    // Filter based on search query (destination name)
    if (params.query && params.query.trim() !== '') {
      const query = params.query.toLowerCase().trim();
      results = results.filter(dest => 
        dest.title.toLowerCase().includes(query) || 
        dest.subtitle.toLowerCase().includes(query) ||
        (dest.description && dest.description.toLowerCase().includes(query))
      );
    }
    
    // Reset page to 1 when performing a new search
    setCurrentPage(1);
    setFilteredDestinations(results);
  };
  
  const [currentPage, setCurrentPage] = useState(1);
  const destinationsPerPage = onlySaved ? destinations.length : 9;
  const results = onlySaved ? destinations.filter(place => saved.includes(place.title)) : filteredDestinations;
  const totalPages = Math.ceil(results.length / destinationsPerPage);
  
  const handlePageChange = (page) => {
    setCurrentPage(page);
    document.getElementById('catalogue').scrollIntoView();
  };
  
  // Calculate destinations displayed on the current page
  const currentDestinations = results.slice(
    (currentPage - 1) * destinationsPerPage,
    currentPage * destinationsPerPage
  );

  return (
    <section id="catalogue" className="travel-block py-12 bg-white w-full">
      <div className="w-full px-4 md:px-8 lg:px-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-center">Explore All Destinations in Blitar</h2>
          <p className="text-gray-500 text-center mt-2">Discover the historical and natural beauty of East Java's cultural treasure</p>
          
          <div className="save-filter">
            <button aria-pressed={!onlySaved} onClick={() => {setOnlySaved(false);setCurrentPage(1);}}>Explore</button>
            <button aria-pressed={onlySaved} onClick={() => {setOnlySaved(true);setCurrentPage(1);}}>♥ Saved ({saved.length})</button>
          </div>
          {!onlySaved && searchParams && searchParams.query && (
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="text-sm font-medium text-gray-800">Search results for:</span>
                {searchParams.query && (
                  <span className="px-2 py-1 bg-white rounded-full text-xs text-gray-800 border border-gray-200">
                    "{searchParams.query}"
                  </span>
                )}
                <button 
                  className="px-2 py-1 text-xs text-red-600 hover:text-red-800 hover:underline"
                  onClick={() => {
                    localStorage.removeItem('destinationSearchParams');
                    setSearchParams(null);
                    setFilteredDestinations(destinations);
                    // Trigger re-render with navigate
                    navigate('/destination', { replace: true, state: { refresh: Date.now() } });
                  }}
                >
                  Clear search
                </button>
              </div>
              <p className="text-sm text-center mt-2 text-gray-800">
                Found {filteredDestinations.length} destination{filteredDestinations.length !== 1 ? 's' : ''}
              </p>
            </div>
          )}
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {currentDestinations.map(destination => (
              <div key={destination.id}>
                <LocationCard 
                  image={destination.image}
                  title={destination.title}
                  subtitle={destination.subtitle}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No results</h3>
            <p className="mt-1 text-sm text-gray-500">{onlySaved ? 'Tap the heart on a destination to save it here.' : 'No destinations match your search criteria.'}</p>
          </div>
        )}
        
        {/* Pagination */}
        {results.length > destinationsPerPage && (
          <div className="flex justify-center mt-8">
            <nav className="inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
              <button
                onClick={() => handlePageChange(currentPage > 1 ? currentPage - 1 : 1)}
                disabled={currentPage === 1}
                className={`relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium ${currentPage === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                &laquo; Prev
              </button>
              
              {[...Array(totalPages).keys()].map(number => (
                <button
                  key={number + 1}
                  onClick={() => handlePageChange(number + 1)}
                  className={`relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium ${currentPage === number + 1 ? 'text-[#CC1720] bg-red-50 border-red-500 z-10' : 'text-gray-500 hover:bg-gray-50'}`}
                >
                  {number + 1}
                </button>
              ))}
              
              <button
                onClick={() => handlePageChange(currentPage < totalPages ? currentPage + 1 : totalPages)}
                disabled={currentPage === totalPages}
                className={`relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium ${currentPage === totalPages ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                Next &raquo;
              </button>
            </nav>
          </div>
        )}
        

      </div>
    </section>
  );
}

export default DestinationGrid;

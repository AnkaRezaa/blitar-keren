import { useGallery } from '../../useGallery';
import BeachCard from '../molecules/BeachCard';

import pantaiTambakrejo from '../../assets/images/pantai_Tambakrejo.jpg';
import pantaiSerang from '../../assets/images/pantai-serang.jpg';
import pantaiJolosutro from '../../assets/images/Pantai-Jolosutro.jpg';
import pantaiPangi from '../../assets/images/pangi.jpg';
import pantaiPasur from '../../assets/images/pantaipasur.jpg';
import pantaiPehPulo from '../../assets/images/pantai-peh-pulo.jpg';

function TopBeaches() {
  const beaches = [
    {
      id: 1,
      image: pantaiTambakrejo,
      title: "Tambakrejo Beach"
    },
    {
      id: 2,
      image: pantaiSerang,
      title: "Serang Beach"
    },
    {
      id: 3,
      image: pantaiJolosutro,
      title: "Jolosutro Beach"
    },
    {
      id: 4,
      image: pantaiPangi,
      title: "Pangi Beach"
    },
    {
      id: 5,
      image: pantaiPasur,
      title: "Pasur Beach"
    },
    {
      id: 6,
      image: pantaiPehPulo,
      title: "Peh Beach"
    }
  ];
  
  const { containerRef, visible: visibleBeaches, nextPage, prevPage } = useGallery(beaches);

  return (
    <section className="travel-block TopBeaches py-12 bg-white w-full">
      <div className="w-full px-4 md:px-8 lg:px-12">
        <div className="flex justify-between items-center mb-6">
          <div className="text-left">
            <h2 className="text-xl font-bold text-left">Top Beaches in Blitar</h2>
            <p className="text-sm text-gray-500 text-left">Explore the beautiful coastline of Blitar</p>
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
          {visibleBeaches.map((beach) => (
            <BeachCard
              key={beach.id}
              image={beach.image}
              title={beach.title}
            />
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TopBeaches;

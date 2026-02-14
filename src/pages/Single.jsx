import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";


export const Single = () =>{
  const { type, theId } = useParams();
  const { store, dispatch } =useGlobalReducer();

  
  useEffect(() => {
    dispatch({ type: 'set_loading', payload: true });
    
    fetch(`https://www.swapi.tech/api/${type}/${theId}`)
      .then(res => res.json())
      .then(data => {
        const itemData = {
          ...data.result.properties,
          description: data.result.description || ''
        };
        
        switch(type) {
          case 'people':
            dispatch({ type: 'set_current_person', payload: itemData });
            break;
          case 'vehicles':
            dispatch({ type: 'set_current_vehicle', payload: itemData });
            break;
          case 'planets':
            dispatch({ type: 'set_current_planet', payload: itemData });
            break;
        }
        dispatch({ type: 'set_loading', payload: false });
      })
      .catch(err => {
        console.error(err);
        dispatch({ type: 'set_error', payload: 'Error loading data' });
        dispatch({ type: 'set_loading', payload: false });
      });

    return () => {
      // Limpiar al desmontar
      switch(type) {
        case 'people':
          dispatch({ type: 'set_current_person', payload: null });
          break;
        case 'vehicles':
          dispatch({ type: 'set_current_vehicle', payload: null });
          break;
        case 'planets':
          dispatch({ type: 'set_current_planet', payload: null });
          break;
      }
    };
  }, [type, theId]);

  const currentItem = type === 'people' ? store.currentPerson :
                      type === 'vehicles' ? store.currentVehicle :
                      store.currentPlanet;

  const imageUrl = `https://starwars-visualguide.com/assets/img/${type === 'people' ? 'characters' : type}/${theId}.jpg`;

  if (store.loading) {
    return (
      <div className="container text-center py-5">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!currentItem) {
    return (
      <div className="container text-center py-5">
        <h2>Item not found</h2>
        <Link to="/" className="btn btn-primary mt-3">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <Link to="/" className="btn btn-outline-secondary mb-4">
        <i className="fa-solid fa-arrow-left me-2"></i>
        Back
      </Link>

      <div className="card shadow">
        <div className="row g-0">
          <div className="col-md-4">
            <img 
              src={imageUrl} 
              className="img-fluid rounded-start" 
              alt={currentItem.name}
              style={{ height: '100%', objectFit: 'cover' }}
              onError={(e) => {
                e.target.src = 'https://starwars-visualguide.com/assets/img/placeholder.jpg';
              }}
            />
          </div>
          <div className="col-md-8">
            <div className="card-body">
              <h1 className="card-title mb-4">{currentItem.name}</h1>
              
              {type === 'people' && (
                <div className="row">
                  <div className="col-sm-6">
                    <p><strong>Gender:</strong> {currentItem.gender || 'n/a'}</p>
                    <p><strong>Hair Color:</strong> {currentItem.hair_color || 'n/a'}</p>
                    <p><strong>Eye Color:</strong> {currentItem.eye_color || 'n/a'}</p>
                    <p><strong>Birth Year:</strong> {currentItem.birth_year || 'n/a'}</p>
                  </div>
                  <div className="col-sm-6">
                    <p><strong>Height:</strong> {currentItem.height || 'n/a'} cm</p>
                    <p><strong>Mass:</strong> {currentItem.mass || 'n/a'} kg</p>
                    <p><strong>Skin Color:</strong> {currentItem.skin_color || 'n/a'}</p>
                  </div>
                </div>
              )}

              {type === 'vehicles' && (
                <div className="row">
                  <div className="col-sm-6">
                    <p><strong>Model:</strong> {currentItem.model || 'n/a'}</p>
                    <p><strong>Vehicle Class:</strong> {currentItem.vehicle_class || 'n/a'}</p>
                    <p><strong>Manufacturer:</strong> {currentItem.manufacturer || 'n/a'}</p>
                  </div>
                  <div className="col-sm-6">
                    <p><strong>Cost:</strong> {currentItem.cost_in_credits || 'n/a'} credits</p>
                    <p><strong>Length:</strong> {currentItem.length || 'n/a'} m</p>
                    <p><strong>Crew:</strong> {currentItem.crew || 'n/a'}</p>
                    <p><strong>Passengers:</strong> {currentItem.passengers || 'n/a'}</p>
                  </div>
                </div>
              )}

              {type === 'planets' && (
                <div className="row">
                  <div className="col-sm-6">
                    <p><strong>Climate:</strong> {currentItem.climate || 'n/a'}</p>
                    <p><strong>Terrain:</strong> {currentItem.terrain || 'n/a'}</p>
                    <p><strong>Population:</strong> {currentItem.population || 'n/a'}</p>
                  </div>
                  <div className="col-sm-6">
                    <p><strong>Diameter:</strong> {currentItem.diameter || 'n/a'} km</p>
                    <p><strong>Gravity:</strong> {currentItem.gravity || 'n/a'}</p>
                    <p><strong>Orbital Period:</strong> {currentItem.orbital_period || 'n/a'} days</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
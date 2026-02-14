import { useEffect } from "react";
import { Card } from "../components/Card";
import useGlobalReducer from "../hooks/useGlobalReducer";


export const Home = ()=> {
  const { store, dispatch } = useGlobalReducer();

  useEffect(() => {
    // personas
    fetch("https://www.swapi.tech/api/people?page=1&limit=10")
      .then(res => res.json())
      .then(data => {
        dispatch({ type: 'set_people', payload: data.results });
      })
      .catch(err => console.error(err));

    // vehculos
    fetch("https://www.swapi.tech/api/vehicles?page=1&limit=10")
      .then(res => res.json())
      .then(data => {
        dispatch({ type: 'set_vehicles', payload: data.results });
      })
      .catch(err => console.error(err));

    //planetas
    fetch("https://www.swapi.tech/api/planets?page=1&limit=10")
      .then(res => res.json())
      .then(data => {
        dispatch({ type: 'set_planets', payload: data.results });
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4" style={{ color: '#ffc107', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
        <i className="fa-solid fa-jedi me-2"></i>
        STAR WARS
        <i className="fa-solid fa-jedi ms-2"></i>
      </h1>
      
      {/* Personajes */}
      <section className="mb-5">
        <h2 className="mb-3 border-bottom pb-2" style={{ color: '#0d6efd' }}>
          <i className="fa-solid fa-users me-2"></i>
          Characters
        </h2>
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
          {store.people.map((person) => (
            <div key={person.uid} className="col">
              <Card 
                item={person}
                type="people"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Vehiculos */}
      <section className="mb-5">
        <h2 className="mb-3 border-bottom pb-2" style={{ color: '#198754' }}>
          <i className="fa-solid fa-car me-2"></i>
          Vehicles
        </h2>
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
          {store.vehicles.map((vehicle) => (
            <div key={vehicle.uid} className="col">
              <Card 
                item={vehicle}
                type="vehicles"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Planetas */}
      <section className="mb-5">
        <h2 className="mb-3 border-bottom pb-2" style={{ color: '#dc3545' }}>
          <i className="fa-solid fa-globe me-2"></i>
          Planets
        </h2>
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
          {store.planets.map((planet) => (
            <div key={planet.uid} className="col">
              <Card 
                item={planet}
                type="planets"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
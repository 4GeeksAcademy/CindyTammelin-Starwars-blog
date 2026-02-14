export const initialStore = () => {
  return {
    // Datos de la Api
    people: [],
    vehicles: [],
    planets: [],
   
    currentPerson: null,
    currentVehicle: null,
    currentPlanet: null,
   
    favorites: [],
    
    loading: false,
    error: null
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case 'set_people':
      return {
        ...store,
        people: action.payload
      };
    
    case 'set_vehicles':
      return {
        ...store,
        vehicles: action.payload
      };
    
    case 'set_planets':
      return {
        ...store,
        planets: action.payload
      };
    
    case 'set_current_person':
      return {
        ...store,
        currentPerson: action.payload
      };
    
    case 'set_current_vehicle':
      return {
        ...store,
        currentVehicle: action.payload
      };
    
    case 'set_current_planet':
      return {
        ...store,
        currentPlanet: action.payload
      };
    
    case 'add_favorite':
      // Verificar si ya existe
      const exists = store.favorites.some(fav => fav.uid === action.payload.uid && fav.type === action.payload.type);
      if (!exists) {
        return {
          ...store,
          favorites: [...store.favorites, action.payload]
        };
      }
      return store;
    
    case 'remove_favorite':
      return {
        ...store,
        favorites: store.favorites.filter(fav => !(fav.uid === action.payload.uid && fav.type === action.payload.type))
      };
    
    case 'set_loading':
      return {
        ...store,
        loading: action.payload
      };
    
    case 'set_error':
      return {
        ...store,
        error: action.payload
      };
    
    default:
      return store;
  }
}
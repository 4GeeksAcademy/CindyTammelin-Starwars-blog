import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import PropTypes from 'prop-types';



export const Card = ({ item, type }) =>{
  const { store, dispatch } = useGlobalReducer();
  
  const isFavorite = store.favorites.some(fav=> fav.uid === item.uid && fav.type===type);

  
  const imageUrl = `https://starwars-visualguide.com/assets/img/${type === 'people' ? 'characters' : type}/${item.uid}.jpg`;

  const toggleFavorite = () => {
    if (isFavorite) {
      dispatch({
        type: 'remove_favorite',
        payload: { uid: item.uid, type }
      });
    } else {
      dispatch({
        type: 'add_favorite',
        payload: {
          uid: item.uid,
          name: item.name,
          type
        }
      });
    }
  };


  return (
    <div className="card h-100 shadow-sm">
      <img 
        src={imageUrl} 
        className="card-img-top" 
        alt={item.name}
        style={{ height: '200px', objectFit: 'cover' }}
        onError={(e) => {
          e.target.src = 'https://starwars-visualguide.com/assets/img/placeholder.jpg';
        }}
      />
      <div className="card-body">
        <h5 className="card-title">{item.name}</h5>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <Link to={`/${type}/${item.uid}`} className="btn btn-outline-primary btn-sm">
            Learn more!
          </Link>
          <button 
            className={`btn btn-sm ${isFavorite ? 'btn-danger' : 'btn-outline-warning'}`}
            onClick={toggleFavorite}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <i className={`fa-${isFavorite ? 'solid fa-trash-can' : 'regular fa-star'}`}></i>
            {isFavorite && <span className="ms-1">Remove</span>}
          </button>
        </div>
      </div>
    </div>
  );
};

Card.propTypes = {
  item: PropTypes.shape({
    uid: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired
  }).isRequired,
  type: PropTypes.oneOf(['people', 'vehicles', 'planets']).isRequired
};
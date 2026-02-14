import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { useState } from "react";

export const Navbar = () =>{
  const { store, dispatch } = useGlobalReducer();
  const [showDropdown, setShowDropdown] = useState(false);

  const removeFavorite = (favorite)=> {
    dispatch({
      type: 'remove_favorite',
      payload: favorite
    });
  };


  
  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <div className="container-fluid">
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <img 
            src="https://logodownload.org/wp-content/uploads/2015/12/star-wars-logo-3-1.png" 
            alt="Star Wars" 
            height="40"
            className="me-2"
          />
          <span className="text-warning">Databank</span>
        </Link>
        
        <div className="dropdown">
          <button 
            className="btn btn-warning dropdown-toggle" 
            type="button" 
            onClick={() => setShowDropdown(!showDropdown)}
          >
            Favorites <span className="badge bg-dark ms-2">{store.favorites.length}</span>
          </button>
          
          {showDropdown && (
            <div className="dropdown-menu show" style={{ position: 'absolute', inset: '0px auto auto 0px', margin: '0px', transform: 'translate(-120px, 40px)' }}>
              {store.favorites.length === 0 ? (
                <span className="dropdown-item text-muted">No favorites yet</span>
              ) : (
                store.favorites.map((fav, index) => (
                  <div key={index} className="dropdown-item d-flex justify-content-between align-items-center p-2">
                    <Link 
                      to={`/${fav.type}/${fav.uid}`} 
                      className="text-decoration-none text-dark flex-grow-1"
                      onClick={() => setShowDropdown(false)}
                    >
                      {fav.name}
                    </Link>
                    <i 
                      className="fa-solid fa-trash-can text-danger ms-2" 
                      style={{ cursor: 'pointer' }}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        removeFavorite(fav);
                      }}
                    ></i>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
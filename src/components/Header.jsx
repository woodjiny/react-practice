import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell as faBellRegular, faBasketShopping as faBasketShoppingSolid, faSearch as faSearchSolid} from '@fortawesome/free-solid-svg-icons';
import Button from './UI/Button';
import { useContext } from 'react';
import CartContext from './store/CartContext';
import UserProgressContext from './store/UserProgressContext';


export default function Header() {
 const cartCtx= useContext(CartContext);
 const userProgressCtx= useContext(UserProgressContext);

 const totalCartItems = cartCtx.items.reduce((total, item) => {
    return total + item.quantity; 
 },0) ;

 function handleShowcart(){
 userProgressCtx.showCart();

 }
    return (
        <header className="header">
            
            <div className="header-content">
                <h1 className="header-title">Olvos</h1>
            </div>

            <div>
             <form className="search-form">
                    <input type="text" placeholder="Buscar..." className="search-input" />
                    <button type="submit" className="search-button">
                    <FontAwesomeIcon icon={faSearchSolid} />
                    </button>
                </form>
            </div>

     <div className="header-icons">
        <Button className="icon-button">
        <FontAwesomeIcon icon={faBellRegular} className="icon" />
        </Button>
        
     <Button textOnly onClick={handleShowcart}className="icon-button">
        <FontAwesomeIcon icon={faBasketShoppingSolid} className="icon" />
        <span className="cart-count">({totalCartItems})</span>
      </Button>
     </div>

           
            
        </header>
    );
}

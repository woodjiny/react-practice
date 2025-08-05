import Header from "./components/Header"
import Card from "./components/Card";
import Banner from "./components/Banner";
import img1 from "./assets/images/img1.jpg";
import img2 from "./assets/images/img2.jpg";
import img3 from "./assets/images/img3.jpg";
import img4 from "./assets/images/img4.jpg";
import Meals from "./components/Meals";
import { CartContextProvider } from "./components/store/CartContext";
import { UserProgressContextProvider } from "./components/store/UserProgressContext";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";

function App() {
    return (
     <UserProgressContextProvider>
        < CartContextProvider>
            <Header />
            <Cart/>
            <Checkout/>
            <Banner/>
            <div className="card-section">
                <Card 
                    imageSrc={img1} 
                    title="Delicias culinarias" 
                    description="Descubre una explosión de sabores con nuestros platos exclusivos"
                    className="card-1"
                />
                <Card 
                    imageSrc={img2} 
                    title="Gourmet en Cada Rincón" 
                    description="Disfruta de una experiencia gastronómica sofisticada 
                    con nuestras creaciones gourmet"
                    className="card-2"
                />
                <Card 
                    imageSrc={img3} 
                    title="Estilo y Elegancia" 
                    description="Vive una experiencia culinaria con estilo y elegancia."
                    className="card-3"
                />
                <Card 
                    imageSrc={img4} 
                    title="Yummy Pasta" 
                    description="Las mejores pastas de la ciudad"
                    className="card-4"
                />
            </div>
            <Meals/>
        </CartContextProvider>
     </UserProgressContextProvider>
    );
}

export default App

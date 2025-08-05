

import { useContext } from 'react';
import Modal from './UI/Modal.jsx';
import CartContext from './store/CartContext.jsx';
import currencyFormatter from '../util/formatting.js'; 
import Input from './Input.jsx';
import Button from './UI/Button.jsx';
import UserProgressContext from './store/UserProgressContext.jsx';

export default function Checkout (){
  const cartCtx= useContext(CartContext);
  const userProgressCtx=useContext(UserProgressContext);

  const cartTotal=cartCtx.items.reduce(
    (totalPrice,item)=>totalPrice + item.quantity * item.price, 
    0
   );
 
   function handleClose(){
   userProgressCtx.hideCheckout();
 }

 function handleSubmit(event){
   event.preventDefault();
   
   const fd= new FormData(event.target);
   const customerData= Object.fromEntries(fd.entries());
   
   fetch('http://localhost:3001/orders', {
    method:'POST',
    headers: {
     'Content-Type': 'application/json'
    },
 
    body:JSON.stringify({
    order:{
     items:cartCtx.items,
     customer:customerData
    }
   })
 
   });
}

 return (
  <Modal open={userProgressCtx.progress==='checkout'} onClose={handleClose}>
  <form onSubmit={handleSubmit}> 
    <h2>Confirmacion de pedido</h2>
    <p> Total: {currencyFormatter.format(cartTotal)}</p>
    <Input label ="Nombre y Apellido" type="text" id="name"/>
    <Input label ="Correo Electronico" type="email" id="email"/>
    <Input label ="Direccion" type="text" id="street"/>
    <Input label="Telefono" type="tel" id="phone-number" /> 
  
  <div className='control-row'>
     <Input label ="Codigo Postal" type="text" id="postal-code"/>
     <Input label ="Ciudad" type="text" id="city"/>
  </div>

  <p className="modal-actions">
    <Button type="button" textOnly onClick={handleClose}>
        Cerrar
    </Button>
    <Button>Realizar pedido</Button>
  </p>

  </form>
  </Modal>

 )
}
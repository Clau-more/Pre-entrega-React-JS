import { useState } from "react";
import { CartContext } from "./CartContext";

export const CartProvider = ({ children }) => {
const [cart, setCart] = useState([]);

const exists = (id) => cart.some((p) => p.id === id);

const addItem = (item) => {
    if (exists(item.id)) {
    alert("El producto ya existe en el carrito");
    return;
    }
    setCart([...cart, item]);
    alert(`${item.name} agregado`);
};

const clearCart = () => setCart([]);

const getTotalItems = () => cart.length;

return (
    <CartContext.Provider value={{ cart, addItem, clearCart, getTotalItems }}>
    {children}
    </CartContext.Provider>
);
};

export default CartProvider;

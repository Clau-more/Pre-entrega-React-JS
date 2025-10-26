import { useCartContext } from "../../context/CartContext/useCartContext";
import "./ItemList.css"; // Asegúrate de tener este archivo para estilos

export const ItemList = ({ items }) => {
const { addItem } = useCartContext();

return (
    <div className="item-list">
    {items.map((item) => (
        <div key={item.id} className="item-card">
        <img src={item.imageUrl} alt={item.name} />
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <p>Precio: ${item.price}</p>
        <button onClick={() => addItem(item)}>Agregar al carrito</button>
        </div>
    ))}
    </div>
);
};

export default ItemList;

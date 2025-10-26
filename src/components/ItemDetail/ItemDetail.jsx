import { useCartContext } from "../../context/CartContext/useCartContext";
import { Item } from "../Item/Item";
import "./ItemDetail.css";

const ItemDetail = ({ detail }) => {
const { addItem } = useCartContext();

return (
    <Item {...detail}>
    <button onClick={() => addItem(detail)}>Enviar al carrito</button>
    </Item>
);
};

export default ItemDetail;


// import { useCartContext } from "../../context/CartContext/useCartContext";
// import { Item } from "../Item/Item";

// export default function ItemDetail({ detail }) {
// const { addItem } = useCartContext();

// return (
//     <Item {...detail}>
//     <button
//         onClick={() => {
//         addItem(detail);
//         }}
//     >
//         Enviar al carrito
//     </button>
//     </Item>
// );
// }

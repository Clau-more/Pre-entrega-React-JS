import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemDetail from "../ItemDetail/ItemDetail";

const ItemDetailContainer = () => {
const { id } = useParams();
const [detail, setDetail] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
    fetch("/data/products.json")
    .then((res) => {
        if (!res.ok) throw new Error("No se pudo cargar productos");
        return res.json();
    })
    .then((data) => {
        const product = data.find((p) => p.id === id);
        setDetail(product || null);
        setLoading(false);
    })
    .catch((error) => {
        console.error(error);
        setLoading(false);
    });
}, [id]);

if (loading) return <p>Cargando producto...</p>;
if (!detail) return <p>Producto no encontrado</p>;

return <ItemDetail detail={detail} />;
};

export default ItemDetailContainer;












// import { useEffect, useState } from "react"
// import { useParams } from "react-router-dom";
// import { ItemDetail } from "../ItemDetail/ItemDetail";

// export const ItemDetailContainer = () => {
//     const [detail, setDetail] = useState({});
//     const {id} = useParams();

//     useEffect(() => {
//         fetch("/data/products.json")
//         .then((res) => {
//             if (!res.ok){
//                 throw new Error("Np se encuentro el producto");
//             }
//             return res.json();
//         })
//         .then((data) => {
//             const found = data.find ((prod) => prod.id === id);
//             if (found) {
//                 setDetail (found);
//             } else {
//                 throw new Error ("Producto no encontrado");
//             }
//         })
//         .catch(() => {});
//     },[id]);

//     return(
//         <main>
//             {Object.keys(detail).length ? (
//                 <ItemDetail detail={detail} />
//             ) : (
//                 <p>Cargando.,.</p>
//             )}
//         </main>
//     );
// };
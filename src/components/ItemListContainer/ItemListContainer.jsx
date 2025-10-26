import { useEffect, useState } from "react";
import ItemList from "../ItemList/ItemList";
import { useParams } from "react-router-dom";

export const ItemListContainer = () => {
const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(true);
const { categoryName } = useParams();

useEffect(() => {
    fetch("/data/products.json")
    .then((res) => {
        if (!res.ok) throw new Error("No se pudo cargar el archivo de productos");
        return res.json();
    })
    .then((data) => {
        if (categoryName) {
        setProducts(data.filter((p) => p.category === categoryName));
        } else {
        setProducts(data);
        }
        setLoading(false);
    })
    .catch((error) => {
        console.error("Error al cargar productos:", error);
        setLoading(false);
    });
}, [categoryName]);

return (
    <main>
    <h1>¡Bienvenidos!</h1>
    {loading ? <p>Cargando productos...</p> : <ItemList items={products} />}
    </main>
);
};

export default ItemListContainer;

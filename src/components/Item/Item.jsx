export const Item = ({ id, name, price, children }) => (
<div className="item">
    <h3>{name}</h3>
    <p>Precio: ${price}</p>
    {children}
</div>
);

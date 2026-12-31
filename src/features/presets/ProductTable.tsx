import { COURSE_LABEL } from "../../utils/labels";
import { Button } from "../../components/Button";

import type { Product } from "../../../shared/schemas/Inventory"


type ProductRowProps = {
    product: Product;
    onRemove: () => void;
};

function ProductRow(props: ProductRowProps)
{
    const product = props.product;
    const onRemove = props.onRemove;

    return (
        <tr>
            <td>{product.course ? COURSE_LABEL[product.course] : "Sin tiempo"}</td>
            <td>{product.name}</td>
            <td> <Button onClick={onRemove}>Quitar</Button> </td>
        </tr>
    )
}

type ProductTableProps = {
    products: Product[];
    onRemove: (productId: number) => void;
}
export function ProductsTable(props: ProductTableProps)
{
    const products = props.products;
    const onRemove = props.onRemove;

    return (
        <table>
            <thead>
                <tr>
                    <th>Tiempo</th>
                    <th>Nombre</th>
                    <th>Acción</th>
                </tr>
            </thead>

            <tbody>
                {products.map((prod) => (<ProductRow
                                            key = {prod.id}
                                            product={prod}
                                            onRemove={() => onRemove(prod.id)}/>))}
            </tbody>
        </table>
    )
}
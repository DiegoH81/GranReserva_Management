import { COURSE_LABEL } from "../menu/labels";
import { Button } from "../../components/Button";

import type { Product } from "../../../shared/schemas/Inventory"


type ProductRowProps = {
    product: Product;
};

function ProductRow(props: ProductRowProps)
{
    const product = props.product;

    return (
        <tr>
            <td>{product.course ? COURSE_LABEL[product.course] : "Sin tiempo"}</td>
            <td>{product.name}</td>
            <td> <Button onClick={() => null}>Cambiar</Button> </td>
        </tr>
    )
}

type ProductTableProps = {
    products: Product[];
}
export function ProductsTable(props: ProductTableProps)
{
    const products = props.products;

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
                {products.map((prod) => (<ProductRow key = {prod.id} product={prod}/>))}
            </tbody>
        </table>
    )
}
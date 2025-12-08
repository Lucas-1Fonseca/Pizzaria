// app/pizzaria/compra/[id]/page.tsx

import { notFound } from 'next/navigation';
import styles from '../../styles.module.css';
import { pizzas } from '../../data';
import AlertaCompra from '../../../components/alertaCompra';
import PizzaCard from '../../../components/pizzaCard';

type Props = { params: { id: string } | Promise<{ id: string }> };

export default async function Compra({ params }: Props) {
    const { id } = await params;
    const pizzaId = Number(id);
    const pizza = pizzas.find((p) => p.id === pizzaId);

    if (!pizza) notFound();

    return (
        <div className={styles.container}>
            <main className={styles.mainCompra}>
                <section aria-label="lista de pizzas" className={styles.compraContainer}>
                    <PizzaCard pizza={pizza} mostrarLink={false} />
                    <AlertaCompra nome={pizza.nome} preco={pizza.preco} />
                </section>
            </main>
        </div>
    );
}
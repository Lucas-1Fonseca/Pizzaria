// app/components/pizzaCard/index.tsx

import Link from 'next/link';
import styles from '../components.module.css';
import { Pizza } from '../../pizzaria/data';

export default function PizzaCard({ pizza, mostrarLink = true, }: { pizza: Pizza; mostrarLink?: boolean; }) {
    return (
        <article className={styles.card}>
            <img src={pizza.imagem} alt={pizza.nome} className={styles.imagemPizza} />
            <h3 className={styles.nomePizza}>{pizza.nome}</h3>
            <p className={styles.descricao}>{pizza.descricao}</p>
            <p className={styles.preco}>R$ {pizza.preco.toFixed(2).replace('.', ',')}</p>
            {mostrarLink && (
                <div>
                    <Link href={`/pizzaria/compra/${pizza.id}`} className={styles.botaoComprar} aria-label={`Comprar ${pizza.nome}`}>
                        + Adicionar
                    </Link>
                </div>
            )}
        </article>
    );
}
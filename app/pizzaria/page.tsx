// app/pizzaria/page.tsx

import styles from './styles.module.css';
import PizzaCard from '../components/pizzaCard';
import { pizzas } from './data';

export default function Home() {
  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <section aria-label="lista de pizzas" className={styles.pizzasContainer}>
          {pizzas.map((p) => (
            <PizzaCard key={p.id} pizza={p} />
          ))}
        </section>
      </main>
    </div>
  );
}
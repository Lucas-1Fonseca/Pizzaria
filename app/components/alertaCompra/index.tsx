// app/components/alertaCompra/index.tsx

'use client';

import styles from '../components.module.css';

export default function AlertaCompra({ nome, preco }: { nome: string; preco: number }) {
    function handleComprar() {
        alert(`Compra efetuada com sucesso!\n${nome} - R$ ${preco.toFixed(2).replace('.', ',')}`);
    }

    return (
        <div>
            <button onClick={handleComprar} className={styles.botaoComprar} aria-label="Confirmar compra">
                Comprar
            </button>
        </div>
    );
}
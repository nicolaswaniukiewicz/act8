import { Producto, generarMensajeReposicion, tieneBajoStock } from './lib/stock';

// Datos de ejemplo
const inventario: Producto[] = [
    { id: '1', nombre: 'Teclado Mecánico', precio: 50, stockActual: 3, stockMinimo: 5 },
    { id: '2', nombre: 'Mouse Gamer', precio: 30, stockActual: 10, stockMinimo: 2 },
    { id: '3', nombre: 'Monitor 24"', precio: 150, stockActual: 1, stockMinimo: 2 },
];

const listaElement = document.getElementById('lista-productos')!;
const btnMensaje = document.getElementById('btn-mensaje')!;
const mensajeElement = document.getElementById('mensaje')!;

// Función para renderizar los productos en el HTML
function renderizarProductos() {
    listaElement.innerHTML = inventario.map(p => `
        <div class="producto">
            <span>${p.nombre} (Stock: ${p.stockActual})</span>
            ${tieneBajoStock(p) ? '<span class="bajo-stock">¡Reponer!</span>' : '<span>OK</span>'}
        </div>
    `).join('');
}

// Evento para mostrar el mensaje de reposición usando tu función de stock.ts
btnMensaje.addEventListener('click', () => {
    const msj = generarMensajeReposicion(inventario);
    mensajeElement.innerText = msj;
});

// Inicializar la vista
renderizarProductos();
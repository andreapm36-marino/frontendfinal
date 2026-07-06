import {
  guardarCarrito,
  obtenerCarrito,
  vaciarCarritoStorage,
} from "./storage.js";

import { actualizarContador, mostrarMensaje } from "./ui.js";

export const agregarAlCarrito = (producto) => {
  //Funcion que pide el carrito al localStorage
  const carrito = obtenerCarrito();
  carrito.push(producto);

  //Guarda el carrito en el localStorage
  guardarCarrito(carrito);

  //Funcion UI que actualiza el numero en el carrito
  actualizarContador(carrito);
  mostrarMensaje("Juego agregado 🎉");
};

export const eliminarProducto = (indice) => {
  const carrito = obtenerCarrito();
  //Elimina un elemento del array
  carrito.splice(indice, 1);

  //Actualizamos el carrito en el localStorage
  guardarCarrito(carrito);

  //Actualizamos contador
  actualizarContador(carrito);
  mostrarMensaje("Juego eliminado ✅");
};

export const vaciarCarrito = () => {
  vaciarCarritoStorage();
  actualizarContador([]);
  mostrarMensaje("Carrito sin juegos");
};

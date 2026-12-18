import { useState } from 'react'



function App() {

  return (
    <>
      <Cabecera nombre="Balmaseda" />

      <Producto
       nombre="Café solo"
       precio={1.2}
       descripcion="Un café solo"/>

       <Producto
       nombre="Cortado"
       precio={1.4}
       descripcion="Un cortado."/>

       <Producto
       nombre="Té"
       precio={1.5}
       descripcion="Un Té."/>
       
       <Producto
       nombre="Tostada"
       precio={2}
       descripcion="El avocado-toast de toda la vida"/>

       <Producto
       nombre="Zumo de naranja"
       precio={2.2}
       descripcion="Vitaminas a precio desorbitado"/>
     
     

    </>
  )
}

function Cabecera({ nombre }) {
  return (
    <h1>
      {nombre};

    </h1>

  );
}
function Producto({ nombre, precio, descripcion }) {
  return (
    <div>
      <h3>{nombre}</h3>
      <p>Precio: {precio}€</p>
      <p>Descripcion: {descripcion}</p>

    </div>

  );
}

export default App

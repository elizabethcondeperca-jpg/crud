import iconFormulario from "./assets/formulario.png";
import iconProductos from "./assets/productos.png";
import { useState, useEffect } from "react";
import './App.css';  /*carga el css del componente como el link de html*/
import FormularioProducto from './componentes/FormularioProducto';
import TablaProductos from "./componentes/tablaProductos";

function App() {      /*funcion App crea un componenete = "funcion que devueve interfaz" */
  const [productos, setProductos] = useState(() => {
    const productosGuardados = localStorage.getItem("productos");
    return productosGuardados
        ? JSON.parse(productosGuardados)
        : [];
  });
  
  function agregarProducto(productoNuevo){
    setProductos([...productos,productoNuevo]);
  }
  
  function eliminarProducto(indice){
    const nuevaLista = productos.filter((producto, index) => index !== indice);
    setProductos(nuevaLista);
  }

  const [indiceEditar,setIndiceEditar]= useState(null);
  const [vista, setVista] = useState("");

  function editarProducto(indice){
    setIndiceEditar(indice);
    setVista("formulario");
  }
  function actualizarProducto(productoActualizado, indice) {
  const nuevaLista = productos.map((producto, index) => {
    if (index === indice) {
      return productoActualizado;
    }
    return producto;
  });

  setProductos(nuevaLista);
  setIndiceEditar(null);
  setVista("tabla"); 
}
    useEffect(() => {
    localStorage.setItem("productos", JSON.stringify(productos));
  }, [productos]);

  return (    /*contiene lo que quiere mostrar en pantalla *//*lo <FormularioProducto/> es como decir ejecuta la funcion .... */
    <div className="contenedor">
      <h1>GESTIÓN DE PRODUCTOS</h1>
      <div className="menu">
        <div className="opcion" onClick={() => setVista("formulario")}>
            <img src={iconFormulario} alt="Formulario" className="icono-menu" />
            <p>Nuevo Producto</p>
        </div>
        <div className="opcion" onClick={() => setVista("tabla")}>
            <img src={iconProductos} alt="Productos" className="icono-menu" />
            <p>Ver Productos</p>
        </div>
    </div>
      {vista === "formulario" && (

        <FormularioProducto
            agregarProducto={agregarProducto}
            actualizarProducto={actualizarProducto}
            productoEditar={productos[indiceEditar]}
            indiceEditar={indiceEditar}
        />

    )}  
     {vista === "tabla" && (

        <TablaProductos
            productos={productos}
            eliminarProducto={eliminarProducto}
            editarProducto={editarProducto}
        />

    )}
    </div>
  )
}

export default App

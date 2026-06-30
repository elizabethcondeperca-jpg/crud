
import { useState, useEffect } from "react";
function FormularioProducto({ agregarProducto, actualizarProducto, productoEditar, indiceEditar}) {     /*Este componenete se encargara de solo mostrar el formulario */
   
    const [nombre, setNombre] = useState("");
    const [precio, setPrecio] = useState("");
    const [categoria, setCategoria] = useState("");
    const [stock, setStock] = useState("");
    useEffect(() => {

        if (productoEditar) {
            setNombre(productoEditar.nombre);
            setPrecio(productoEditar.precio);
            setCategoria(productoEditar.categoria);
            setStock(productoEditar.stock);
        }
        }, [productoEditar]);

    function limpiarFormulario() {
        setNombre("");
        setPrecio("");
        setCategoria("");
        setStock("");
    }

    function guardarProducto() {
        const producto = {
            nombre,
            precio,
            categoria,
            stock
        };
        if (indiceEditar === null) {
            agregarProducto(producto);
        } else {
            actualizarProducto(producto, indiceEditar);
        }
            limpiarFormulario();    
    }

    return (
        <div className="card">
            <h2>Formulario</h2>
            <label>Nombre</label>
            <br />
            <input type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            />
            <br />
            <label>Precio</label>
            <br />
            <input type="number" 
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}/>
            <br />
            <label>Categoria</label>
            <br />
            <input type="text" 
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}/>
            <br />
            <label>Stock</label>
            <br />
            <input type="number" 
            value={stock}
            onChange={(e) => setStock(e.target.value)}/>
            <br />
            <button onClick={guardarProducto}>
                {indiceEditar === null ? "GUARDAR" : "ACTUALIZAR"}
            </button>
            
        </div>  
    )
}

export default FormularioProducto
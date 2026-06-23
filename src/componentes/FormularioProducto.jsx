import { useState } from "react";
function FormularioProducto() {     /*Este componenete se encargara de solo mostrar el formulario */
   
    const [nombre, setNombre] = useState("");
    
    return (
        <div>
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
            <input type="number" />
            <br />
            <label>Categoria</label>
            <br />
            <input type="text" />
            <br />
            <label>Stock</label>
            <br />
            <input type="number" />
            <br />
            <button>GUARDAR</button>
            
        </div>  
    )
}

export default FormularioProducto
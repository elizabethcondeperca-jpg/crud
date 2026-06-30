function TablaProductos({productos, eliminarProducto, editarProducto}){
    
    return (
        <div className="card">
            <h2>Lista de Productos</h2>
            <div className="tabla">
                <table >
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Precio</th>
                            <th>Categoria</th>
                            <th>Stock</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                        <tbody>
                            {productos.map((producto,index) =>(
                                <tr key={index}>
                                    <td>{producto.nombre}</td>
                                    <td>{producto.precio}</td>
                                    <td>{producto.categoria}</td>
                                    <td>{producto.stock}</td>
                                    <td>
                                        <button onClick={() => editarProducto(index)}>
                                            Editar
                                        </button>
                                        <button onClick={() => eliminarProducto(index)}>
                                            Eliminar
                                        </button>
                                        
                                    </td>
                                </tr>
                            ))}

                        </tbody>
                    
                </table>
            </div>
            
        </div>
    )
}

export default TablaProductos;
import './App.css'  /*carga el css del componente como el link de html*/
import FormularioProducto from './componentes/FormularioProducto';

function App() {      /*funcion App crea un componenete = "funcion que devueve interfaz" */
  return (    /*contiene lo que quiere mostrar en pantalla *//*lo <FormularioProducto/> es como decir ejecuta la funcion .... */
    <div>
      <h1>GESTIÓN DE PRODUCTOS</h1>
      <FormularioProducto/>      
    </div>
  )
}

export default App

import './App.css'
import ItemListContainer from './components/ItemListContainer';
import NavBar from './components/NavBar'

function App(){
  return (
    <div>
      <NavBar/>
      <ItemListContainer description="Aquí va la descripción de los productos"/>
    </div>
  )
}

export default App

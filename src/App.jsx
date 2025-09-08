import './CSS/App.css'
import Home from './Pages/Home_page'
import Favourites from './Pages/Favourites';
import NavBar from './Components/navbar';
import {Routes, Route} from "react-router-dom"

function App() {
  return (
    <div>
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path='/' element= {<Home/>}/>
          <Route path='/Favourites' element= {<Favourites/>}/>
        </Routes>
      </main>  
    </div>
  );
}



export default App

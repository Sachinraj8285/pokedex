import { Routes,Route } from "react-router-dom";
import Pokedex from "../components/Pokedex/pokedex";
import PokemonDetails from "../components/PokemonDetails/pokemonDetails";
function CustomRoutes(){
    return(
        <Routes>
            <Route path="/" element={<Pokedex/>}/>
            <Route path="/pokemon/:id" element={<PokemonDetails/>}/> {/* {/:id} this part of the URL is a variable placeholder */}
        </Routes>
    );
}
export default CustomRoutes; 
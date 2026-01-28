import PokemonDetails from "../PokemonDetails/pokemonDetails";
import PokemonList from "../PokemonList/pokemonList";
import Search from "../Search/search";
import './pokedex.css';
import { useEffect, useState } from "react";

function Pokedex(){
    const [searchTerm,setSearchTerm] = useState('');
    useEffect(()=>{

    },[searchTerm]);
    return(
        <div className="pokedex-wrapper">
            <Search updateSearchTerm={setSearchTerm} />
            {(searchTerm.length === 0) ? <PokemonList/> : <PokemonDetails key={searchTerm} pokemonName={searchTerm}/>} {/*yaha pokemon 
            details ko bar bar render karne ke liye key prop bhejna padraha hai*/}  
        </div>
    );
}

export default Pokedex;
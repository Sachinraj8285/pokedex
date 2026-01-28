import { Link } from 'react-router-dom';
import './pokemon.css'
function Pokemon({name,image,id}){
    return(
        <div className='pokemon'>
            <Link to={`/pokemon/${id}`}> {/* this link tag is provided by react-router-dom this is replacement of ancor tag  */}
            <div className='pokemon-name'> {name} </div>
            <div>
                <img className="pokemon-image" src={image}/>
            </div>
            </Link>
        </div>
    )   
}
export default Pokemon;
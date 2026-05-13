import {GenreBadge} from "../genreBadge/GenreBadge.tsx";
import './MovieInfo.css'

interface MovieInfoProps {
    title: string,
    overview: string,
    genres?: { id: number; name: string }[];
    genreIds?: number[];
}



export const MovieInfo = ({title, overview, genres}: MovieInfoProps) => {
    return (
        <div className="movie-info-block">
            <h1>{title}</h1>
            <p>{overview}</p>
            <div className="genres-container">
                {genres && genres.map((g) => (<GenreBadge key={g.id} id={g.id} name={g.name} />))}
            </div>
        </div>
    );
};
import type IMovie from "../../../models/IMovie.ts";
import {Link} from "react-router-dom";
import {PosterPreview} from "../posterPreview/PosterPreview.tsx";
import {StarsRating} from "../starsRating/StarsRating.tsx";
import {MovieInfo} from "../movieInfo/MovieInfo.tsx";
import {useAppSelector} from "../../../redux/hooks/useAppSelector.tsx";
import './MovieListCard.css'

interface MoviesListCardProps {
    movie: IMovie;
}


export const MoviesListCard = ({movie}: MoviesListCardProps) => {

    const allGenres = useAppSelector(state => state.genreStoreSlice.genres);
    const movieGenres = movie.genre_ids
        .map(id => allGenres.find(genre => genre.id === id))
        .filter(genre => genre !== undefined) as { id: number; name: string }[];

    return (
        <div className="movie-card">
            <Link to={`/movies/${movie.id}`} >
               <div className="poster-wrapper">
                   <PosterPreview posterPath={movie.poster_path}/>
               </div>
                <div className="card-content">
                <MovieInfo
                    title={movie.title}
                    overview={movie.overview}
                    genres={movieGenres}
                />
                    <StarsRating rating={movie.vote_average ?? 0}/>
                </div>
            </Link>
        </div>
    );
};
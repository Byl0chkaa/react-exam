import {useEffect} from "react";
import {moviesActions} from "../../redux/slices/movieSlice/movieSlice.ts";
import {MoviesListCard} from "../moviesPageComponents/movieListCard/MoviesListCard.tsx";
import {useParams, useSearchParams} from "react-router-dom";
import { useAppDispatch } from "../../redux/hooks/useAppDispatch.tsx";
import {useAppSelector} from "../../redux/hooks/useAppSelector.tsx";

export const MoviesByGenreComponent = () => {
const {genreId} = useParams();

    const [searchParams] = useSearchParams();
    const page = Number(searchParams.get('page')) || 1;

    const dispatch = useAppDispatch();
    const movies = useAppSelector(state => state.movieStoreSlice.movies)

    useEffect(() => {
        if (genreId){
            dispatch(moviesActions.loadMovies({ query: '', page, genreId }));
        }
    }, [dispatch, genreId, page]);

    return (
        <div className="movies-list-container">
            {movies.map((movie) => (<MoviesListCard key={movie.id} movie={movie} />))}
        </div>
    );
};
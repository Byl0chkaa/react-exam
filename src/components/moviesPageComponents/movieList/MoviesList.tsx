import {MoviesListCard} from "../movieListCard/MoviesListCard.tsx";
import {useAppSelector} from "../../../redux/hooks/useAppSelector.tsx";
import {useAppDispatch} from "../../../redux/hooks/useAppDispatch.tsx";
import {useEffect} from "react";
import {moviesActions} from "../../../redux/slices/movieSlice/movieSlice.ts";
import {useSearchParams} from "react-router-dom";
import {genresActions} from "../../../redux/slices/genreSlice/genreSlice.ts";
import './MovieList.css'


export const MoviesList = () => {
    const dispatch = useAppDispatch();
    const movies = useAppSelector(state => state.movieStoreSlice.movies);
    const genres = useAppSelector(state => state.genreStoreSlice.genres);
    const [searchParams] = useSearchParams();

    const query = searchParams.get('query') || '';
    const page = Number(searchParams.get('page')) || 1;
    const genreId = searchParams.get('genreId');

    useEffect(() => {
        dispatch(moviesActions.loadMovies({query, page}))
    }, [dispatch, query, page, genreId]);

    useEffect(() => {
        if (genres.length === 0) {
            dispatch(genresActions.loadGenres());
        }
    }, [dispatch, genres.length]);
    return (
        <div className="movies-list-container">
            {
                movies.map((movie) => <MoviesListCard key={movie.id} movie={movie}/>)
            }
        </div>
    );
};
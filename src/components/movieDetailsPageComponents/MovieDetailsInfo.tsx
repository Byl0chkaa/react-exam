import {useParams} from "react-router-dom";
import {useAppDispatch} from "../../redux/hooks/useAppDispatch.tsx";
import {useAppSelector} from "../../redux/hooks/useAppSelector.tsx";
import {useEffect} from "react";
import {moviesActions} from "../../redux/slices/movieSlice/movieSlice.ts";
import {PosterPreview} from "../moviesPageComponents/posterPreview/PosterPreview.tsx";
import {StarsRating} from "../moviesPageComponents/starsRating/StarsRating.tsx";
import {GenreBadge} from "../moviesPageComponents/genreBadge/GenreBadge.tsx";
import './MovieDetailsInfo.css'

export const MovieDetailsInfo = () => {
    const {id} = useParams();
    const dispatch = useAppDispatch();
    const movie = useAppSelector(state => state.movieStoreSlice.movie);

    useEffect(() => {
        if (id) {
            dispatch(moviesActions.loadMovie(Number(id)));
        }
    }, [dispatch, id]);

    if (!movie) {
        return <div>Loading</div>;
    }
    return (
        <div className="movie-details-container" style={{ display: 'flex', gap: '30px', padding: '20px' }}>
            <div className="details-poster">
                <PosterPreview posterPath={movie.poster_path} />
            </div>

            <div className="details-info" style={{ flex: 1 }}>
                <h1>{movie.title}</h1>

                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
                    <StarsRating rating={movie.vote_average ?? 0} />
                    <span>|</span>
                    <span>{movie.runtime} mins.</span>
                    <span>|</span>
                    <span>{movie.release_date}</span>
                </div>

                <div className="details-genres" style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
                    {movie.genres?.map(genre => (
                        <GenreBadge key={genre.id} id={genre.id ?? 0} name={genre.name ?? ''} />
                    ))}
                </div>

                <h3>Movie description:</h3>
                <p style={{ lineHeight: '1.6', fontSize: '1.1rem' }}>{movie.overview}</p>

                {movie.tagline && <p><i>"{movie.tagline}"</i></p>}
            </div>
        </div>
    );
};
import {MoviesByGenreComponent} from "../components/moviesByGenreComponent/MoviesByGenreComponent.tsx";
import {PaginationComponent} from "../components/pagination/PaginationComponent.tsx";

export const MoviesByGenrePage = () => {
    return (
        <>
            <MoviesByGenreComponent/>
            <PaginationComponent/>
        </>
    );
};
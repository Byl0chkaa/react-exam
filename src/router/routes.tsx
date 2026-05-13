import {createBrowserRouter} from "react-router-dom";
import {MovieDetailsPage} from "../pages/MovieDetailsPage.tsx";
import {MoviesPage} from "../pages/MoviesPage.tsx";
import {MainLayout} from "../layouts/MainLayout.tsx";
import {MoviesByGenrePage} from "../pages/MoviesByGenrePage.tsx";

export const routes = createBrowserRouter([
    {
        path: '/', element: <MainLayout/>, children: [
            {index: true, element: <MoviesPage/>},
            {path: '/movies/:id', element: <MovieDetailsPage/>},
            { path: '/genres/:genreId', element: <MoviesByGenrePage/> }
        ]
    }
]);
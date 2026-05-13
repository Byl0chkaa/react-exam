import axios from "axios";
import type IResponseMovie from "../models/IResponseMovie.ts";
import type IMovieDetails from "../models/IMovieDetails.ts";
import type {IGenres} from "../models/IGenre.ts";
import type {IGenresResponse} from "../models/IGenresResponse.ts";

const ACCESS_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjZDNlODVkMjZjNjJmZjBmN2QyZTMzMTg5MjVjMmJkOSIsIm5iZiI6MTc3Nzk5NDg3NS4xNzYsInN1YiI6IjY5ZmEwYzdiNDhjMWQ5ZTE2NTlhMmE1ZCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.U28yYZ1V7eBmRZKOuKE5oIwaLD3wSgxdR0iDB_o801U';

export const axiosInstance = axios.create({
    baseURL: 'https://api.themoviedb.org/3',
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${ACCESS_TOKEN}`
    }
});

export const getMovies = async (page: number): Promise<IResponseMovie> => {
    const {data} = await axiosInstance.get<IResponseMovie>(`/discover/movie`, {
        params: {
            page
        }
    });
    return data;
}

export const getMovieById = async (movieId: number): Promise<IMovieDetails | null> => {
    if(!movieId) return null;

    const {data} = await axiosInstance.get<IMovieDetails>(`/movie/${movieId}`);
    return data;
}

export const searchMovies = async (query: string, page: number): Promise<IResponseMovie> => {
    const {data} = await axiosInstance.get<IResponseMovie>(`/search/movie`, {
        params: {
            query,
            page
        }
    })
    return data;
}

export const getGenres = async (): Promise<IGenres[]> => {
    const {data} = await axiosInstance.get<IGenresResponse>(`/genre/movie/list`);
    return data.genres;
}

export const searchMovieByGenre = async (genreId: number, page: number): Promise<IResponseMovie> => {
    const {data} = await axiosInstance.get<IResponseMovie>(`/discover/movie`, {
        params: {
            page,
            with_genres: genreId,
        }
    });
    return data;
}
import {createAsyncThunk, createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type IMovie from "../../../models/IMovie.ts";
import {getMovieById, getMovies, searchMovieByGenre, searchMovies} from "../../../service/api.service.ts";
import type IResponseMovie from "../../../models/IResponseMovie.ts";
import type IMovieDetails from "../../../models/IMovieDetails.ts";

interface MovieSliceState {
    totalPages: number;
    movies: IMovie[];
    movie: IMovieDetails | null;
}

interface MoviesArgs {
    query: string;
    page: number;
    genreId?: string | number | null;
}

const initMovieSliceState: MovieSliceState = {movies: [], totalPages: 500, movie: null};

const loadMovies = createAsyncThunk('loadMovies', async ({query, page, genreId}: MoviesArgs, thunkAPI) => {
    try {
        let response;
        if (query && query.trim().length > 0) {
            response = await searchMovies(query, page);
        } else if (genreId) {
            response = await searchMovieByGenre(Number(genreId), page);
        } else {
            response = await getMovies(page);
        }
        return thunkAPI.fulfillWithValue(response);
    } catch (e) {
        return thunkAPI.rejectWithValue(e);
    }
});


const loadMovie = createAsyncThunk('loadMovie', async (movieId: number, thunkAPI) => {
    try {
        const movie = await getMovieById(movieId);
        return thunkAPI.fulfillWithValue(movie);
    } catch (e) {
        return thunkAPI.rejectWithValue(e);
    }
})

export const movieSlice = createSlice
({
    name: 'movieStoreSlice',
    initialState: initMovieSliceState,
    reducers: {},
    extraReducers: builder => builder
        .addCase(loadMovies.fulfilled, (state, action: PayloadAction<IResponseMovie>) => {
            state.movies = action.payload.results;
            if (action.payload.total_pages) {
                state.totalPages = action.payload.total_pages;
            }
        })
        .addCase(loadMovie.fulfilled, (state, action) => {
            state.movie = action.payload;
        })
})

export const moviesActions = {...movieSlice.actions, loadMovies, loadMovie};
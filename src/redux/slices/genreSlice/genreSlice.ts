import {createAsyncThunk, createSlice, type PayloadAction} from "@reduxjs/toolkit";
import {getGenres} from "../../../service/api.service.ts";
import type {IGenres} from "../../../models/IGenre.ts";

interface GenreSliceState {
    genres: IGenres[];
}

const initGenreSliceState: GenreSliceState = {genres: []};

const loadGenres = createAsyncThunk('loadGenres', async (_, thunkAPI) => {
    try {
        const genres = await getGenres();
        return thunkAPI.fulfillWithValue(genres);
    } catch (e) {
        return thunkAPI.rejectWithValue(e);
    }
});

export const genreSlice  = createSlice
({
    name: 'GenreStoreSlice',
    initialState: initGenreSliceState,
    reducers: {},
    extraReducers: builder => builder
        .addCase(loadGenres.fulfilled, (state, action: PayloadAction<IGenres[]>) =>{
            state.genres=action.payload
        })
})

export const genresActions = { ...genreSlice.actions, loadGenres };
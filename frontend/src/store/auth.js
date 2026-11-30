import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: "auth",

    initialState: {
        isLoggedIn: false,
        user: null,
        isInitialized: false
    },

    reducers: {
        login: (state, action) => {
            state.isLoggedIn = true;
            state.user = action.payload;
            state.isInitialized = true;
        },

        logout: (state) => {
            state.isLoggedIn = false;
            state.user = null;
            state.isInitialized = true;
        },

        setInitialized: (state) => {
            state.isInitialized = true;
        }
    }
});

export const authActions = authSlice.actions;

export default authSlice.reducer;
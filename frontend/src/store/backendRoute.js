import { createSlice } from "@reduxjs/toolkit";

const prodSlice = createSlice({
    name: "prod",
    initialState: {
        link: "http://localhost:9002"
    }
});

export default prodSlice.reducer;
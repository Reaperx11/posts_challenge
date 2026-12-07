import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	q: "",
	
};

const postsSlice = createSlice({
	name: "posts",
	initialState,
	reducers: {
		setQ: (state, action) => {
			state.q = action.payload;
		},
		clean: (state) => {
			state.q = "";
		},
	},
});

export const {
	setQ,
} = postsSlice.actions;

export default postsSlice.reducer;

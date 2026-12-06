//STORE
import { createSelector } from "@reduxjs/toolkit";
import { postsApi } from "@/store/api/posts/postsApi";

const EMPTY_ARRAY = [];

export const filteredPosts = createSelector(
	[
		(state) => state.posts.q,
		(state) => postsApi.endpoints.getPosts.select()(state)?.data || EMPTY_ARRAY,
	],
	(q, posts) => {
		let data = posts;

		const queries = q
			.toLocaleLowerCase()
			.split(";")
			.map((x) => x.trim())
			.filter(Boolean);

		if (q.length > 0)
			data = data.filter((p) =>
				queries.some((query) => p.title.toLowerCase().includes(query)),
			);

		return data;
	},
);

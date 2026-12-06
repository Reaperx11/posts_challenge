import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const postsApi = createApi({
	reducerPath: "postsApi",
	baseQuery: fetchBaseQuery({
		baseUrl: process.env.NEXT_PUBLIC_API_URL,
	}),
	tagTypes: ["Posts"],
	endpoints: (builder) => ({
		getPosts: builder.query({
			query: () => ({
				url: "/posts",
			}),
			providesTags: (result) =>
				result
					? [
							{ type: "Posts", id: "LIST" },
							...result.map((post) => ({
								type: "Posts",
								id: post.id,
							})),
						]
					: [{ type: "Posts", id: "LIST" }],
		}),
		deletePost: builder.mutation({
			query: (id) => ({
				url: `/posts/${id}`,
				method: "DELETE",
			}),
			async onQueryStarted(id, { dispatch, queryFulfilled }) {
				const patchPosts = dispatch(
					postsApi.util.updateQueryData("getPosts", undefined, (draft) =>
						draft.filter((p) => p.id !== id),
					),
				);

				try {
					await queryFulfilled;
				} catch (error) {
					console.error("DELETE ERROR")
					patchPosts.undo();
				}
			},
		}),
		createPost: builder.mutation({
			query: (body) => ({
				url: `/posts/`,
				method: "POST",
				body,
			}),
			async onQueryStarted(body, { dispatch, queryFulfilled }) {
				const id = `temp-${Date.now()}`;

				const newPost = { id, ...body };

				const patchPosts = dispatch(
					postsApi.util.updateQueryData("getPosts", undefined, (draft) => {
						draft.unshift(newPost);
					}),
				);

				try {
					const { data: createdpost } = await queryFulfilled;
					debugger
					dispatch(
						postsApi.util.updateQueryData("getPosts", undefined, (draft) => {
							const index = draft.findIndex((l) => l.id == id);
							if (index !== -1) {
								draft[index] = createdpost;
							}
						}),
					);
				} catch (error) {
					console.error("error createPost ");
					patchPosts.undo();
				}
			},
		}),
	}),
});

export const {
	useGetPostsQuery,
	useDeletePostMutation,
	useCreatePostMutation,
} = postsApi;

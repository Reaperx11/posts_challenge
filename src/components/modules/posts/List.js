"use client";
//REACT
import { useState } from "react";

//NEXT

// MUI
import {
	Box,
	TableContainer,
	Table,
	TableHead,
	TableBody,
	TableRow,
	TableCell,
} from "@mui/material";

//STORE
import { useSelector, useDispatch } from "react-redux";
import { filteredPosts } from "@/store/selectors/posts/postsSelectors";
import {
	useGetPostsQuery,
	useDeletePostMutation,
	useCreatePostMutation,
} from "@/store/api/posts/postsApi";
import { setQ } from "@/store/slices/posts/postsSlice";

//CONFIG
import { postsHeaders } from "./postsConfig";

//COMPONENTS
import SearchBar from "@components/ui/SearchBar";
import NewPost from "@modules/posts/NewPost";
import DeleteButton from "@ui/DeleteButton";
import Alert from "@ui/Alert";

//STYLES
import "@styles/list.scss";

const headersCellStyles = {
	color: "white",
	fontWeight: "700",
	fontSize: "1rem",
	background: "rgba(55, 102, 82, 0.99)",
	py: "1rem",
};

const bodyRowStyles = {
	background: "rgb(115, 116, 117)",
};

const bodyCellStyles = {
	py: "0.5rem",
	color: "white",
};

export default function List() {
	const [alert, setAlert] = useState({
		open: false,
		message: "",
		severity: "info",
	});
	const showAlert = (message, severity = "info") => {
		setAlert({ open: true, message, severity });
	};
	const { data, isLoading, isError } = useGetPostsQuery();
	const [deletePost] = useDeletePostMutation();
	const [createPost] = useCreatePostMutation();

	let dataPosts = useSelector(filteredPosts);

	const handleCreatePost = async (post ) => {
		try {
			await createPost(post);
			showAlert("Publicación creada", "success");
		} catch {
			showAlert("Error al crear publicación", "error");

			console.error("Error creating post");
		}
	};

	//PARAMETERS
	const { q } = useSelector((state) => state.posts);

	if (isLoading)
		return (
			<Box
				sx={{
					position: "fixed",
					top: "50%",
					left: "50%",
					transform: "translate(-50%, -50%)",
				}}>
				CARGANDO PUBLICACIONES
			</Box>
		);

	if (isError)
		return (
			<Box sx={{ height: "65vh", p: 2 }}>
				<p>ERROR CARGANDO PUBLICACIONES</p>
			</Box>
		);

	return (
		<Box className="list-wrap">
			<Alert
				open={alert.open}
				message={alert.message}
				severity={alert.severity}
				onClose={() =>
					setAlert((prev) => ({
						...prev,
						open: false,
					}))
				}
			/>
			<Box className="list-searchbar">
				<SearchBar onChange={setQ} q={q} />
			</Box>
			<Box>
				<TableContainer
					sx={{ height: "60vh", width: "100%", p: "1rem" }}
					className="fixed-grid">
					<Table stickyHeader>
						<TableHead>
							<TableRow>
								<TableCell sx={headersCellStyles} />
								{postsHeaders.map((post) => (
									<TableCell
										key={post.id}
										sx={headersCellStyles}
										align={post.align}>
										{post.labelName}
									</TableCell>
								))}
								<TableCell sx={headersCellStyles} />
							</TableRow>
						</TableHead>
						<TableBody>
							{dataPosts.map((post, order) => (
								<TableRow key={`row-${post.id}`} sx={bodyRowStyles}>
									<TableCell align="center" sx={bodyCellStyles}>
										{order + 1}
									</TableCell>
									{postsHeaders.map((header) => (
										<TableCell
											key={`${header.id}-${post.id}`}
											align={header.align}
											sx={bodyCellStyles}>
											{post[header.id]}
										</TableCell>
									))}
									<TableCell align="center" sx={bodyCellStyles}>
										<DeleteButton action={() => deletePost(post.id)} />
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</TableContainer>
			</Box>
			<Box className="list-new-post-container">
				<NewPost action={handleCreatePost} alertMessage={showAlert}/>
			</Box>
		</Box>
	);
}

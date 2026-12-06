//REACT

//NEXT

// MUI
import { Box, Container } from "@mui/material";

//CUSTOMS COMPONENTS
import List from "@modules/posts/List";

//HOOKS

//HELPERS

//STYLES
import "./post-page.scss";

export default function PostsPage() {
	return (
		<Container maxWidth="lg" sx={{ height: "100vh" }}>
			<Box className="list-container">
				<List />
			</Box>
		</Container>
	);
}

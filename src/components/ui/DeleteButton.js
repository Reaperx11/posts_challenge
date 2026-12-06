//REACT

//NEXT

// MUI
import { Box, Button } from "@mui/material";

//CUSTOMS COMPONENTS

//HOOKS

//HELPERS

//STYLES
import "@styles/delete-button.scss";

export default function DeleteButton({ action }) {
	return (
		<Box className="">
			<Button variant="text"  sx={{fontWeight: "bolder", boxShadow: "0 0 10px 1px red", borderRadius:"1rem", bgcolor: "rgba(146, 56, 56, 0.87)" , color: "white"}} onClick={action}>
				Eliminar
			</Button>
		</Box>
	);
}

//REACT

//NEXT

// MUI
import { Box, TextField, Button } from "@mui/material";

//CUSTOMS COMPONENTS

//HOOKS

//HELPERS

//STYLES
import "@styles/new-post.scss";

const textFieldStyles = {
	"& .MuiOutlinedInput-root": {
		backgroundColor: "rgb(43, 42, 42)",
		color: "white",

		"&:hover fieldset": {
			borderColor: "white",
		},
		"&.Mui-focused fieldset": {
			borderColor: "white",
		},
	},
	"& .MuiInputBase-input::placeholder": {
		opacity: 0.7,
	},
	"& .MuiInputAdornment-root": {
		color: "white",
	},
};

export default function NewPost({ action , alertMessage }) {
	const submit = async (event) => {
		event.preventDefault();
		const form = event.currentTarget;

		const formData = new FormData(form);

		const title = formData.get("title").trim();
		const description = formData.get("description").trim();

		if (!title || !description) {
			alertMessage("Nombre y descripción son obligatorios", "warning");
			return;
		}

		try {
			await action({
				title,
				description,
			});

			form.reset();
		} catch (error) {
			console.error(error);
		}
	};
	return (
		<Box
			className="new-post-wrap"
			component="form"
			onSubmit={submit}
			sx={{
				display: "flex",
				flexDirection: "row",
				gap: 2,
				width: "100%",
				alignItems: "flex-start",
			}}>
			<TextField
				name="title"
				fullWidth
				placeholder="Nombre"
				spellCheck={false}
				autoComplete="off"
				sx={textFieldStyles}
			/>

			<TextField
				name="description"
				multiline
				rows={4}
				fullWidth
				placeholder="Descripción"
				spellCheck={false}
				autoComplete="off"
				sx={textFieldStyles}
			/>

			<Button
				variant="contained"
				type="submit"
				sx={{ flex: "1 1 30%", color: "white", bgcolor: "rgb(15, 133, 97)" }}>
				Agregar
			</Button>
		</Box>
	);
}

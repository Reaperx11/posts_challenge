import { Box, TextField, InputAdornment } from "@mui/material";

//ICONS
import ManageSearchIcon from "@mui/icons-material/ManageSearch";

//STORE
import { useDispatch } from "react-redux";

//STYLES
import "@styles/search-bar.scss";

export default function SearchBar({ onChange, q }) {
	const dispatch = useDispatch();

	return (
		<Box className="searchbar-wrap" sx={{p: "1rem"}}>
			<TextField
				value={q}
				onChange={(e) => dispatch(onChange(e.target.value))}
				fullWidth
				placeholder="Buscar ..."
				spellCheck={false}
				autoComplete="off"
				sx={{
					"& .MuiOutlinedInput-root": {
						backgroundColor: "rgb(78, 88, 82)",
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
				}}
				slotProps={{
					input: {
						startAdornment: (
							<InputAdornment position="start">
								<ManageSearchIcon fontSize="large" />
							</InputAdornment>
						),
					},
				}}
			/>
		</Box>
	);
}

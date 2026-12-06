
import { Snackbar, Alert } from "@mui/material";

export default function AlertMessage({
	open,
	message,
	severity = "info",
	onClose,
	duration = 4000,
}) {
	return (
		<Snackbar
			open={open}
			autoHideDuration={duration}
			onClose={onClose}
			anchorOrigin={{
				vertical: "bottom",
				horizontal: "right",
			}}
		>
			<Alert
				onClose={onClose}
				severity={severity}
				variant="filled"
				sx={{ width: "100%" }}
			>
				{message}
			</Alert>
		</Snackbar>
	);
}

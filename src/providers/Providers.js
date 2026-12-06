"use client";

import MuiProvider from "./MuiProvider";
import ReduxProvider from "./StoreProvider";

export default function Providers({ children }) {
	return (
		<ReduxProvider>
			<MuiProvider>{children}</MuiProvider>
		</ReduxProvider>
	);
}

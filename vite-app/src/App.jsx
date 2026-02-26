import { useState } from "react";
import Button from "./Button.jsx";
import Count from "./Count.jsx";
function App() {
	const [count, setCount] = useState(0);

	return (
		<div
			style={{
				textAlign: "center",
				marginTop: "50px",
				fontFamily: "Arial, sans-serif",
				color: "#333",
				flexDirection: "column",
				display: "flex",
			}}
		>
			<Count value={count} />
			<Button onClick={() => setCount(count + 1)} />
		</div>
	);
}

export default App;

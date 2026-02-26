export default function Button({ onClick }) {
	return (
		<button
			onClick={onClick}
			style={{ padding: "10px 20px", fontSize: "16px" }}
		>
			+
		</button>
	);
}

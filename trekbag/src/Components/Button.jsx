function Button({ text = "Button", type = "secondary", onClick = () => {} }) {
	return (
		<button
			className={`btn ${type === "secondary" ? "btn--secondary" : ""}`}
			onClick={onClick}
		>
			{text}
		</button>
	);
}

export default Button;

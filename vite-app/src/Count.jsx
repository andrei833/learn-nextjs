export default function Count({ value }) {
	return (
		<div>
			<CountLabel />
			<span>{value}</span>
		</div>
	);
}

function CountLabel() {
	return (
		<div>
			<span>Count: </span>
		</div>
	);
}

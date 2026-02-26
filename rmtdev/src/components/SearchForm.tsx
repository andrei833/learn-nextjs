import { useSearchTextContext } from "../lib/hooks";

export default function SearchForm() {
	const { searchText, handleSearchTextChange } = useSearchTextContext()!;
	return (
		<form action="#" className="search" onSubmit={(e) => e.preventDefault()}>
			<button type="submit">
				<i className="fa-solid fa-magnifying-glass"></i>
			</button>

			<input
				name="search-text"
				value={searchText}
				onChange={(e) => {
					handleSearchTextChange(e.target.value);
					// if (!searchText) return;
					// fetch(
					// 	`https://bytegrad.com/course-assets/projects/rmtdev/api/data?search=${searchText}`
					// );
				}}
				spellCheck="false"
				type="text"
				required
				placeholder="Find remote developer jobs..."
			/>
		</form>
	);
}

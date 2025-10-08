import "./assets/App.css";
import AddHabitModal from "./components/AddHabitModal";
function App() {
	// const addHabitHandler = () => {
	// 	console.log("addHabitHandler");
	// };
	return (
		<>
			<main className="bg-sky-300 max-w-[500px] mx-auto p-[20px] m-2 h-[95vh] rounded-md">
				<h1 className="text-2xl font-bold text-center">Habbt App</h1>
				{/* <button
					className="bg-sky-500 p-2 rounded-md"
					onClick={addHabitHandler}
				>
					Add
				</button> */}
				<AddHabitModal />
			</main>
		</>
	);
}

export default App;

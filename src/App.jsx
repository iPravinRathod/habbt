import { useState } from "react";
import "./assets/App.css";
import AddHabitModal from "./components/AddHabitModal";
function App() {
	const [habits, setHabits] = useState([]);
	const addHabitHandler = (props) => {
		setHabits([...habits, props]);
	};
	return (
		<>
			<main className="bg-sky-300 max-w-[500px] mx-auto p-[20px] m-2 h-[95vh] rounded-md">
				<h1 className="text-2xl font-bold text-center">Habbt App</h1>

				<AddHabitModal addHabitHandler={addHabitHandler} />

				{habits.length > 0 ? (
					<div>
						{habits.map((habit, index) => (
							<div
								key={index}
								className="flex items-center justify-between border-b p-3 cursor-pointer"
							>
								{/* <div className="w-6 h-6 flex items-center justify-center">
									icon
								</div> */}

								{/* Center text */}
								<div className="flex-1 text-left ml-2 font-medium">
									{habit.habitName}
								</div>

								{/* Right checkbox */}
								<input
									type="checkbox"
									checked={habit.completed}
									onChange={(e) => {
										setHabits((prevHabits) => {
											const updatedHabits = [
												...prevHabits,
											];
											updatedHabits[index] = {
												...habit,
												completed: e.target.checked,
											};
											return updatedHabits;
										});
									}}
									className="w-5 h-5 accent-green-500"
								/>
							</div>
						))}
					</div>
				) : (
					<div>No habits added</div>
				)}
			</main>
		</>
	);
}

export default App;

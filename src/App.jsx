import { useEffect, useState } from "react";
import "./assets/App.css";
import AddHabitModal from "./components/AddHabitModal";
import { listHabits, createHabit, toggleHabit } from "./api";

function App() {
	const [habits, setHabits] = useState([]);
	const [loading, setLoading] = useState(true);

	// 1) Load from backend once
	useEffect(() => {
		(async () => {
			try {
				const data = await listHabits(); // [{ _id, name, completed }]
				setHabits(data);
			} finally {
				setLoading(false);
			}
		})();
	}, []);

	// 2) Create → save to backend → update UI
	const addHabitHandler = async (payload) => {
		// Your modal currently passes { habitName, completed? }.
		// Accept both a string or your object:
		const name =
			typeof payload === "string"
				? payload
				: payload?.habitName || payload?.name || "";

		if (!name.trim()) return;

		const created = await createHabit(name.trim()); // { _id, name, completed:false }
		setHabits((prev) => [created, ...prev]);
	};

	// 3) Toggle completed → backend then UI
	const onToggle = async (id) => {
		// optimistic UI (optional):
		setHabits((prev) =>
			prev.map((h) =>
				h._id === id ? { ...h, completed: !h.completed } : h
			)
		);
		try {
			const updated = await toggleHabit(id);
			setHabits((prev) => prev.map((h) => (h._id === id ? updated : h)));
		} catch {
			// revert if failed (optional)
			setHabits((prev) =>
				prev.map((h) =>
					h._id === id ? { ...h, completed: !h.completed } : h
				)
			);
		}
	};

	return (
		<>
			<main className="bg-sky-300 max-w-[500px] mx-auto p-[20px] m-2 h-[95vh] rounded-md">
				<h1 className="text-2xl font-bold text-center">Habbt App</h1>

				{/* Pass the SAME handler you used; we made it call the API */}
				<AddHabitModal addHabitHandler={addHabitHandler} />

				{loading ? (
					<div>Loading…</div>
				) : habits.length > 0 ? (
					<div>
						{habits.map((habit) => {
							// Support both shapes:
							const id = habit._id ?? habit.id; // backend uses _id
							const label =
								habit.name ?? habit.habitName ?? "Untitled";
							const checked = Boolean(habit.completed);

							return (
								<div
									key={id || label} // prefer id; fallback to label
									className="flex items-center justify-between border-b p-3 cursor-pointer"
								>
									<div className="flex-1 text-left ml-2 font-medium">
										{label}
									</div>

									<input
										type="checkbox"
										checked={checked}
										onChange={() => id && onToggle(id)}
										className="w-5 h-5 accent-green-500"
									/>
								</div>
							);
						})}
					</div>
				) : (
					<div>No habits added</div>
				)}
			</main>
		</>
	);
}

export default App;

"use client";

import {
	Button,
	Modal,
	ModalBody,
	ModalFooter,
	ModalHeader,
} from "flowbite-react";
import { useState } from "react";
import Alert from "../utils/AlertService";

export default function AddHabitModal({ addHabitHandler }) {
	const [openModal, setOpenModal] = useState(false);
	const [inputData, setInputData] = useState({
		category: "select",
		habitName: "",
		frequency: "Frequency",
		startDate: "",
		endDate: "",
		completed: false,
	});

	const saveHabitHandler = () => {
		addHabitHandler(inputData);
		setOpenModal(false);
		Alert.success("Habit Added");
	};

	return (
		<>
			<Button onClick={() => setOpenModal(true)}>Add</Button>
			<Modal
				show={openModal}
				onClose={() => setOpenModal(false)}
				className="bg-green-300"
			>
				<ModalHeader>Add Habit</ModalHeader>
				<ModalBody className="bg-sky-300">
					<div className="space-y-6">
						<select
							name=""
							id=""
							className="w-full"
							value={inputData.category}
							onChange={(e) => {
								setInputData({
									...inputData,
									category: e.target.value,
								});
							}}
						>
							<option value="select" disabled>
								Select Category
							</option>
							<option value="Art">Art</option>
							<option value="Social">Social</option>
							<option value="Health">Health</option>
						</select>

						<input
							type="text"
							name=""
							id=""
							placeholder="Enter Habit Name"
							className="w-full"
							value={inputData.habitName}
							onChange={(e) => {
								setInputData({
									...inputData,
									habitName: e.target.value,
								});
							}}
						/>

						<select
							name=""
							id=""
							className="w-full"
							value={inputData.frequency}
							onChange={(e) => {
								setInputData({
									...inputData,
									frequency: e.target.value,
								});
							}}
						>
							<option value="Frequency" disabled>
								Select Frequency
							</option>
							<option value="Every day">Every day</option>
						</select>
						<label htmlFor="startDate" className="w-[50%]">
							Start Date
						</label>
						<input
							type="date"
							name=""
							id="startDate"
							className="w-full"
							value={inputData.startDate}
							onChange={(e) => {
								setInputData({
									...inputData,
									startDate: e.target.value,
								});
							}}
						/>
						<label htmlFor="endDate">End Date</label>
						<input
							type="date"
							name=""
							id=""
							className="w-full"
							value={inputData.endDate}
							onChange={(e) => {
								setInputData({
									...inputData,
									endDate: e.target.value,
								});
							}}
						/>
					</div>
				</ModalBody>
				<ModalFooter>
					<Button onClick={saveHabitHandler}>Save</Button>
					<Button
						color="alternative"
						onClick={() => setOpenModal(false)}
					>
						Close
					</Button>
				</ModalFooter>
			</Modal>
		</>
	);
}

"use client";

import {
	Button,
	Modal,
	ModalBody,
	ModalFooter,
	ModalHeader,
} from "flowbite-react";
import { useState } from "react";

export default function AddHabitModal() {
	const [openModal, setOpenModal] = useState(false);

	return (
		<>
			<Button onClick={() => setOpenModal(true)}>Add</Button>
			<Modal show={openModal} onClose={() => setOpenModal(false)}>
				<ModalHeader>Add Habit</ModalHeader>
				<ModalBody>
					<div className="space-y-6">
						<p className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
							With less than a month to go before the European
							Union enacts new consumer privacy laws for its
							citizens, companies around the world are updating
							their terms of service agreements to comply.
						</p>
						<p className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
							The European Union’s General Data Protection
							Regulation (G.D.P.R.) goes into effect on May 25 and
							is meant to ensure a common set of data rights in
							the European Union. It requires organizations to
							notify users as soon as possible of high-risk data
							breaches that could personally affect them.
						</p>

						<select name="" id="">
							<option value="1">Category</option>
							<option value="1">Art</option>
							<option value="2">Social</option>
							<option value="3">Health</option>
						</select>

						<input
							type="text"
							name=""
							id=""
							placeholder="Habit Name"
						/>

						<select name="" id="">
							<option value="1">Frequency</option>
							<option value="1">Every day</option>
						</select>

						<input type="date" name="" id="" />
						<input type="date" name="" id="" />
					</div>
				</ModalBody>
				<ModalFooter>
					<Button onClick={() => setOpenModal(false)}>Save</Button>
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

import { useState } from "react";
import "./App.css";
// Change this line to explicitly import Home
import Home from "@/pages/Home";

function App() {
	const [count, setCount] = useState(0);

	return (
		<>
			<Home />
		</>
	);
}

export default App;

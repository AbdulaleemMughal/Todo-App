import { TodoInput } from "./components/TodoInput";
import { Toaster } from "react-hot-toast";

export default function App() {
  return (
    <>
      <TodoInput />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 2000,
        }}
      />
    </>
  );
}

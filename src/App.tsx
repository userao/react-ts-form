import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import RegistrationForm from "./components/RegistrationForm/RegistrationForm";
import Navigation from "./components/Navigation/Navigation";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import SignInForm from "./components/SignInForm/SignInForm";
import Todos from "./components/Todos/todos";

function App() {
    return (
        <Provider store={store}>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Navigation />} />
                    <Route path="signup" element={<RegistrationForm />} />
                    <Route path="signin" element={<SignInForm />} />
                    <Route path="todos" element={<Todos />} />
                    <Route path="*" element={<div>404 not found</div>} />
                </Routes>
            </BrowserRouter>
        </Provider>
    );
}

export default App;

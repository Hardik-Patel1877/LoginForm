import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import HomePage from './pages/HomePage.jsx'
import UsersPage from './pages/UsersPage.jsx'
import Navbar from './components/Navbar.jsx'
import { useSelector } from 'react-redux'

export default function App() {
	const user = useSelector((state) => state.user.user)
	const isAdmin = user?.is_admin === 1 || user?.is_admin === '1' || user?.is_admin === true

	return (
		<div className="app-container">
			<Navbar />
			<Routes>
				<Route path="/" element={<Navigate to="/login" replace />} />
				<Route path="/login" element={<LoginPage />} />
				<Route path="/register" element={<RegisterPage />} />
				<Route path="/home" element={user ? <HomePage /> : <Navigate to="/login" replace />} />
				<Route path="/users" element={user && isAdmin ? <UsersPage /> : <Navigate to="/home" replace />} />
				<Route path="*" element={<Navigate to="/login" replace />} />
			</Routes>
		</div>
	)
}



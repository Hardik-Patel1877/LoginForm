import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { clearUser } from '../store/userSlice.js'
import { apiLogout } from '../services/api.js'

export default function Navbar(){
	const location = useLocation()
	const navigate = useNavigate()
	const dispatch = useDispatch()
	const user = useSelector((s)=>s.user.user)
	const isAdmin = user?.is_admin === 1 || user?.is_admin === '1' || user?.is_admin === true

	const onLogout = async () => {
		try{
			await apiLogout()
			alert('Logged out successfully')
		}finally{
			dispatch(clearUser())
			navigate('/login', { replace: true })
		}
	}

	return (
		<div className="navbar">
			<div className="nav-left">
				<div className="brand">Task Web App</div>
			</div>
			<div className="nav-right">
				{!user && (<>
					<Link to="/login"><button className={`btn ${location.pathname==='/login'?'primary':'ghost'}`}>Login</button></Link>
					<Link to="/register"><button className={`btn ${location.pathname==='/register'?'primary':'ghost'}`}>Register</button></Link>
				</>)}
				{user && (<>
					<Link to="/home"><button className="btn ghost">Home</button></Link>
					{isAdmin && <Link to="/users"><button className={`btn ${location.pathname==='/users'?'primary':'ghost'}`}>Users</button></Link>}
					<div style={{color:'#9fb0d0'}}>Hi, {user?.name}</div>
					<button className="btn danger" onClick={onLogout}>Logout</button>
				</>)}
			</div>
		</div>
	)
}



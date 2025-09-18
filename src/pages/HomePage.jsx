import { useSelector } from 'react-redux'

export default function HomePage(){
	const user = useSelector((s)=>s.user.user)
	return (
		<div className="container">
			<div className="card">
				<div className="welcome">{`Welcome, ${user?.name}! 🎉 We're glad to see you. Let’s get started!`}</div>
			</div>
		</div>
	)
}



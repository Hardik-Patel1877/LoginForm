import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { apiLogin } from '../services/api.js'
import { setUser } from '../store/userSlice.js'

const schema = Yup.object({
	email: Yup.string().email('Invalid email').required('Required'),
	password: Yup.string().min(6,'Min 6 chars').required('Required'),
})

export default function LoginPage(){
	const navigate = useNavigate()
	const dispatch = useDispatch()
	const user = useSelector((s)=>s.user.user)

	useEffect(()=>{
		if(user){
			navigate('/home', { replace: true })
		}
	},[user,navigate])

	return (
		<div className="container">
			<div className="card">
				<h2 style={{marginTop:0}}>Login</h2>
				<Formik
					initialValues={{ email:'', password:'' }}
					validationSchema={schema}
					onSubmit={async (values, { setSubmitting, setStatus, setFieldError })=>{
						setStatus(undefined)
						try{
							const res = await apiLogin({ email: values.email, password: values.password })
							if(res?.success){
								dispatch(setUser(res.data))
								navigate('/home', { replace: true })
								alert('Login successful')
							}else{
								const msg = (res?.message || '').toLowerCase()
								if(msg.includes('email')) setFieldError('email', res.message)
								else if(msg.includes('password')) setFieldError('password', res.message)
								else setStatus(res?.message || 'Login failed')
								alert(res?.message || 'Login failed')
							}
						}catch(err){
							const msg = (err?.response?.data?.message || err?.message || 'Login failed')
							setStatus(msg)
							alert(msg)
						}finally{
							setSubmitting(false)
						}
					}}
				>
					{({ isSubmitting, status, setFieldValue })=> (
						<Form className="grid">
							{}
							<div style={{marginBottom:'20px', padding:'15px', backgroundColor:'#f0f8ff', borderRadius:'8px', border:'1px solid #b3d9ff'}}>
								<div style={{fontWeight:'bold', marginBottom:'10px', color:'#0066cc'}}>Demo Credentials:</div>
								<div style={{display:'flex', gap:'10px', flexWrap:'wrap'}}>
									<button 
										type="button" 
										onClick={()=>{
											setFieldValue('email', 'user@demo.com')
											setFieldValue('password', '123456')
										}}
										style={{padding:'8px 12px', fontSize:'12px', backgroundColor:'#4ecdc4', color:'white', border:'none', borderRadius:'4px', cursor:'pointer'}}
									>
										Fill User (user@demo.com)
									</button>
								</div>
							</div>

							<div>
								<div className="label">Email</div>
								<Field name="email" type="email" className="input" placeholder="you@example.com" />
								<ErrorMessage name="email" component="div" className="error" />
							</div>
							<div>
								<div className="label">Password</div>
								<Field name="password" type="password" className="input" placeholder="******" />
								<ErrorMessage name="password" component="div" className="error" />
							</div>

							{status && <div className="error">{status}</div>}
							<div className="row" style={{justifyContent:'flex-end'}}>
								<button type="submit" disabled={isSubmitting} className="btn primary">{isSubmitting?'Logging in...':'Login'}</button>
							</div>
						</Form>
					)}
				</Formik>
			</div>
		</div>
	)
}



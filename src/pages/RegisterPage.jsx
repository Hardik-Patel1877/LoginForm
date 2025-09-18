import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { apiRegister } from '../services/api.js'
import { useNavigate } from 'react-router-dom'

const schema = Yup.object({
	name: Yup.string().required('Required'),
	email: Yup.string().email('Invalid email').required('Required'),
	number: Yup.string().matches(/^\d{10}$/,'Must be 10 digits').required('Required'),
	gender: Yup.string().oneOf(['Male','Female']).required('Required'),
	is_admin: Yup.string().oneOf(['0','1']).required('Required'),
	password: Yup.string().length(6,'Password must be exactly 6 characters').required('Required'),
	confirm_password: Yup.string()
		.oneOf([Yup.ref('password')],'Passwords must match')
		.length(6,'Confirm password must be exactly 6 characters')
		.required('Required'),
})

export default function RegisterPage(){
	const navigate = useNavigate()

	return (
		<div className="container">
			<div className="card">
				<h2 style={{marginTop:0}}>Register</h2>
				<Formik
					initialValues={{ name:'', email:'', number:'', gender:'Male', is_admin:'0', password:'', confirm_password:'' }}
					validationSchema={schema}
					onSubmit={async (values, { setSubmitting, setStatus, resetForm, setFieldError })=>{
						setStatus(undefined)
						try{
							const res = await apiRegister({
								name: values.name,
								email: values.email,
								number: values.number,
								gender: values.gender,
								password: values.password,
								confirm_password: values.confirm_password,
								is_admin: values.is_admin, // send '1' or '0'
							})
							if(res?.success){
								resetForm()
								navigate('/login', { replace: true })
								alert('User registered successfully. Please login.')
							}else{
								const msg = (res?.message || '').toLowerCase()
								if(msg.includes('email')) setFieldError('email', res.message)
								else if(msg.includes('name')) setFieldError('name', res.message)
								else if(msg.includes('number') || msg.includes('mobile') || msg.includes('phone')) setFieldError('number', res.message)
								else if(msg.includes('password')) setFieldError('password', res.message)
								else setStatus(res?.message || 'Registration failed')
								alert(res?.message || 'Registration failed')
							}
						}catch(err){
							const msg = (err?.response?.data?.message || err?.message || 'Registration failed')
							setStatus(msg)
							alert(msg)
						}finally{
							setSubmitting(false)
						}
					}}
				>
					{({ isSubmitting, status, values, setFieldValue })=> (
						<Form className="grid">
							<div className="row">
								<div style={{flex:1,minWidth:240}}>
									<div className="label">Name</div>
									<Field name="name" type="text" className="input" placeholder="John Doe" />
									<ErrorMessage name="name" component="div" className="error" />
								</div>
								<div style={{flex:1,minWidth:240}}>
									<div className="label">Email</div>
									<Field name="email" type="email" className="input" placeholder="you@example.com" />
									<ErrorMessage name="email" component="div" className="error" />
								</div>
							</div>
							<div className="row">
								<div style={{flex:1,minWidth:200}}>
									<div className="label">Number</div>
									<Field name="number" type="text" className="input" placeholder="1234567890" />
									<ErrorMessage name="number" component="div" className="error" />
								</div>
								<div style={{flex:1,minWidth:200}}>
									<div className="label">Gender</div>
									<div className="row" style={{gap:16}}>
										<label><Field type="radio" name="gender" value="Male" /> Male</label>
										<label><Field type="radio" name="gender" value="Female" /> Female</label>
									</div>
									<ErrorMessage name="gender" component="div" className="error" />
								</div>
								<div style={{flex:1,minWidth:200}}>
									<div className="label">Select role</div>
									<select name="is_admin" className="input" value={values.is_admin} onChange={(e)=>setFieldValue('is_admin', e.target.value)}>
										<option value="0">User</option>
										<option value="1">Admin</option>
									</select>
									<ErrorMessage name="is_admin" component="div" className="error" />
								</div>
							</div>
							<div className="row">
								<div style={{flex:1,minWidth:240}}>
								<div className="label">Password (exactly 6 characters)</div>
								<Field name="password" type="password" maxLength={6} className="input" placeholder="e.g. abc123" />
									<ErrorMessage name="password" component="div" className="error" />
								</div>
								<div style={{flex:1,minWidth:240}}>
								<div className="label">Confirm Password</div>
								<Field name="confirm_password" type="password" maxLength={6} className="input" placeholder="repeat password" />
									<ErrorMessage name="confirm_password" component="div" className="error" />
								</div>
							</div>
							{status && <div className="error">{status}</div>}
							<div className="row" style={{justifyContent:'flex-end'}}>
								<button type="submit" disabled={isSubmitting} className="btn primary">{isSubmitting?'Registering...':'Register'}</button>
							</div>
						</Form>
					)}
				</Formik>
			</div>
		</div>
	)
}



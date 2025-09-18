import { useEffect, useState } from 'react'
import { apiUserList, apiUpdateUser, apiDeleteUser } from '../services/api.js'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'

const editSchema = Yup.object({
	name: Yup.string().required('Required'),
	email: Yup.string().email('Invalid email').required('Required'),
	number: Yup.string().matches(/^\d{10}$/,'Must be 10 digits').required('Required'),
	gender: Yup.string().oneOf(['Male','Female']).required('Required'),
})

export default function UsersPage(){
	const [users,setUsers] = useState([])
	const [loading,setLoading] = useState(false)
	const [editUser,setEditUser] = useState(null)
	const [deleteUser,setDeleteUser] = useState(null)

	const load = async ()=>{
		setLoading(true)
		try{
			const res = await apiUserList()
			if(res?.success){
				setUsers(res.data || [])
			}
		}finally{
			setLoading(false)
		}
	}

	useEffect(()=>{ load() },[])

	return (
		<div className="container">
			<div className="card">
				<div className="row" style={{justifyContent:'space-between',alignItems:'center'}}>
					<h2 style={{margin:0}}>Users</h2>
					<button className="btn ghost" onClick={load}>{loading?'Refreshing...':'Refresh'}</button>
				</div>
				<div style={{overflowX:'auto'}}>
					<table className="table">
						<thead>
							<tr>
								<th>id</th>
								<th>User name</th>
								<th>Email</th>
								<th>Number</th>
								<th>Gender</th>
								<th>Is Admin</th>
								<th>Actions</th>
							</tr>
						</thead>
						<tbody>
							{users.map(u=> (
								<tr key={u.id}>
									<td>{u.id}</td>
									<td>{u.name}</td>
									<td>{u.email}</td>
									<td>{u.number}</td>
									<td>{u.gender}</td>
									<td>{u.is_admin==='1'?'Yes':'No'}</td>
									<td className="row" style={{gap:8}}>
										<button className="btn ghost" onClick={()=>setEditUser(u)}>Edit</button>
										<button className="btn danger" onClick={()=>setDeleteUser(u)}>Delete</button>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>

			{editUser && (
				<div className="modal-backdrop" onClick={()=>setEditUser(null)}>
					<div className="modal" onClick={(e)=>e.stopPropagation()}>
						<div className="modal-header">Edit User</div>
						<div className="modal-body">
							<Formik
								initialValues={{ name: editUser.name || '', email: editUser.email || '', number: editUser.number || '', gender: editUser.gender || 'Male' }}
								validationSchema={editSchema}
								onSubmit={async (values,{ setSubmitting, setStatus })=>{
									setStatus(undefined)
									try{
										const res = await apiUpdateUser({ user_id: editUser.id, name: values.name, email: values.email, number: values.number, gender: values.gender })
											if(res?.success){
											setEditUser(null)
												await load()
												alert('User updated successfully')
										}else{
												setStatus(res?.message || 'Update failed')
												alert(res?.message || 'Update failed')
										}
									}catch(err){
										setStatus('Update failed')
										alert('Update failed')
									}finally{
										setSubmitting(false)
									}
								}}
							>
								{({ isSubmitting, status })=> (
									<Form className="grid">
										<div>
											<div className="label">Name</div>
											<Field name="name" type="text" className="input" />
											<ErrorMessage name="name" component="div" className="error" />
										</div>
										<div>
											<div className="label">Email</div>
											<Field name="email" type="email" className="input" disabled />
											<ErrorMessage name="email" component="div" className="error" />
										</div>
										<div>
											<div className="label">Number</div>
											<Field name="number" type="text" className="input" />
											<ErrorMessage name="number" component="div" className="error" />
										</div>
										<div>
											<div className="label">Gender</div>
											<div className="row" style={{gap:16}}>
												<label><Field type="radio" name="gender" value="Male" /> Male</label>
												<label><Field type="radio" name="gender" value="Female" /> Female</label>
											</div>
											<ErrorMessage name="gender" component="div" className="error" />
										</div>
										{status && <div className="error">{status}</div>}
										<div className="modal-footer">
											<button type="button" className="btn ghost" onClick={()=>setEditUser(null)}>Cancel</button>
											<button type="submit" disabled={isSubmitting} className="btn primary">{isSubmitting?'Saving...':'Save'}</button>
										</div>
									</Form>
								)}
							</Formik>
						</div>
					</div>
				</div>
			)}

			{deleteUser && (
				<div className="modal-backdrop" onClick={()=>setDeleteUser(null)}>
					<div className="modal" onClick={(e)=>e.stopPropagation()}>
						<div className="modal-header">Delete User</div>
						<div className="modal-body">
							<div style={{marginBottom:16}}>Are you sure you want to delete the user records ?</div>
							<div className="modal-footer">
								<button className="btn ghost" onClick={()=>setDeleteUser(null)}>Cancel</button>
								<button className="btn danger" onClick={async()=>{
									await apiDeleteUser(deleteUser.id)
									setDeleteUser(null)
									await load()
									alert('User deleted successfully')
								}}>Delete</button>
							</div>
						</div>
					</div>
				</div>
			)}
		</div>
	)
}



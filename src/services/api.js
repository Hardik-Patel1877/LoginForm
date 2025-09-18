import axios from 'axios'


export const BACKEND_URL = 'https://rainflowweb.com/demo/react_test'

const api = axios.create({
	baseURL: BACKEND_URL,
	timeout: 30000,
})

function toFormData(payload){
	const fd = new FormData()
	Object.entries(payload || {}).forEach(([key, value]) => {
		fd.append(key, value)
	})
	return fd
}

async function postForm(endpoint, payload){
	try{
		const { data } = await api.post(endpoint, toFormData(payload), { headers: {} })
		return data
	}catch(err){
		const message = err?.response?.data?.message || err?.message || 'Request failed'
		throw new Error(message)
	}
}

async function getJson(endpoint){
	try{
		const { data } = await api.get(endpoint, { headers: {} })
		return data
	}catch(err){
		const message = err?.response?.data?.message || err?.message || 'Request failed'
		throw new Error(message)
	}
}

export function apiRegister({ name, email, number, gender, password, confirm_password, is_admin }){
	return postForm('/new_user.php', { name, email, number, gender, password, confirm_password, is_admin })
}

export function apiLogin({ email, password }){
	return postForm('/login.php', { email, password })
}

export function apiLogout(){
	return getJson('/logout.php')
}

export function apiUserList(){
	return getJson('/user_list.php')
}

export function apiUpdateUser({ user_id, name, email, number, gender }){
	return postForm('/update_user.php', { user_id, name, email, number, gender })
}

export function apiDeleteUser(user_id){
	return getJson(`/delete_user.php?user_id=${encodeURIComponent(user_id)}`)
}



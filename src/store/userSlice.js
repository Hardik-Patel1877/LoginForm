import { createSlice } from '@reduxjs/toolkit'

const initialState = {
	user: JSON.parse(localStorage.getItem('auth_user') || 'null'),
}

const userSlice = createSlice({
	name: 'user',
	initialState,
	reducers: {
		setUser(state, action) {
			state.user = action.payload
			localStorage.setItem('auth_user', JSON.stringify(action.payload))
		},
		clearUser(state) {
			state.user = null
			localStorage.removeItem('auth_user')
		},
	},
})

export const { setUser, clearUser } = userSlice.actions
export default userSlice.reducer



import { useState, type ChangeEvent } from 'react'
import './App.css'

function App() {
	interface User {
		id: number,
		name: string,
		address: string,
		gender: string
	}
	const initialState = { id: new Date().getTime(), name: '', address: '', gender: '' }

	const [user, setUser] = useState<User>(initialState)
	const [allUsers, setAllUsers] = useState<User[]>(() => {
		const raw = localStorage.getItem("userDetails")
		return raw ? JSON.parse(raw) : []
	})
	const [isUpdating, setIsUpdating] = useState(false)

	const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target
		setUser({
			...user,
			[name]: value
		})
	}

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault()
		const updatedUsers = [...allUsers, user]
		localStorage.setItem("userDetails", JSON.stringify(updatedUsers))
		setAllUsers(updatedUsers)
		setUser(initialState)
		setIsUpdating(false)
	}

	const handleUpdateSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault()
		const updatedUser = user;
		const matchedUserIndex:number = allUsers.findIndex(element => element.id===updatedUser.id)
		const newAllUsers = [...allUsers]
		newAllUsers[matchedUserIndex] = updatedUser
		localStorage.setItem("userDetails", JSON.stringify(newAllUsers))
		setAllUsers(newAllUsers)
		setIsUpdating(false)
	}

	const handleEdit = (id: number) => {
		setIsUpdating(true)
		const singleUser = allUsers.filter(user => user.id===id)[0]
		setUser(singleUser)
	}

	const handleDelete = (id: number) => {
		const newAllUsers = allUsers.filter(user => user.id!==id)
		localStorage.setItem('userDetails', JSON.stringify(newAllUsers));
		setAllUsers(newAllUsers)
	}

	return (
		<>
			<h1>This is app</h1>
			<form onSubmit={handleSubmit}>
				<div>
					<label htmlFor="nameInput">Name:</label>
					<input type="text" name="name" id="nameInput" onChange={handleChange} value={user.name} />
				</div>
				<div>
					<label htmlFor="addressInput">Address:</label>
					<input type="text" name="address" id="addressInput" onChange={handleChange} value={user.address}/>
				</div>
				<div>
					<span>Gender:</span>
					<label htmlFor="genderInputM">Male</label>
					<input type="radio" name="gender" id="genderInputM" value='male' onChange={handleChange} checked={user.gender==='male'}/>
					<label htmlFor="genderInputF">Female</label>
					<input type="radio" name="gender" id="genderInputF" value='female' onChange={handleChange} checked={user.gender==='female'}/>
				</div>
				{
					isUpdating ?
					<button type="button" onClick={(e) => handleUpdateSubmit(e)}>Update</button> :
					<button type="submit">Create</button>
				}
			</form>


			<div style={{ display: 'flex', gap: '30px' }}>
				{
					allUsers ?

						// console.log('all users', allUsers)
						allUsers?.map((user) => {
							return (
								<div style={{ backgroundColor: 'lightcoral', padding: '10px' }}>
									<p>Name: {user.name}</p>
									<p>Address: {user.address}</p>
									<p>Gender: {user.gender}</p>
									<div style={{display: 'flex', gap: '10px'}}>
										<button onClick={() => handleEdit(user.id)}>Edit</button>
										<button onClick={() => handleDelete(user.id)}>Delete</button>
									</div>
								</div>
							)
						}) :

						''
				}
			</div>
		</>
	)
}

export default App

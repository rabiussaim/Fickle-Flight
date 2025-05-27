import axios from 'axios'
import React, { useEffect, useState } from 'react'



function Signup() {

  const [user, setUser] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    phone2: ''
  })

  const [getUser, setGetUser] = useState([])

  // const [allUsers,setAllUsers] =([])

  const handleChange = (event) => {
    setUser({ ...user, [event.target.name]: event.target.value })
  }
  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      const res = await axios.post('http://localhost:5000/api/v1/register', user)
      console.log("res");
      getAllUsers()
    } catch (error) {
      console.log(error, "errror")
    }
  }

  const getAllUsers = () => {
    axios.get('http://localhost:5000/api/v1/get')
      .then((res) => {
        console.log(res, 'res')
        setGetUser(res.data.user)
      })
      .catch((err) => {
        console.log(err, 'err')
      })
  };



  const deleteUser = (id) => {
    axios
      .delete(`http://localhost:5000/api/v1/delete/${id}`)
      .then((res) => {
        getAllUsers();
      })
      .catch((error) => {
        console.log(error);
      })
  }


  useEffect(() => {
    getAllUsers()
  }, [])

  return (
    <>
      <div>

        <div className="flex items-center justify-center min-h-screen bg-gray-100">
          <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-center mb-6">Sign Up</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  name="name"
                  value={user.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 mt-1 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  name="email"
                  value={user.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 mt-1 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <input
                  type="password"
                  name="password"
                  value={user.password}
                  onChange={handleChange}
                  className="w-full px-4 py-2 mt-1 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <input
                  type="number"
                  name="phone"
                  value={user.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 mt-1 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <input
                  type="number"
                  name="phone2"
                  value={user.phone2}
                  onChange={handleChange}
                  className="w-full px-4 py-2 mt-1 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition duration-300"
              >
                Sign Up
              </button>
            </form>
          </div>
        </div>

        {getUser.map((val) => {
          return (
            <div>
              <h1>{val.name}</h1>

              <h1>{val.email}</h1>
              <h1>{val.phone}</h1>
              <h1>{val.phone2}</h1>
              <button onClick={() => deleteUser(val._id)}  >Delete</button>
            </div>
          )
        })}
      </div>
    </>
  )
}

export default Signup;
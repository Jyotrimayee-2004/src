import React from 'react'

const UserList = () => {
let data =[
    {
    name: "tanisha",
    email: "tanisha@gmail.com",
     rollno:12
   },
   {
    name: "manisha",
    email: "manisha@gmail.com",
    rollno:13
   },
   {
    name: "barsha",
    email: "barsha@gmail.com",
     rollno:14
   },
   {
    name: "ritika",
    email: "ritika@gmail.com",
    rollno:15
   },
]

  return (
    <div>
      {data.map(({ name,email,rollno}) =>{
        return(
            <div>
                <h1>{name}</h1>
                <p>{email}</p>
                <p>{rollno}</p>
                </div>
        )

      })}
    </div>

  )
}

export default UserList

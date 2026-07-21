import React from 'react'

const Register = () => {
    function handleRegister(event){
        event.preventDefault()
console.log("hello world")
    }
    let age = 25
    const email="rakesh@gmail.com"
  return (
    
        <form>
            {age >18 && email === "ramesh@gmail.com"?(
                <div>
      <input type='email' placeholder='enter email'></input>
      <button onClick={handleRegister}>submit</button>
      </div>
      ) : (
        <p> You are a small kid ,come back when you are 18 or above 18 also you email is</p>
      )}
      </form>

  )
}

export default Register

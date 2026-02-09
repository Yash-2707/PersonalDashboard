import React, { useState } from 'react'
import {useNavigate} from "react-router-dom"

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error , setError] = useState('')
  const [loading , setLoading] = useState(false)

  const navigate = useNavigate()

  //Submit handler
  const handleSubmit = async(e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const response = await fetch('http://localhost:8000/api/login/' , {
        method : 'POST',
        headers : {
          'Content-Type' : 'application/json'
        },
        body : JSON.stringify({email , password})
      })

      const data = await response.json()
      if(data.success){
        navigate('/dashboard')
      }
      else{
        setError(data.message || 'Login failed. Please check your credential')
      }
    } catch (error) {
      setError('Login failed. Please check your credentials and try again.')
    }
    finally{
      setLoading(false)
    }
  }

  return (
    <div className="bg-zinc-900 min-h-screen overflow-hidden text-white">
      
      {/* Navbar */}
      <nav className="h-16 w-full grid grid-cols-[auto_1fr] px-6 bg-zinc-900 border-b border-gray-400/30">
        <div className="flex items-center">
          <img src="/image.png" alt="AI Planner Logo" className="h-10 w-auto" />
        </div>

        <div className="flex items-center justify-end gap-4 text-sm">
          <a href="/signin" className="text-gray-400 hover:text-white transition" >
            New here?
          </a>
          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md transition">
            Sign Up
          </button>
        </div>
      </nav>

      {/* Center Area */}
      <div className="h-[calc(100vh-4rem)] flex items-center justify-center">
        
        {/* Login Card */}
        <div className="w-full max-w-md bg-zinc-800 rounded-xl p-8 border border-gray-400/20">
          
          <h1 className="text-2xl font-semibold text-center mb-2">
            Login in
          </h1>
          <p className="text-center text-gray-400 mb-6 text-sm">
            Welcome back, builder
          </p>

          {error && (
            <div className='text-red-500 text-sm mb-4'>{error} </div>
          )}

          {/* Form */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm text-gray-400 mb-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="
                  w-full
                  bg-zinc-900
                  border border-gray-400/20
                  rounded-md
                  px-3 py-2
                  text-sm
                  text-white
                  placeholder-gray-500
                  focus:outline-none
                  focus:border-blue-500/60
                  focus:ring-1
                  focus:ring-blue-500/40
                  transition
                "
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm text-gray-400 mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="
                  w-full
                  bg-zinc-900
                  border border-gray-400/20
                  rounded-md
                  px-3 py-2
                  text-sm
                  text-white
                  placeholder-gray-500
                  focus:outline-none
                  focus:border-blue-500/60
                  focus:ring-1
                  focus:ring-blue-500/40
                  transition
                "
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled = {loading}
              className="
                w-full
                bg-blue-600
                hover:bg-blue-700
                active:bg-blue-800
                py-2.5
                rounded-md
                text-sm
                font-medium
                transition
              "
            >
              {loading ? 'Signing in ...' : 'Sign In'}
            </button>

            {/* Helper */}
            <p className="text-center text-xs text-gray-500 hover:text-gray-400 cursor-pointer transition" >
              Forgot your password?
            </p>

          </form>
        </div>

      </div>
    </div>
  )
}

export default Login

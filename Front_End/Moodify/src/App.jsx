import React from 'react'
import { RouterProvider } from 'react-router'
import "./features/shared/styles/Global.scss"
import {router} from './auth.Routes'

const App = () => {
  return (
    <RouterProvider router={router}/>
  )
}

export default App
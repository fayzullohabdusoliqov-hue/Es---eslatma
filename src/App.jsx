import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from './pages/Home/Home'
import Weather from './pages/Weather/Weather'
import Plan from './pages/Plan/Plan'
import Drafting from './pages/Drafting/Drafting'
import Statistics from './pages/Statistics/Statistics'
import Layout from './pages/Layout'
import Settings from './pages/Settings/Settings'
import DraftingDetail from './pages/DraftingDetail/DraftingDetail'

function App() {
  const router = createBrowserRouter([
    {
      path: "",
      element: <Navigate to="/layout"/>
    },
    {
      path: "/layout",
      element: <Layout/>,
      children:[
        {
          index: true,
          element: <Navigate to="home"/>
        },
        {
          path: "home",
          element: <Home/>
        },
        {
          path: "weather",
          element: <Weather/>
        },
        {
          path: "plan",
          element: <Plan/>
        },
        {
          path: "drafting",
          element: <Drafting/>
        },
        {
          path: "drafting/:name/:index",
          element: <DraftingDetail/>
        },
        {
          path: "statistics",
          element: <Statistics/>
        },
        {
          path: "settings",
          element: <Settings/>
        }
      ]
    }
  ])

  return (<>
    <RouterProvider router={router}/>
  </>)
}

export default App
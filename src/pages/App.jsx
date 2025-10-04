import { Routes, Route } from "react-router";
import Home from './Home'
import Dashboard from './Dashboard'
import Feed from './Feed'
import Profile from './Profile'
import MainLayout from "../layouts/MainLayout";
import DashPosts from "./dashPosts";
import NotFound from "./NotFound";
import Auth from "../components/Auth";


function App() {

  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
        <Route path="/" element={ <Home /> }/>
        <Route path="*" element={ <NotFound /> }/>
        <Route path="dashboard" element={ <Dashboard /> }/>
        <Route path="dashboard/profile" element={ <Profile /> }/>
        <Route path="dashboard/dashposts" element={ <DashPosts /> }/>
        <Route path="/feed" element={ <Feed /> }/>
        <Route path="/auth" element={ <Auth /> }/>
        </Route>
      </Routes>
    </>
  )
}

export default App

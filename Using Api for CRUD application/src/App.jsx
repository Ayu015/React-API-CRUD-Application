import {BrowserRouter,Routes , Route , Link} from "react-router"
import Home from "./Home" 
import About from "./About"
import Heading from "./Heading"
import Login from "./Login"
import NavBar from "./navbar"
import PageNotFound from "./pagenotFound"
import School from "./school"
import StudentList from "./StudentList"
import SchoolInfo from "./School Info"
import Department from "./Departments"
import User from "./school"
import UserDetails from "./userDetails"
  

export default function Router(){


    return(
        <div>
        <BrowserRouter>
        
        <NavBar />
        
        <Routes>

            <Route path="/" element={<Home />}  />
            <Route path="/home" element={<Home />}  />
            <Route path="/about" element={<About />}  />
            <Route path="/heading" element={<Heading />}  />
            <Route path="/user" element={<User />} >
                <Route path="students" element={<StudentList />} />
                <Route path="students/:id" element={<UserDetails />} />
                 
                <Route path="schoolInfo" element={<SchoolInfo />} /> 
                <Route path="department" element={<Department />} />   <Route path="students" element={<StudentList />} /> 
            </Route>
            <Route path="user">
                <Route path="/user/Login" element={<Login />}  />
            </Route>
            <Route path="/*" element={<PageNotFound />} />
        </Routes>
        
        
        </BrowserRouter>
        </div>
    )
}
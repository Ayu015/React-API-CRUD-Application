import {Link} from "react-router"

export default function PageNotFound(){
    return(
        <div>
            <Link to="/"  ><button style={{width:"200px", height:"50px", marginTop:"50px", backgroundColor:"green", fontSize:"20px"}}>Go to Home Page</button></Link>
            <h1 style={{color:"Red" , fontSize:"70px" , marginTop:"50px"}}>Page Not Found ...</h1>
            <h2 >404 Error</h2>
            <img style={{width:"500px"}}  src="https://blog.thomasnet.com/hubfs/shutterstock_774749455.jpg" alt="image" />
        </div>
    )
}
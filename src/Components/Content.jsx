import { Link } from "react-router-dom"

function Content(){
    return(
        <>
        <section className="content">
            <h1>Welcome to my shop!</h1>
            <p>Find the best deals on top productivity</p>
            <Link to="/products" className="btn">Shop Now</Link>
        </section>
         

        </>
    )
}

export default Content
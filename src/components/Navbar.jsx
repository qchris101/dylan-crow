import { Link } from "react-router"

export default function Navbar () {


    return(
        <>
        <div className="navbar w-full">
            <ul className="menu lg:menu-horizontal text-[#ffffff] mt-5">
                <li>
                    <Link className="btn btn-ghost px-8 text-2xl rounded-2xl mx-2" to={"/"}>
                    Home
                    </Link>
                </li>
                <li>
                    <Link className="btn btn-ghost px-8 text-2xl rounded-2xl mx-2" to={"/About"}>
                    About
                    </Link>
                </li>
                <li>
                    <Link className="btn btn-ghost px-8 text-2xl rounded-2xl mx-2" to={"/Work"}>
                    Work
                    </Link>
                </li>
                <li>
                    <Link className="btn btn-ghost px-8 text-2xl rounded-2xl mx-2" to={"/Resume"}>
                    Resume
                    </Link>
                </li>
                <li>
                    <Link className="btn btn-ghost px-8 text-2xl rounded-2xl mx-2" to={"/Contact"}>
                    Contact
                    </Link>
                </li>

            </ul> 
        </div>
        </>
    )
}
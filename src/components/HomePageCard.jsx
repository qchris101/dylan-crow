import HomeImg from "../assets/Images/DYLAN_CROW_HomePage.jpg"

export default function HomePageCard () {
    return (

        <>
        <div className="hero">
            <div className="hero-content flex-row gap-10">
                <div className="max-w-md">
                    <h1 className="text-6xl tracking-wide m-5 font-bold">Dylan Crow</h1>
                        <p className="tracking-wider m-2 text-lg">
                            
                            Dylan Crow
                            Actor. Improviser. Medium. Distance Runner.
                        </p>
                        <section>

                        <p className="font-bold m-3">
                            "It's also a fine showcase... especially Crow, whose Benedick seems almost effortless..." 
    
                        </p>
                            <span className="italic pl-24">
                            Jay Handelman, Sarasota Herald Tribune
                            </span>
                        </section>
                </div>
                  <figure>
                              <img className="rounded-xl shadow-xl w-full max-w-xl" src={HomeImg}></img>
                            </figure>
            </div>
        </div>
    </>
)
}
import hero from "../assets/hero.jpg"

function Home(){

return(

<section
id="home"
className="hero"
style={{backgroundImage:`url(${hero})`}}
>

<div className="hero-overlay">

<h1>Char Dham Taxi Service</h1>

<p>Taxi Service from Dehradun to Char Dham Yatra</p>

<a href="#services" className="book-btn">
Book Now
</a>

</div>

</section>

)

}

export default Home
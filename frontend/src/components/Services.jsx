import kedarnath from "../assets/kedarnath.jpg"
import badrinath from "../assets/badrinath.jpg"
import gangotri from "../assets/gangotri.jpg"
import yamunotri from "../assets/yamunotri.jpg"
import { useState } from "react"
import axios from "axios"

function Services(){

const [formData,setFormData] = useState({
name:"",
phone:"",
address:"",
source:"Dehradun",
destination:"Kedarnath"
})

const handleChange = (e)=>{
setFormData({
...formData,
[e.target.name]:e.target.value
})
}

const handleSubmit = async (e)=>{
e.preventDefault()

try{

await axios.post("http://127.0.0.1:8000/api/book/",formData)

alert("Booking Submitted Successfully")

}catch(error){

alert("Error submitting booking")

}

}

return(



<section id="services">

<div className="container">

<h2 className="section-title">
Char Dham Taxi Booking
</h2>

<div className="services-layout">

<div className="temple-grid">

<div className="card">
<img src={kedarnath} alt="Kedarnath"/>
<p>Kedarnath</p>
</div>

<div className="card">
<img src={badrinath} alt="Badrinath"/>
<p>Badrinath</p>
</div>

<div className="card">
<img src={gangotri} alt="Gangotri"/>
<p>Gangotri</p>
</div>

<div className="card">
<img src={yamunotri} alt="Yamunotri"/>
<p>Yamunotri</p>
</div>

</div>
<div className="booking-form">

<input placeholder="Name"/>
<input placeholder="Phone Number"/>
<input placeholder="Address"/>

<select>

<option>Kedarnath</option>
<option>Badrinath</option>
<option>Gangotri</option>
<option>Yamunotri</option>


</select>

<button>Submit Booking</button>

</div>

</div>

</div>

</section>
)



}

export default Services
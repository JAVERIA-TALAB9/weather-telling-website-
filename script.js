const input =document.getElementById("one")
const button =document.getElementById("two")
const cityname =document.getElementById("three")
const citytime =document.getElementById("four")
const citytemp =document.getElementById("five")
const citysix = document.getElementById("six")




// button.addEventListener("click", () =>{
//     console.log(input.value)
// })




async function getdata(cityname) {
   const promise = await fetch(
          `http://api.weatherapi.com/v1/current.json?key= 9b8f78866d894b2fab763237251306&q=${cityname}&aqi=yes`   
    )
    return await promise.json()
    
}
button.addEventListener("click", async () => {
    const value = input.value
    const result = await getdata(value)
    citysix.style.display = "block"
    // console.log(result)
   cityname.innerText = `${result.location.name}, ${result.location.region},${result.location.country}`
   citytime.innerText = result.location.localtime
   citytemp.innerText = result.current.temp_c
})

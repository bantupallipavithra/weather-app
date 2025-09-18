function getweather(){
	let city = document.getElementById("city");
	getDetails(city.value);
}

async function getDetails(city){
	const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'acaec99ed8msh8c0cac45627b063p158e45jsnfcab9c8ccdbb',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.json();
	addDetails(result);
} catch (error) {
	console.error(error);
}
}


function addDetails(obj){
	let item = document.getElementById("item");
	item.innerHTML = `<p> city : ${obj.name}</p>
	<p> Temparature : ${obj.main.temp}</p>`;
}
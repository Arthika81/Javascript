function change(){
	var head=document.getElementById("heading");
	console.log("button clicked");
	if(head.textContent=="Hello java!"){
		head.textContent="Cloud computing!";
		head.style.color="blue";
		head.style.fontFamily="Consolas";
	}
	else{
		head.textContent="Hello java!";
		head.style.color="purple";
		head.style.fontFamily="roboto";
	}
}

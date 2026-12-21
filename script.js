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
function change(){
	var input=document.getElementById("user-input");
	var list="document.getElementById"("name list");
	var item=document.CreatElement("li");
	item.textcontent=input.value;
	list.append(item);
	input.value="";
}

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
	item.textContent=input.value;
	list.append(item);
	input.value="";
}
function change(){
	var content=document.getElementById("main-heading");
	if(content.textContent=="Good"){
		content.textContent="Day";
		content.style.color="gold";
	}
	else{
		content.textContent="Good";
		content.style.color="lavender";
	}
}
var b=document.getElementById("body");
var head=document.createElement("h1");
head.textContent="Good";
head.id="main-heading";
head.style.color="white";
head.style.borderStyle="solid";
head.style.borderRadius="20px";
head.style.borderColor="pink";
head.style.backgroundColor="green";
head.style.textAlign="center";
head.style.padding="5px";
head.style.margin="30px";
head.style.fontFamily="italic";
b.append(head);
var btn=document.createElement("button");
btn.textContent="click on";
btn.style.color="purple";
btn.style.borderStyle="solid";
btn.style.borderRadius="10px";
btn.style.borderColor="gold";
btn.style.backgroundColor="teal";
btn.style.textAlign="center";
btn.style.padding="4px";
btn.style.margin="90px";
btn.style.height="9vh";
btn.style.width="40vw";
btn.style.fontFamily="monospace";
btn.style.fontWeight="ultra bold";
btn.style.fontSize="25px";
btn.onclick=change;
b.append(btn);
b.append(document.createElement("br"));
var anc=document.createElement("a");
anc.href="https://artboard.com/";
anc.textContent="white board";
anc.style.margin="10px";
b.append(anc);
var im=document.createElement("img");
im.src="https://tse2.mm.bing.net/th/id/OIP.2qFN4QnzLDa7EUtEohTuWQHaHc?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
im.alt="Combo image";
b.append(im);
let para=document.createElement("p");
para.innerText="Old watchmaker Aravind adjusted every tiny gear on his worn pocket watch with patient care.";
document.body.append(para);

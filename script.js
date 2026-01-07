let index=0;let pornit=false;
function pornesteShow(){
if(pornit)return;
pornit=true;
const imagini=document.getElementsByClassName("slide");
setInterval(()=>{
for(let i=0;i<imagini.length;i++){imagini[i].style.display="none";}
imagini[index].style.display="block";
index=(index+1)%imagini.length;
},3000);
}
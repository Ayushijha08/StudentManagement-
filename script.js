let slNo = 0;
const tableBody = document.getElementById("tbody");
const editForm= document.getElementById("edit-form")
const editPopup= document.getElementById("editPopup")
const popup=document.getElementById("popup")
console.log(popup);

console.log(popup.style.display);

function togglePopup(){
    if(popup.style.display === "none"){
        popup.style.display="flex"
    }
    else {
        
        
        popup.style.display="none"
    }
}
function EditTogglePopup(){
    if(editPopup.style.display === "none"){
        editPopup.style.display="flex"
    }
    else {
        editPopup.style.display="none"
    }
}
const cross = document.querySelector(".cross")
const cross1 = document.querySelector(".cross1")
console.log(cross);

cross.addEventListener("click", togglePopup
    

    )
    cross1.addEventListener("click",EditTogglePopup)
    const btn1 = document.getElementById("btn1")
    btn1.addEventListener("click",togglePopup)
     const form= document.getElementById("form")
     form.addEventListener("submit",(e)=>{
        console.log("inside submit");
        
        e.preventDefault()
        let student={
            name:form.name.value,
            class:form.class.value,
            Address:form.Address.value,
            EMail:form.EMail.value,
            PhoneNo:form.PhoneNo.value,
            section:form.section.value
        }
        const tr=document.createElement("tr");
        const slNocell=document.createElement("td")
        slNocell.innerText = ++slNo
        tr.appendChild(slNocell)
        for(let key in student){
            const td =document.createElement("td")
            td.innerText= student[key]
            tr.appendChild(td)
        }
        const buttons = document.createElement("td");
        buttons.classList.add("buttonns")
    const editbtn = document.createElement("button");
    const dltBtn = document.createElement("button");
    editbtn.innerHTML=`<span class="material-icons">
edit
</span>`;
    dltBtn.innerHTML= `<span class="material-icons">
delete
</span>`;
     editbtn.addEventListener("click",(e)=>{
        editrow(e)
        console.log("inside edit");
        
    })
    buttons.append(editbtn, dltBtn);
    tr.appendChild(buttons);
console.log("tr",tr);

    
    tableBody.appendChild(tr);
    togglePopup();
    form.reset() 
   
   
    dltBtn.addEventListener("click",()=>{
         dltBtn.parentNode.parentNode.remove();
        
     })
     })
    let currentRow = null;
     
    function editrow(e){
        EditTogglePopup()
        const tr =e.target.parentNode.parentNode;
    currentRow = tr;
// console.log("hello",currentRow);
// console.log("length",editForm.children.length );
// console.log("child",currentRow.children[1].innerText);

     for (let i = 1; i < editForm.children.length - 1; i++) { 
       // console.log("children",currentRow.children[i],editForm.children[i]);
        editForm.children[i].value = currentRow.children[i].innerText;
    }
    }
    editForm.addEventListener("submit",(e)=>{
        e.preventDefault();
        for(let i=1; i< currentRow.children.length - 1;i++){
            currentRow.children[i].innerText=editForm.children[i].value;
        }
        EditTogglePopup();
        editForm.reset();

    })
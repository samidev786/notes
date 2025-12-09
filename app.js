let createBtn = document.getElementById("createBtn");
let container = document.getElementById("notesDiv");
let clearAllBtn = document.getElementById("clearAllBtn");

if(localStorage.getItem("notes")){
    container.innerHTML = localStorage.getItem("notes")
    if(container.innerHTML != ""){
        clearAllBtn.style.display = "block";
    }
}
else{
      clearAllBtn.style.display = "none";
}


function create(){
clearAllBtn.style.display = "block";
    let note = document.createElement("div");
    let textarea = document.createElement("textarea")
    let delBtn = document.createElement("button");
    delBtn.setAttribute("onclick","deleteFunc(this)");
    textarea.setAttribute("oninput","saveInput(this)")
    delBtn.innerText = "delete";
    note.appendChild(textarea);
    note.appendChild(delBtn);
    container.appendChild(note);
localStorage.setItem("notes",container.innerHTML)
}

function saveInput(textarea){
    textarea.setAttribute("value",`${textarea.value}`);
    textarea.innerText = textarea.value
    localStorage.setItem("notes",container.innerHTML)
}

function deleteFunc(btn){
    let confirm = prompt("Are you sure you want to remove this note?","yes").toLowerCase();
    if(confirm == "yes"){
     btn.parentNode.remove()
    localStorage.setItem("notes",container.innerHTML)
    }

}

function clearAll(){
if(container.innerHTML != ""){
let confirm = prompt("Are you sure you want to remove all notes?","yes");
    if(confirm == "yes"){
   localStorage.clear()
   container.innerHTML = "";
  clearAllBtn.style.display = "none";
    }
        
}
else{
    Toastify({
  text: "You have nothing to remove!",
  duration: 3000,
//   destination: "https://github.com/apvarun/toastify-js",
//   newWindow: true,
//   close: true,
  gravity: "top", // `top` or `bottom`
  position: "left", // `left`, `center` or `right`
  stopOnFocus: true, // Prevents dismissing of toast on hover
  style: {
    background: "linear-gradient(to right, #00b09b, #96c93d)",
  },
  onClick: function(){} // Callback after click
}).showToast();
}


}
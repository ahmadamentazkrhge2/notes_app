class Note {
    constructor(id,title,content) {
        this.id=id
        this.title=title
        this.content=content
    }
}

class NotesManager {
    constructor() {
        this.notes= JSON.parse(localStorage.getItem("notes")) || [];
    }
   addNote(title,content){
   const newNote=new Note(Date.now(),title,content)
   this.notes.push(newNote)
       this.saveToLocalStorage();

   }

   removeNote(id){
    this.notes=this.notes.filter((e)=>e.id!==id)
        this.saveToLocalStorage();

   }

     saveToLocalStorage() {
        localStorage.setItem("notes", JSON.stringify(this.notes));
    }

}


const manager=new NotesManager()
const titleInput=document.getElementById("titleInput")
const contentInput=document.getElementById("contentInput")
const addNoteBtn=document.getElementById("addNoteBtn")
const notesList=document.getElementById("notesList")

addNoteBtn.addEventListener(("click"),()=>{
const title=titleInput.value.trim()
const content=contentInput.value.trim()

if(title==="" || content===""){
    alert("Enter a valid note")
return
}
    manager.addNote(title,content)
    titleInput.value=""
    contentInput.value=""

  renderNotes()
})

function renderNotes() {
  notesList.innerHTML = ""

  manager.notes.forEach(note => {
    const div = document.createElement("div")
    div.className = "note"

    const contentDiv = document.createElement("div")
    contentDiv.className = "note-content"

    const h3 = document.createElement("h3")
    h3.textContent = note.title

    const p = document.createElement("p")
    p.textContent = note.content

    const deleteBtn = document.createElement("button")
    deleteBtn.textContent = "Delete"
    deleteBtn.addEventListener("click", () => {
      manager.removeNote(note.id)
      renderNotes()
    })

    contentDiv.append(h3, p)
    div.append(contentDiv, deleteBtn)
    notesList.appendChild(div)
  })
}

renderNotes()



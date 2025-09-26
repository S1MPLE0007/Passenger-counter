let saveMsg = document.getElementById("save-msg")
let countPpl = document.getElementById("count-pipol")
let clearData = document.getElementById("clear")
let count = 0

function increment() {
    count +=1
    countPpl.textContent = count
}

function save(){
    let countStr = count + " - "
    saveMsg.textContent += countStr
    countPpl.textContent = 0
    count = 0
}

function clearEntries() {
    let countStr = count + ""
    saveMsg.textContent += countStr
    saveMsg.textContent = "Previous entries: " 
    count = 0 
}

console.log(countPpl)
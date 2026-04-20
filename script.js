let pageBody = document.querySelector("body");
const colorsArr = ["off", "yellow", "magenta", "cyan", "crimson-red", "emerald-green", "ocean-blue", "teal", "royal-purple", "amber-orange"];
let colorClass;
let boardWidth = 10;
let boardHeight = 10;
let controlList = [];

function buildHeader(){
    let pageHeader = document.createElement("header");
    pageBody.appendChild(pageHeader);
    for (let i = 0; i < colorsArr.length; i++) {
        console.log(colorsArr[i]);
        let control = document.createElement ("div");
        pageHeader.appendChild(control);
        controlList.push(control);
        console.log(controlList);
        control.innerText = colorsArr[i];
        //*  The command below lets you store data in an html tag, do not change it
        control.dataset.col = colorsArr[i];
        control.classList.add("select-colour", "not-selected",colorsArr[i] );
        control.addEventListener("click", colourSelectAction);
    }
}
function buildBoard(){
    let playSpace = document.createElement("div");
    playSpace.id = "playSpace";
    pageBody.appendChild(playSpace);
    for (let i = 0; i < boardHeight; i++) {
        console.log(i);
        let eachNewHeight = document.createElement("section");
        playSpace.appendChild(eachNewHeight)
        for (let j = 0; j < boardWidth; j++) {
            console.log(i);
            let eachNewWidth = document.createElement("article");
            eachNewHeight.appendChild(eachNewWidth);
            eachNewWidth.addEventListener("click", dotClickAction);
        }
    }


}
function colourSelectAction(e){
    for(control of controlList){
        control.classList.add('not-selected');
    }
    if(e.target.dataset.col!="off"){
        colorClass = e.target.dataset.col;
    }else{
        colorClass = null;
    }
    e.target.classList.remove('not-selected');
}
function dotClickAction(e){
    for(clr of colorsArr){
        e.target.classList.remove(clr);
    }
    if(colorClass){
        e.target.classList.add(colorClass);
    }
}
buildHeader()
buildBoard()
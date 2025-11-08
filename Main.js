var widthCanvas;
var heightCanvas;
var widthColonna;
var numColonne = 100;

var listaApp = [];
var lista = [];
var maxVal;

var simula = false;
let i = 1;
let j = 0;
let mergeSteps = [];
let quickSteps = [];

var simulaButton;
var selectSort;

var valoriInversi = false;

let r;
let g;
let b;


function setup(){
    widthCanvas = 1000;
    heightCanvas = 500;
    widthColonna = widthCanvas / numColonne;


    createCanvas(widthCanvas, heightCanvas);
    
    for(var i = 0; i < numColonne; i++){
        lista.push(i + 1);
    }

    shuffleArray();
    

    var shuffleButton = createButton("Shuffle");
    shuffleButton.position(10, 10);
    shuffleButton.mousePressed(shuffleArray);

    simulaButton = createButton("Simula");
    simulaButton.position(80, 10);
    simulaButton.mousePressed(simulaButtonPressed);

    selectSort = createSelect();
    selectSort.position(150, 10);

    selectSort.option("Merge");
    selectSort.option("Quick");
    selectSort.option("Insertion");
    selectSort.option("Bubble");

    // inserimento numero colonne
    var inputNumColonne = createInput(numColonne.toString(), 'number');
    inputNumColonne.position(230, 10);
    inputNumColonne.size(70);
    inputNumColonne.input(() => {
        const val = parseInt(inputNumColonne.value());
        if (!isNaN(val) && val > 0 && val <= 500) {
            numColonne = val;
            widthColonna = widthCanvas / numColonne;
            shuffleArray();
        }
    });

}


function draw(){
    background(0);
    simulaButton.html(simula ? "Pausa" : "Simula");
    text(frameRate(), 310, 20);

    for(var k = 0; k < lista.length; k++){
        if (k == i){
            fill("red");
        } else if (k == j){
            fill("blue");
        } 
        else {
            fill(255);
        }
        var normalizedHeight = (lista[k] / maxVal) * heightCanvas;
        let colColor = map(lista[k], 1, maxVal, 0, 255);
        fill(r ? 255 - colColor : colColor, g ? 255 - colColor : colColor, b ? 255- colColor : colColor);
        rect(k * widthColonna, heightCanvas - normalizedHeight, widthColonna, normalizedHeight);
    }

    fill(255);
    if (simula && mergeSteps.length > 0 && quickSteps.length > 0) {
        switch (selectSort.selected()){
            case "Merge":
                executeMergeStep();
                break;
            case "Insertion":
                insertionSortStep();
                break;
            case "Bubble":
                bubbleSortStep();
                break;
            case "Quick":
                executeQuickStep();
                break;
        }
    }
    else
    {
        simula = false;
    }
}

function simulaButtonPressed(){
    i=0;
    j=0;
    simula = !simula;
}

function shuffleArray() {
    lista = [];
    for(var i = 0; i < numColonne; i++){
        lista.push(i + 1);
    }
    for (let i = lista.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [lista[i], lista[j]] = [lista[j], lista[i]];
    }
    maxVal = Math.max(...lista);
    mergeSteps = [];
    mergeSort(0, lista.length - 1);
    quickSteps = [];
    listaApp = lista.slice();
    quickSort(0, listaApp.length - 1);

    r = Math.random() > Math.random() ? true : false;
    g = Math.random() > Math.random() ? true : false;
    b = Math.random() > Math.random() ? true : false;
}

function swap(i, j) {
    let temp = lista[i];
    lista[i] = lista[j];
    lista[j] = temp;
}

function swapListaApp(i, j) {
    let temp = listaApp[i];
    listaApp[i] = listaApp[j];
    listaApp[j] = temp;
}

function randomizedPartition(p, r) {
    let i = Math.floor(Math.random() * (r - p + 1)) + p;
    swapListaApp(r, i);
    return partition(p,r);
}

function randomizedQuickSort(p,r){
    if (p < r){
        let q = randomizedPartition(p,r);
        randomizedQuickSort(p,q-1);
        randomizedQuickSort(q+1,r);
    }
}

function quickSort(p,r){
    if(p < r){
        let q = partition(p,r);
        quickSort(p,q-1);
        quickSort(q+1,r);
    }
}

function partition(p, r){
    let x = listaApp[r];

    let i = p - 1;
    for(let j = p; j < r; j++){
        if(listaApp[j] <= x){
            i++;
            swapListaApp(i, j);
            quickSteps.push({ i, j, r, finaleChange : false });
        }
    }
    swapListaApp(i+1, r);
    quickSteps.push({ i, j, r, finaleChange : true });
    return i+1;
}

function executeQuickStep() {
    if (quickSteps.length > 0) {
        let step = quickSteps.shift();
        
        if (step.finaleChange) {
            swap(step.i + 1, step.r);
        }
        else{
            swap(step.i, step.j);
        }
    }
}


function mergeSort(p,r){
    if (p < r){
        let q = Math.floor((p+r)/2);
        mergeSort(p,q)
        mergeSort(q+1,r)

        mergeSteps.push({ p, q, r });
    }
}

function merge(p,q,r){
    let n1 = q-p+1;
    let n2 = r-q;
    
    let L = new Array(n1);
    let R = new Array(n2);
    
    for (let i = 0; i < n1; i++) {
        L[i] = lista[p+i];
    }
    for (let i = 0; i < n2; i++) {
        R[i] = lista[q+i+1];
    }
    
    let i = 0, j = 0, k = p;
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) {
            lista[k] = L[i];
            i++;
        } else {
            lista[k] = R[j];
            j++;
        }
        k++;
    }

    while (i < n1) {
        lista[k] = L[i];
        i++;
        k++;
    }

    while (j < n2) {
        lista[k] = R[j];
        j++;
        k++;
    }
}

function executeMergeStep() {
    if (mergeSteps.length > 0) {
        let step = mergeSteps.shift();
        merge(step.p, step.q, step.r);
    }
}

function bubbleSortStep() {
    if (i < lista.length) {
        if (j < lista.length - i - 1) {
            if (lista[j] > lista[j + 1]) {
                var temp = lista[j];
                lista[j] = lista[j + 1];
                lista[j + 1] = temp;
            }
            j++;
        } else {
            j = 0;
            i++;
        }
    }
}

function insertionSortStep(){
    if(i < lista.length){
        var key = lista[i];
        var j = i - 1;
        while(j >= 0 && lista[j] > key){
            lista[j+1] = lista[j];
            j--;
        }
        
        lista[j+1] = key;
        i++;
    }
}

function keyPressed(){
    // A per avviare/fermare la simulazione
    if(keyCode === 65){
        simula = !simula;
    }

    // S per mescolare l'array
    if(keyCode === 83){
        shuffleArray();
    }

    if(keyCode === 77){
        internalStep = !internalStep;
    }
}

function keyReleased(){

}
  

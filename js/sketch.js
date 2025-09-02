let canvas;
let clearbtn;
let dc;
let resultsDiv;

function setup(){
    canvas = createCanvas(400, 400).parent("canvas-container");
    background(255);
    clearbtn = createButton('Clear Canvas').parent("buttons");
    clearbtn.mousePressed(clearCanvas);
    dc = ml5.imageClassifier('DoodleNet', modelReady);
    resultsDiv = createDiv('Model Loading...').parent("results");

}

function modelReady(){
    console.log('model loaded')
    dc.classify(canvas, gotResults);
}

function gotResults(error, results){
    if(error){
        console.log(error);
        return;
    }else{
            //console.log(results);
            //resultsDiv.html(results[0].label);
            let content = `${results[0].label}
                    ${nf(100*results[0].confidence, 2, 1)}%<br/>
                    ${results[1].label}
                    ${nf(100*results[1].confidence, 2, 1)}%`;
                    resultsDiv.html(content);
                    dc.classify(canvas, gotResults);
    }


}

function clearCanvas(){
    background(255);
}

function draw(){
    if(mouseIsPressed){
        strokeWeight(16);
        stroke(0);
        line(mouseX, mouseY, pmouseX, pmouseY);
    }
}
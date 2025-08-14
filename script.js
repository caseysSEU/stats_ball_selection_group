var pi = {
name: "Pink",
color: "#FFC0CB"
};

var b = {
name: "Blue",
color: "#2E86C1"
};

var g = {
name: "Green",
color: "#229954"
};

var pu = {
name: "Purple",
color: "#884EA0"
};

var o = {
name: "Orange",
color: "#D68910"
};

var r = {
name: "Red",
color: "#CB4335"
};

var y = {
name: "Yellow",
color: "#F4F736"
}

//Create our draw bag
//This is currently coded to accept Red Blue Green Purple Orange Pink and Yellow
var bag = [ //Bag B has Red 1, Blue 2, Green 5, Yellow 4
  r, r, b, b, b, b, g, g, g, g, g, g, g, g, g, g, y, y, y, y, y, y, y, y];
  
//Run this function when the button is clicked
$("#btnDraw").click(function() {

var blueCnt = 0;
var greenCnt = 0;
var orangeCnt = 0;
var pinkCnt = 0;
var purpleCnt = 0;
var redCnt = 0;
var yellowCnt = 0;

	for (var x=0; x<16; x++){
  
    var selection = drawBall();

//		var divResult = document.getElementById("divResult");

		if (selection.name=="Blue") {
    	blueCnt++;
    } else {
    	if (selection.name=="Green") {
				greenCnt++;
      } else {
      	if (selection.name=="Orange") {
        	orangeCnt++;
        } else {
        	if (selection.name=="Pink") {
          	pinkCnt++;
          } else {
          	if (selection.name=="Purple") {
            	purpleCnt++;
            } else { 
            	if (selection.name=="Red") {
              redCnt++;
            	} else {
              	if (selection.name=="Yellow") {
                yellowCnt++;}}}}}}}
		if (x % 4 == 0) {
    $("#divResult").append('<br>');
    }          
    	
		//adding a name and circle for each choice
//    var newHTML = "<span style='color:"+selection.color+"'> "+selection.name+" </span>  <div class= 'circle' style='background-color:"+selection.color+"'></div>";
    
   //Adding a circle for each with no name
		var newHTML = "<div class= 'circle' style='background-color:"+selection.color+"'></div>";
    
    //Appending circle to html
  	$("#divResult").append(newHTML);

}
  //Hide button
  $("#btnDraw").hide();

  //Fade in graphic over 1000 milliseconds
  $("#divResult").fadeIn(1000);
  
  //Print Table and Question
  $("#divStats").append("<span class='tableTxt'> Blue: "+blueCnt+"</span><br>");
  $("#divStats").append("<span class='tableTxt'> Green: "+greenCnt+"</span><br>");
  $("#divStats").append("<span class='tableTxt'> Red: "+redCnt+"</span><br>");
  $("#divStats").append("<span class='tableTxt'> Yellow: "+yellowCnt+"</span><br><br>");
//  $("#divStats").append("<span class='tableTxt'> Purple: "+purpleCnt+"</span><br>");
  $("#divQuestion").append("<span class='tableTxt'> Given these results, do we believe Dr. Sherman or not?</span><br>");

});

//Pick an index from the bag
function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min) + min); //The maximum is exclusive and the minimum is inclusive
}

function drawBall(){
	var index = getRandomInt(0, bag.length);
  var selection = bag[index];
	return selection;
}

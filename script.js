/*
  Copyright 2026 Mila Basto. All Rights Reserved.
 
  Unauthorized copying, modification, distribution, or use of this file, 
  is strictly prohibited. 
   Version 2.0 code below
 */






//change log!!!!!!!!!!! reduced dataset max element display


    var ColSegments = 0; //length of each horizontal segment (Dynamic)
    var RowSegments = 0;  //length of each vertical segment (Dynamic)
    var Hash = [];
    var Matrix = [];
    var LinearArray=[];
    var Slice=[];
    var RowMatrix = 0.2 // X % rows compared to total to form matrix
    var LinearSlice = [] // Contin values
    var ID =[]; //Stores the list of sample numbers
    var IDValue = [];
    const MaxRowSegments = 50; //Max number of rows in Matrix
    const MaxElementDisplay = 70000; // MAX is around 90K limit based on tests before program breaks
    const MAXCAPACITY = MaxElementDisplay; //Max number of data that can be processed by this program
    var N=131073; //number of samples
    var R=parseInt(N/32); // Sample rate N/seconds in Hz
    var LabelY="";
    var LabelZ="";
    let Gtype = false; //default value for axis swap



    let Datafile ="";
    Decimal.set({ minE: -500, precision: 30})
    


        // Create the chart object  

    var config = {
      type: "scatter",
      data: {
        datasets: [{
                    label: 'LIGO-Virgo Gravitational Data Visualization Prototype',
                    data: getFormattedArray(ID,IDValue),
                    borderColor: 'blue',
                    fill: true,
                    pointRadius: 2,
                    pointBackgroundColor: "rgb(0,0,255)"
                }]
            },
    
      options: {

        plugins: {
                zoom: {
            zoom: {
                  wheel: {
                    enabled: true,
                  },
                pinch: {
                     enabled: true
                  },
                  mode: 'xy',
                }
                  }
        },
            legend: {display: true},
        responsive: true,
        title: {
          display: true,
          text: "Gravitational Waves - Data Visualizer",
          fontSize: 16
        },
     responsive: true,
        maintainAspectRatio: false,
                scales: {
                    y: {
                        suggestedMin: 0,
            title: {
                            text: 'LABEL 1',
                            display: true
                        }
        
        
                    },
                    x: {
                        suggestedMin:0,
            title: {
                            text: 'LABEL 2',
                            display: true
                        }
                    }
                }
      }
    };


var canvas = document.getElementById('myChart');
var ctx = canvas.getContext('2d');
var myChart = new Chart(ctx,config);


//Initialization>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
GenerateDisplaySampleData();





function UpdateVisual() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    myChart.update();
}


    function getFormattedArray(Xarr,Yarr,) {
     
    let array = [];
     for (let i = 0; i < ID.length; i++) {
        array.push({x: Xarr[i], y: Yarr[i]});
      }
    return array;
    }



function GenerateDisplaySampleData(){
    var sinR = [];
    var sinI = [];

    ID.length=0;
    IDValue.length=0;

    
    for(var i=-10;i<30;i++){
        var s = 10* Math.sin(5*i);
        sinR.push(parseFloat(s));
        
    }


    for (var i=0;i<sinR.length;i++)
    { 
      ID.push(i);
      IDValue.push(sinR[i]);
    }
    
    UpdateVisualNewValues(ID,IDValue,"Sample","Magnitude","Gravitational Waves 1.0 - Sample Data");


    console.log ("End of generating sample data: " + NUS(ID.length) + " elements");

    
}






function UpdateVisualNewValues(x,y,xaxis,yaxis,title) {
    //ctx.clearRect(0,0,canvas.width,canvas.height);
    myChart.data.datasets[0].data = getFormattedArray(x,y);
    myChart.data.labels.pop();
    myChart.data.labels.push(title);
    //myChart.options.plugins.title.text = title;
    //myChart.options.plugins.title.display = true;
    myChart.options.scales.x.title.text = xaxis;
    myChart.options.scales.x.title.visible = true;
    myChart.options.scales.y.title.text = yaxis;
    myChart.options.scales.x.title.visible = true;
    myChart.options.title.text = title;
    myChart.data.labels=ID;
    myChart.update();
    
        
}

function ResetMemory(){
        Hash.length=0;
        Matrix.lenth =0;
        LinearArray.length=0;
        Slice.length=0;
        LinearSlice.length=0;
        ID.length=0;
        IDValue.length=0;
        ColSegments = 0; //length of each horizontal segment (Dynamic)
        RowSegments = 0;  //length of each vertical segment (Dynamic)
        RowMatrix = 0.2;
}  



function ResetVisualSampleData(){
    
    // ctx.clearRect(0,0,canvas.width,canvas.height); //Erases the entire visual
    GenerateDisplaySampleData();

}


function RefreshVisual() {
    console.log ("Generating Visual - Please Wait >>>>");
    myChart.update();
    console.log ("Visual Rendered >>>>>>>>>>>>>>>>>>>>>");
}



function DisplaySliceVisual(){

    console.log ("Preparing Strain Values:" + NUS(ID.length) + " sample/////////////////////");
    UpdateVisualNewValues(ID,IDValue,"Sample","Magnitude","Sample Number vs. Magnitude [" + Datafile.name + "]");
    myChart.update();
    console.log ("Visual is Ready- ////////////////////////////////////");

}


function PrepareSliceVisual(arr){
    
/*
    ID.length=0;
    IDValue.length=0;
    var limit = arr.length;
    
    if (limit!=0){
        
            
        if (limit>MaxElementDisplay){
            limit = MaxElementDisplay;
            //console.log (NUS(MaxElementDisplay) + " records to be displayed only");
        }

        for (i=0;i<limit;i++){
            ID.push(i);
            IDValue.push(parseFloat(arr[i]));
            if (isNaN(parseFloat(arr[i]))){

            alert ("Strain Visual - found defect " + i + " value " + parseFloat(arr[i]));
            }        
        }        
            
        
    }else{

        console.log ("Visual cannot be generated- Load File First/////////////////////////////////////");
    }
    
    
    */
    
}




    function NUS(num){

      let n = num.toLocaleString("en-US")
      return n;
    
    }
    
    
    function DisplayMatrix() {
            var str = "";
        console.log ("Matrix values are as follows:");
            for (var i = 0; i < RowSegments; i++) {
                for (var j = 0; j < ColSegments; j++) {
                    str = str + ":"+ Matrix[i][j];
                }
        console.log(str);
        str = "";
            }
        }



    function CreateMatrix() {
      let index = 0;
      var NumBool= true;
      for (let i = 0; i < RowSegments; i++) {
            const row = [];    
        for (let j = 0; j < ColSegments; j++) {
              row.push(parseFloat(LinearArray[index]));
              if (isNaN(LinearArray[index])===true){ NumBool= false;}
              index++;
            }
            Hash.push(NumBool);
        Matrix.push(row);
        NumBool= true;  //resets non-numeric flag
      } 
        
    }


    function DisplayHash() {
         var str="";
            for (var j = 0; j < RowSegments; j++) {
        str= str + " J:" + j + "-" + Hash[j];   
        }
            console.log (str);
        }


    function CalcMatrixSize(){
        var size;
        RowSegments = parseInt(RowMatrix * LinearArray.length);
        if (RowSegments > MaxRowSegments){
            RowSegments = MaxRowSegments;
        }
        ColSegments = parseInt(LinearArray.length / RowSegments);
        size =RowSegments*ColSegments;
        console.log ("Processing Matrix load....");
        console.log ("Matrix Size: " + NUS(LinearArray.length) + " <<<<>>>>> Matrix size:" + NUS(RowSegments) + " x " + NUS(ColSegments)+ " = " + NUS(size));
        return (size);
    }

     

    function Main() {
            ResetMemory();
        var str ="";
        var Analysis = [];
        console.log ("Data load in progres >>>>>>>>>>>>"); 
        let file = Datafile; 

        if (!file){
        console.log("Please select an input file first.");
        return;
        }

            let fileReader = new FileReader(); 
            fileReader.readAsText(file); 
            fileReader.onload = function() {
        str = fileReader.result;
        stringToArray(str);
            var size = CalcMatrixSize();
        CreateMatrix();
        //DisplayHash();
        Analysis = findMaxContiguousTrueIndexes(Hash);
        console.log("Contiguous Layers: "+ NUS(Analysis.length));
        LinearSlice = CreateLinearSlice(Analysis);
        console.log("Linear Slice - Total Sample Loaded: " + NUS(LinearSlice.length));
        console.log ("Data load completed >>>>>>>>>>>>>>"); 
        PrepareSliceVisual(LinearSlice);
        DisplaySliceVisual();
        }; 
        fileReader.onerror = function() {
          alert(fileReader.error);
        };
            
        }

//function DataSetAvg(){
//    CalcDataSetAvg(LinearSlice);
//}





function CreateLinearSlice(arr){    
    
    var limit = arr.length;    
    var temp=0;
    ID.length=0;
    IDValue.length=0;
    

    
        for(var i=0;i<limit;i++){
     for (var j=0;j<ColSegments;j++){
        var num = Matrix[arr[i]][j];
        if (isNaN(num)==true){
                alert("Create Linear slice error " + i + "."+j);
                    }
        ID.push(temp);
        IDValue.push(num);
        
        if ((temp+2)>MAXCAPACITY){
            console.log ("Dataset exceeds program capacity. Only " + NUS(temp) + " data points to be loaded out of " + NUS(RowSegments*ColSegments) + " available.");
            j=ColSegments;
            i=limit;
        }
        temp = temp+1;
        }
    }
    return IDValue;
    
}



function stringToArray(str)
{
    
    var M=0;
    var lines = [];
    lines = str.split("\n"); // Split the string by newline characters
    let n =lines.length;    
    let strtemp = n.toLocaleString("en-US");
    for (var i = 0; i < n; i++)
    {
        //var num = parseFloat(lines[i]); // Parse each line as a number
    LinearArray.push(lines[i]); // Add the number to the array
        if (!isNaN(lines[i])) // Check if the number is valid
        {
            //LinearArray.push(num); // Add the number to the array
        }else
    { M  = M+1;
    }
    }
    console.log ("Raw File Load: Number of NaN instances is " + M.toLocaleString("en-US") + " out of " + strtemp + " entries");
    console.log ("STA Linear load is "+ NUS(LinearArray.length));
}




function convert(n) {
  var sign = +n < 0 ? "-" : "",
    toStr = n.toString();
  if (!/e/i.test(toStr)) {
    return n;
  }
  var [lead, decimal, pow] = n.toString()
    .replace(/^-/, "")
    .replace(/^([0-9]+)(e.*)/, "$1.$2")
    .split(/e|\./);
  return +pow < 0 ?
    sign + "0." + "0".repeat(Math.max(Math.abs(pow) - 1 || 0, 0)) + lead + decimal :
    sign + lead + (+pow >= decimal.length ? (decimal + "0".repeat(Math.max(+pow - decimal.length || 0, 0))) : (decimal.slice(0, +pow) + "." + decimal.slice(+pow)))
}

 
function Display2D(arr)
{
    
var str;
    //console.log("The array contains " + arr.length + " elements:"); // Log the length of the array
    for (var i = 0; i < arr.length; i++)
    {
        console.log ("Matrix Display Row " + i);
    for (j = 0;j<arr[i].length;j++){ 
    str = str +arr[i][j] + "-";

    }
    console.log(str); // Log each array element
    str=""
    }
}

   
function openFile() {
            ResetMemory();
        console.clear();
        RefreshVisual();
        var input = document.createElement('input');
            input.type = 'file';
            input.onchange = function(event) {
                var file = event.target.files[0];
        Datafile = file;
        console.log ("Selected File: " + file.name);        
            };
            input.click();
        
        }






// Create another function to find and display the index numbers of the maximum number of continuous cells where the value is true
function findMaxContiguousTrueIndexes(array) {
  // Initialize an empty array to store the current contiguous indexes
  var current = [];
  // Initialize an empty array to store the longest contiguous indexes
  var longest = [];
  // Loop through the array and check each element
  for (var i = 0; i < array.length; i++) {
    // If the element is true, push its index to the current array
    if (array[i] == true) {
      current.push(i);
    }
    // Otherwise, if the current array is longer than the longest array, copy the current array to the longest array
    else {
      if (current.length > longest.length) {
        longest = current.slice();
      }
      // Reset the current array to empty
      current = [];
    }
  }
  // Check again if the current array is longer than the longest array after exiting the loop
  if (current.length > longest.length) {
    longest = current.slice();
  }
  // If the longest array is not empty, return its length and join its elements with commas
  if (longest.length > 0) {
    //console.log( "The maximum number of continuous cells where the value is true is " + longest.length + ".\nThey are: " + longest.join(", "));    
    return longest;
  }
  // Otherwise, return a message that there are no continuous true values in the array
  else {
        //return "There are no continuous true values in the array.";
    return longest;
  }
}

function ResetZoom (){
myChart.resetZoom();
}

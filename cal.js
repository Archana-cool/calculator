const view=document.getElementById("display");

// function display(input){
//     view.value += input;
// }
// function allClear(){
//     view.value= "";
// }
// function dalete(){
//      view.value=view.value.slice(0,-1);
// }
// function calculate(){
//     try{
//      view.value=eval(view.value);
//     }
//     catch(error){
//         view.value="error";
//     }
// }

const display=(input) =>{
    view.value += input;
}
const allClear=() =>{
    view.value="";
}
const dalete=()=>{
    view.value=view.value.slice(0,-1);
}
const calculate=() =>{
     try{
        view.value=eval(view.value);
     }
     catch(error){
        view.value="error";
     }
}
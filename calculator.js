let display = document.getElementById("display")
function show(data){
    display.value+=data
}
function allClear(){
    display.value=""
}
function deleteOne(){
let data=display.value
let cut_data=data.slice(0,data.length-1)
display.value=cut_data
}
function result(){
    let data=display.value
    display.value=eval(data)
}

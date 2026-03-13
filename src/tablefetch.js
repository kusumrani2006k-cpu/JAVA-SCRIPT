
let   employee=[
    {
        "name":"A",
        "Add":"patna",
        "Email":"A.kumar@gmail.com",
        "Aage":23,
        "dhg":45
},
{
    "name":"B",
    "Add":"ranchi",
    "Email":"B.kumar@mall.com",
    "Age":25

},
{
  "name":"C",
    "Add":"ranchi",
    "Email":"C.kumar@mall.com",
    "Age":25
},
{
    "name":"D",
    "Add":"ranchi",
    "Email":"D.kumar@mall.com",
    "Age":21
},
];
    function creatTable(){
    let header=Object.keys(employee[0]);
    let headrow='<tr>';
    for(let i=0;i<header.length;i++){
        headrow+='<th>'+header[i]+'</th>';
   }
   headrow+='</tr>';
   let allRcrds='';
   for(let i=0;i<employee.length;i++){

    allRcrds+='<tr>';
    for(let j=0;j<header.length;j++){
        let head=header[j];
        allRcrds+='<td>'+employee[i][head]+'</td>';
    };
    allRcrds+='</tr>';

   };
   let table=document.getElementById('displayDate');
   table.innerHTML=headrow+allRcrds;
   

}
window.onload=creatTable();
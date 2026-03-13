
async function  getDate() {
   return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve(555)
    },5000);
   });
};

   async function getDate() {
    let x=await fetch('https://jsonplaceholder.typicode.com/todos/1')
    let date=await x.json();
    return date;
    fetch('https://jsonplaceholder.typicode.com/todos/1')
    .then(Response=>Response.json())
    .then(json=> console.log(json))
    
   };
  

 
 async function main() {
    console.log("my date 1");
    console.log("my date 2");
    console.log("my date 3")
    
    let dta=await getDate();
    console.log(dta);
    console.log("my date 4");
      console.log("my date 5");
        console.log("my date 6");
 };
 main();

  
        

    
        
    

    
 
    

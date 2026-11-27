// anonymous function
// let sum=function(a,b){
//     console.log(a+b);
// }
// sum(10,20)

// normal function
// function sum(a,b){
//     return a+b;
// }
// console.log(sum(10,20))


// arrow()
// let sum=(a,b)=>console.log(a+b);
// sum(10,20)

// let a=["prem","kumar","raj"]
// console.log(a)

// const mypromise=new Promise((resolve,reject)=>{
//     let orderPlaced=true;
//     if(orderPlaced){
//         resolve("order successfull");
//     }else{
//         reject("order failed");
//     }
// });

// mypromise.then((result)=>{
//     console.log(result)
// }).catch((result)=>{
//     console.log(result)
// }).finally(()=>{
//     console.log("no orders")
// });

async function getData() {
    return "helloworld";
}
getData().then((res)=>{
    console.log(res)
})
// const mypromise=new promise

function getdata(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("delayed time")
            resolve()
        },1000)
    })
}


async function display(){
    console.log("start");
    await getdata();
    
    console.log("end");
}


display()

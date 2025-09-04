async function main(){
  console.log("My name is niit")
  let value = 5;
  console.log(value)
}
// Promise
main().then(() =>process.exit(0)).catch((error)=>{
  console.error(error);
  process.exit(1);
})
async function setUpMovieNight(){
   await  cookPopCorn();

}
function cookPopCorn(){
  return Promise
}
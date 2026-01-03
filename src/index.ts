import fs, { writeFile } from "fs"
//promisification of fs.readFile which is asynchronous but does not return a promise it is handled through callbacks
// function readFile(path:fs.PathOrFileDescriptor){
//   return new Promise((resolve,reject)=>{
//     fs.readFile(path,'utf-8',(err,data)=>{
//     if(err) reject(`"error reading the file",${err}`)
//       resolve(` ${data} `)
//     })
//   })
// }
const Data={haha:"shashank "};
// function WriteFile(path:fs.PathOrFileDescriptor){
//   return new Promise((resolve,reject)=>{
//     fs.writeFile(path,JSON.stringify(Data),(err)=>{
//       if(err) reject(err);
//       resolve("success")
//     })
//   })
// }
function AppendFile(path:fs.PathOrFileDescriptor){
  return new Promise((resolve,reject)=>{
    fs.appendFile(path,JSON.stringify(Data),(err)=>{
      if(err) reject(err);
      resolve("success")
    })
  })
}
const main=async()=>{
const result = await AppendFile('./file.json');
console.log(result)
}

main()
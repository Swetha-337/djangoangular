import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'project4';
  studentarray:any[]=[];
  currentstudentid:any[]=[];
  name:string=""
  address:string=""
  fee:number=0
  saverecords(){
    let bodydata={
      "name":this.name,
      "address":this.address,
      "fee":this.fee
    };
  this.http.post(' http://127.0.0.1:8000/task',bodydata).subscribe((resultData:any)=>{
    console.log(resultData);
    alert("studen registration successful")
    this.getallstudent();
  })
  }
  constructor(private http:HttpClient){
  this.getallstudent();
  }
  getallstudent(){
    this.http.get("http://127.0.0.1:8000/task_view").subscribe((resultData:any)=>{
      console.log(resultData)
      this.studentarray=resultData;
    })
  }

setdelete(data:any){
  this.http.delete('http://127.0.0.1:8000/task_delete'+"/"+data.id).subscribe((resultData:any)=>{
    console.log(resultData);
    alert("student deleted")
    this.getallstudent();
  })
}
setupdate(data:any){
  this.name=data.name;
  this.address=data.address;
  this.fee=data.fee;
  this.currentstudentid=data.id;
}
updaterecords(){
  let bodydata={
      "name":this.name,
      "address":this.address,
      "fee":this.fee
    }
  this.http.put('http://127.0.0.1:8000/task_update'+this.currentstudentid,bodydata).subscribe((resultData:any)=>{
console.log(resultData);
alert("student registration updated");
this.name=""
this.address=""
this.fee=0;
this.getallstudent()
  })
}
}

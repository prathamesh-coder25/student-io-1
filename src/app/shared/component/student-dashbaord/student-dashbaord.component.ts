import { Component, OnInit } from '@angular/core';
import { SnackbarService } from '../../services/snackbar.service';
import { Istd } from '../../models/student';

@Component({
  selector: 'app-student-dashbaord',
  templateUrl: './student-dashbaord.component.html',
  styleUrls: ['./student-dashbaord.component.scss']
})
export class StudentDashbaordComponent implements OnInit {

editstdobj!:Istd
StudentArr:Array<Istd>=[
  {
  fname: 'Olivia',
  lname: 'Taylor',
  email: 'olivia.taylor@gmail.com',
  Iscomplete: false,
  stdId: '206'
},
{
  fname: 'James',
  lname: 'Anderson',
  email: 'james.anderson@gmail.com',
  Iscomplete: true,
  stdId: '207'
},
{
  fname: 'Ava',
  lname: 'Thomas',
  email: 'ava.thomas@gmail.com',
  Iscomplete: false,
  stdId: '208'
},
{
  fname: 'William',
  lname: 'Martin',
  email: 'william.martin@gmail.com',
  Iscomplete: true,
  stdId: '209'
},
{
  fname: 'Mia',
  lname: 'White',
  email: 'mia.white@gmail.com',
  Iscomplete: false,
  stdId: '210'
}
]
  constructor(private _snackbar : SnackbarService) { }

  ngOnInit(): void {
  }

  addstudent(addstd:Istd){
    this.StudentArr.push(addstd)
    this._snackbar.Opensnakbar(`Student  Added the successfully ${addstd.fname} `)
  }

  onremoved(id:string){
    let getindex=this.StudentArr.findIndex(s => (s.stdId===id))
   let removedarr= this.StudentArr.splice(getindex, 1)
    this._snackbar.Opensnakbar(`Student Removed Successfully ${removedarr[0].stdId} `)

  }

  oneditstd(editstd:Istd){
this.editstdobj=editstd
  }

  onupdatebtn(updatedobj:Istd){
    let getindex=this.StudentArr.findIndex(s => (s.stdId===updatedobj.stdId))
    this.StudentArr[getindex]=updatedobj
    this._snackbar.Opensnakbar(`Student Updated Successfully ${updatedobj.fname} `)

  }

}
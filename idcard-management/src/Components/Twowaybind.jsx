import { useState } from "react";
import Sample from './Sample'
import './Twowaybind.css'

function Twowaybind(){
    const[name,setName]=useState({
        companyName:"",
        companySlogan:"",
        name:"",
        position:"",
        mobile:"",
        email:"",
        website:"",
        address:"",
        photo:""
    });
    
    const handlechange=(e)=>{
        const{name,value,type,files}=e.target;

        if(type==="file"){
            setName((prev)=>({...prev,photo:URL.createObjectURL(files[0])}));
        }
        else{
            setName((prev)=>({...prev,[name]:value}));
        }
    }

    const handlereset=()=>{
        setName({
            companyName:"",
            companySlogan:"",
            name:"",
            position:"",
            mobile:"",
            email:"",
            website:"",
            address:"",
            photo:""
        });
    }

    return(
        <>
         <div className="company-container">
            <div className="form-container">
                <h1>Company Details Form</h1>

                <div className="form-row">
                    <label>Company Name</label>
                    <input type="text" name="companyName" value={name.companyName} onChange={handlechange}/>
                </div>

                <div className="form-row">
                    <label>Company Slogan</label>
                    <input type="text" name="companySlogan" value={name.companySlogan} onChange={handlechange}/>
                </div>

                <div className="form-row">
                    <label>Name</label>
                    <input type="text" name="name" value={name.name} onChange={handlechange}/>
                </div>

                <div className="form-row">
                    <label>Position</label>
                    <input type="text" name="position" value={name.position} onChange={handlechange}/>
                </div>

                <div className="form-row">
                    <label>Mobile</label>
                    <input type="text" name="mobile" value={name.mobile} onChange={handlechange}/>
                </div>

                <div className="form-row">
                    <label>Email</label>
                    <input type="email" name="email" value={name.email} onChange={handlechange}/>
                </div>

                <div className="form-row">
                    <label>Website</label>
                    <input type="text" name="website" value={name.website} onChange={handlechange}/>
                </div>

                <div className="form-row">
                    <label>Address</label>
                    <input type="text" name="address" value={name.address} onChange={handlechange}/>
                </div>

                <div className="form-row photo-row">
                    <label>Photo</label>
                    <input type="file" accept="image/*" name="photo" onChange={handlechange}/>
                </div>

                <button className="reset-button" onClick={handlereset}>Reset</button>
            </div>

            <Sample data={name}/>

         </div>
        </>
    )
}
export default Twowaybind;

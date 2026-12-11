function Sample(props){    
    return(
        <>
          <div className="company-card">
            <div className="card-header">
                <h2>{props.data.companyName || "Company Name"}</h2>
                <p>{props.data.companySlogan || "Company Slogan"}</p>
            </div>
            

            <div className="card-body">
                {props.data.photo && (
                    <img src={props.data.photo} alt="Profile" className="profile-photo"/>
                )}

                <p><strong>Name:</strong> {props.data.name}</p>
                <p><strong>Position:</strong> {props.data.position}</p>
                <p><strong>Mobile:</strong> {props.data.mobile}</p>
                <p><strong>Email:</strong> {props.data.email}</p>
                <p><strong>Website:</strong> {props.data.website}</p>
                <p><strong>Address:</strong> {props.data.address}</p>
            </div>

            <div className="card-footer"></div>
          </div>
        </>
    )
}
export default Sample;
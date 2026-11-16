import { Link } from "react-router-dom";

export default function Posting({id,company,role,status,appliedOn,source,url,notes}){

    const badgeClass=`badge badge-${status} `;

    return(
        <div className="job-card">
            <div className="grow">
                
                <h3>
                    <Link to={`/applications/${id}`}>{role}</Link>
                </h3>
                <p className="company">{company}</p>
                <div className="meta">
                    {appliedOn} {source}
                </div>
                <p className="note">{notes}</p>
            </div>
            <span className={badgeClass} >{status}</span>
        </div>
    )
}

import { Navigate, useParams } from "react-router-dom";
import { applications } from "../applications";

export default function Application() {
    const { id } = useParams();
    const app = applications.find(item => item.id === id);
    if(!app){
        return <Navigate to="/not-found" replace />
    }
    const badgeClass=`badge badge-${app.status} `;

    return(
        <main className="container">
            <div className="job-card">
                <div className="grow">
                    
                    <h3>{app.role}</h3>
                    <p className="company">{app.company}</p>
                    <div className="meta">
                        {app.appliedOn} {app.source}
                    </div>
                    <p className="note">{app.notes}</p>
                </div>
                <span className={badgeClass} >{app.status}</span>
            </div>
        </main>
    )
}

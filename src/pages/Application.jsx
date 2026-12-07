import { Link, Navigate, useParams } from "react-router-dom";
import { useApplications } from "../context/ApplicationsContext";

export default function Application() {
    const { id } = useParams();
    const { applications, loading, error } = useApplications();

    if (loading) return <p className="loading">Loading application...</p>;
    if (error) return <p className="error">{error}</p>;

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
            <div className="actions">
                <Link className="btn" to={`/applications/${app.id}/edit`}>Edit</Link>
            </div>
        </main>
    )
}

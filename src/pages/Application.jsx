import { startTransition } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { useApplications } from "../context/ApplicationsContext";

export default function Application() {
    const { id } = useParams();
    const { applications, loading, error, dispatch } = useApplications();
    const navigate = useNavigate();

    if (loading) return <p className="loading">Loading application...</p>;
    if (error) return <p className="error">{error}</p>;

    const app = applications.find(item => item.id === id);
    if(!app){
        return <Navigate to="/not-found" replace />
    }
    const badgeClass=`badge badge-${app.status} `;

    function handleDelete() {
        if (!window.confirm(`Delete the ${app.role} application at ${app.company}?`)) return;
        startTransition(() => {
            navigate("/");
            dispatch({ type: "deleted", id: app.id });
        });
    }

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
                <button type="button" className="btn btn-danger" onClick={handleDelete}>Delete</button>
            </div>
        </main>
    )
}

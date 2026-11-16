import { Navigate, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";

export default function Application() {
    //id comes from the URL so a pasted link or reload still works
    const { id } = useParams();
    const { data: applications, loading, error } = useFetch("/applications.json");

    if (loading) return <p className="loading">Loading application...</p>;
    if (error) return <p className="error">{error}</p>;

    const app = applications.find(item => item.id === id);
    //unknown id goes to the not found page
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

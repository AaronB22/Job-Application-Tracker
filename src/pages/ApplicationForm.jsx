import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { useApplications } from "../context/ApplicationsContext";
import { STATUSES, STATUS_LABELS } from "../statuses";

const BLANK = {
    company: "",
    role: "",
    status: "applied",
    appliedOn: "",
    source: "",
    url: "",
    notes: ""
};

function todayIso() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${now.getFullYear()}-${month}-${day}`;
}

function isValidUrl(value) {
    try {
        const url = new URL(value);
        return url.protocol === "http:" || url.protocol === "https:";
    } catch {
        return false;
    }
}

function validate(values) {
    const errors = {};
    if (!values.company.trim()) errors.company = "Company is required.";
    if (!values.role.trim()) errors.role = "Role is required.";
    if (!values.appliedOn) errors.appliedOn = "Applied date is required.";
    else if (values.appliedOn > todayIso()) errors.appliedOn = "Applied date can't be in the future.";
    if (values.url.trim() && !isValidUrl(values.url.trim())) errors.url = "Enter a full URL, like https://example.com/job.";
    return errors;
}

export default function ApplicationForm() {
    const { id } = useParams();
    const { applications, loading, error, dispatch } = useApplications();
    const navigate = useNavigate();

    if (loading) return <p className="loading">Loading application...</p>;
    if (error) return <p className="error">{error}</p>;

    const existing = id ? applications.find(item => item.id === id) : null;
    if (id && !existing) {
        return <Navigate to="/not-found" replace />;
    }

    function handleSave(values) {
        if (existing) {
            dispatch({ type: "updated", application: { ...existing, ...values } });
            navigate(`/applications/${existing.id}`);
        } else {
            const newId = `app-${Date.now()}`;
            dispatch({ type: "added", application: { ...values, id: newId } });
            navigate(`/applications/${newId}`);
        }
    }

    return (
        <main className="container">
            <FormFields
                key={id ?? "new"}
                initial={existing ?? BLANK}
                isEdit={Boolean(existing)}
                cancelTo={existing ? `/applications/${existing.id}` : "/"}
                onSave={handleSave}
            />
        </main>
    );
}

function FormFields({ initial, isEdit, cancelTo, onSave }) {
    const [values, setValues] = useState({ ...BLANK, ...initial });
    const [touched, setTouched] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const errors = validate(values);

    function handleChange(e) {
        const { name, value } = e.target;
        setValues(prev => ({ ...prev, [name]: value }));
    }

    function handleBlur(e) {
        const { name } = e.target;
        setTouched(prev => ({ ...prev, [name]: true }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        setSubmitted(true);
        if (Object.keys(errors).length > 0) return;
        onSave({
            ...values,
            company: values.company.trim(),
            role: values.role.trim(),
            source: values.source.trim(),
            url: values.url.trim(),
            notes: values.notes.trim()
        });
    }

    function errorFor(name) {
        return (touched[name] || submitted) ? errors[name] : null;
    }

    function fieldClass(name) {
        return errorFor(name) ? "field invalid" : "field";
    }

    return (
        <form className="panel" onSubmit={handleSubmit} noValidate>
            <div className="page-head">
                <h2>{isEdit ? "Edit application" : "Add application"}</h2>
            </div>

            <div className="form-row">
                <div className={fieldClass("company")}>
                    <label htmlFor="company">Company *</label>
                    <input id="company" name="company" value={values.company} onChange={handleChange} onBlur={handleBlur} />
                    {errorFor("company") && <div className="message">{errorFor("company")}</div>}
                </div>

                <div className={fieldClass("role")}>
                    <label htmlFor="role">Role *</label>
                    <input id="role" name="role" value={values.role} onChange={handleChange} onBlur={handleBlur} />
                    {errorFor("role") && <div className="message">{errorFor("role")}</div>}
                </div>
            </div>

            <div className="form-row">
                <div className="field">
                    <label htmlFor="status">Status</label>
                    <select id="status" name="status" value={values.status} onChange={handleChange}>
                        {STATUSES.map(status => (
                            <option key={status} value={status}>{STATUS_LABELS[status]}</option>
                        ))}
                    </select>
                </div>

                <div className={fieldClass("appliedOn")}>
                    <label htmlFor="appliedOn">Applied date *</label>
                    <input id="appliedOn" name="appliedOn" type="date" max={todayIso()} value={values.appliedOn} onChange={handleChange} onBlur={handleBlur} />
                    {errorFor("appliedOn") && <div className="message">{errorFor("appliedOn")}</div>}
                </div>
            </div>

            <div className="form-row">
                <div className="field">
                    <label htmlFor="source">Source</label>
                    <input id="source" name="source" value={values.source} onChange={handleChange} />
                </div>

                <div className={fieldClass("url")}>
                    <label htmlFor="url">Posting URL</label>
                    <input id="url" name="url" value={values.url} onChange={handleChange} onBlur={handleBlur} />
                    {errorFor("url") && <div className="message">{errorFor("url")}</div>}
                </div>
            </div>

            <div className="field">
                <label htmlFor="notes">Notes</label>
                <textarea id="notes" name="notes" rows="4" value={values.notes} onChange={handleChange} />
            </div>

            <div className="actions">
                <button type="submit" className="btn btn-primary">
                    {isEdit ? "Save changes" : "Add application"}
                </button>
                <Link className="btn" to={cancelTo}>Cancel</Link>
            </div>
        </form>
    );
}

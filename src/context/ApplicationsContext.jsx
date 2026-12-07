import { createContext, useContext, useEffect, useReducer } from "react";
import useFetch from "../hooks/useFetch";

const STORAGE_KEY = "job-tracker-applications";

const ApplicationsContext = createContext(null);

//Every change to the list goes through here as a named action, so there is one place to look when the data changes
function applicationsReducer(applications, action) {
    switch (action.type) {
        case "loaded":
            return action.applications;
        case "added":
            return [...applications, action.application];
        case "updated":
            return applications.map(app =>
                app.id === action.application.id ? action.application : app
            );
        case "deleted":
            return applications.filter(app => app.id !== action.id);
        default:
            //a typo in an action name would otherwise do nothing silently
            throw new Error(`Unknown action: ${action.type}`);
    }
}

function loadSaved() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return null;
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : null;
    } catch {
        return null;
    }
}

//Holds the applications once near the root so every page shares the same list
export function ApplicationsProvider({ children }) {
    const { data, error } = useFetch("/applications.json");
    //null means "not loaded yet" so it can be told apart from an empty list
    const [applications, dispatch] = useReducer(applicationsReducer, null, loadSaved);

    useEffect(() => {
        if (data && applications === null) dispatch({ type: "loaded", applications: data });
    }, [data, applications]);

    useEffect(() => {
        if (applications !== null) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
        }
    }, [applications]);

    const value = {
        applications: applications ?? [],
        //based on the reducer, not useFetch, so pages don't see an empty list for one render after the fetch finishes
        loading: applications === null && !error,
        error: applications === null ? error : null,
        dispatch
    };

    return (
        <ApplicationsContext.Provider value={value}>
            {children}
        </ApplicationsContext.Provider>
    );
}

export function useApplications() {
    const context = useContext(ApplicationsContext);
    if (!context) throw new Error("useApplications must be used inside ApplicationsProvider");
    return context;
}

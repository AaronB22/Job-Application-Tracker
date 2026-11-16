import { useEffect, useState } from "react";

//Fetches JSON from a url and tracks loading and error state
export default function useFetch(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function getData() {
            try {
                const res = await fetch(url);
                const json = await res.json();
                setData(json);
            } catch (err) {
                setError(err.message);
            }
            setLoading(false);
        }

        getData();
    }, [url]);

    return { data, loading, error };
}

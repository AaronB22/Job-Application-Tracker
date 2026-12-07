import { useSearchParams } from 'react-router-dom';
import { useApplications } from './context/ApplicationsContext';
import List from './compomemts/List';
import Summary from './compomemts/Summary';
import Filters from './compomemts/Filters';

export default function App() {
	const { applications, loading, error } = useApplications();
	const [searchParams, setSearchParams] = useSearchParams();
	const status = searchParams.get('status') ?? '';
	const query = searchParams.get('q') ?? '';

	function updateParam(key, value, options) {
		const next = new URLSearchParams(searchParams);
		if (value) next.set(key, value);
		else next.delete(key);
		setSearchParams(next, options);
	}

	if (loading) return <p className="loading">Loading applications...</p>;
	if (error) return <p className="error">{error}</p>;

	const search = query.trim().toLowerCase();
	const filtered = applications.filter(app => {
		const matchesStatus = !status || app.status === status;
		const matchesSearch = !search ||
			app.role.toLowerCase().includes(search) ||
			app.company.toLowerCase().includes(search);
		return matchesStatus && matchesSearch;
	});

	return (
		<>
			<main className="container">
				<Summary applications={applications}/>
				<Filters
					status={status}
					query={query}
					onStatus={value => updateParam('status', value)}
					onQuery={value => updateParam('q', value, { replace: true })}
				/>
				<List app={filtered} />
			</main>
		</>
	);
}

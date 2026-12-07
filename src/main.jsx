import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import Layout from './pages/Layout';
import NotFound from './pages/NotFound';
import Application from './pages/Application';
import ApplicationForm from './pages/ApplicationForm';
import { ApplicationsProvider } from './context/ApplicationsContext';
import './index.css';

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<ApplicationsProvider>
			<BrowserRouter>
				<Routes>
					<Route element={<Layout />}>
						<Route path="/" element={<App />} />
						<Route path="/applications/new" element={<ApplicationForm />} />
						<Route path="/applications/:id" element={<Application />} />
						<Route path="/applications/:id/edit" element={<ApplicationForm />} />
						<Route path="*" element={<NotFound />} />
					</Route>
				</Routes>
			</BrowserRouter>
		</ApplicationsProvider>
	</StrictMode>
);


import { useState, useEffect } from "react";
import { Bar, Pie } from "react-chartjs-2";
import {
	Chart as ChartJS,
	CategoryScale,
	LinearScale,
	BarElement,
	ArcElement,
	Title,
	Tooltip,
	Legend,
} from 'chart.js';
import adminService from "../../../../services/adminService";

// Register Chart.js components
ChartJS.register(
	CategoryScale,
	LinearScale,
	BarElement,
	ArcElement,
	Title,
	Tooltip,
	Legend
);

function AdminDashboardActivityChart() {
	const [barData, setBarData] = useState(null);
	const [pieData, setPieData] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');

	useEffect(() => {
		fetchChartData();
	}, []);

	const fetchChartData = async () => {
		try {
			setLoading(true);
			
			// Fetch both chart data simultaneously
			const [trendsResult, employersResult] = await Promise.all([
				adminService.getApplicationTrends(),
				adminService.getMostActiveEmployers()
			]);

			// Process application trends data
			if (trendsResult.success && trendsResult.trends) {
				const trends = trendsResult.trends;
				setBarData({
					labels: trends.labels || ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
					datasets: [
						{
							label: "Applications",
							data: trends.applications || [120, 190, 300, 250, 320, 400],
							backgroundColor: "rgba(25, 103, 210, 0.7)",
							borderColor: "#1967d2",
							borderWidth: 2,
						},
						{
							label: "Active Employers",
							data: trends.activeEmployers || [10, 18, 22, 19, 25, 30],
							backgroundColor: "rgba(245, 101, 35, 0.7)",
							borderColor: "#f56523",
							borderWidth: 2,
						},
					],
				});
			}

			// Process most active employers data
			if (employersResult.success && employersResult.employers) {
				const employers = employersResult.employers;
				setPieData({
					labels: employers.map(emp => emp.name || emp.companyName || 'Unknown'),
					datasets: [
						{
							data: employers.map(emp => emp.applications || emp.jobCount || 0),
							backgroundColor: employers.map(emp => emp.color || "#4e73df"),
							borderColor: "#fff",
							borderWidth: 2,
						},
					],
				});
			}

			setError('');
		} catch (err) {
			setError('Failed to load chart data');
			console.error('Chart data error:', err);
			
			// Set fallback data
			setBarData({
				labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
				datasets: [
					{
						label: "Applications",
						data: [120, 190, 300, 250, 320, 400],
						backgroundColor: "rgba(25, 103, 210, 0.7)",
						borderColor: "#1967d2",
						borderWidth: 2,
					},
					{
						label: "Active Employers",
						data: [10, 18, 22, 19, 25, 30],
						backgroundColor: "rgba(245, 101, 35, 0.7)",
						borderColor: "#f56523",
						borderWidth: 2,
					},
				],
			});

			setPieData({
				labels: ["TechCorp Inc", "Digital Solutions", "StartupHub", "Innovation Labs", "Future Tech"],
				datasets: [
					{
						data: [45, 25, 15, 10, 5],
						backgroundColor: ["#4e73df", "#1cc88a", "#36b9cc", "#f6c23e", "#e74a3b"],
						borderColor: "#fff",
						borderWidth: 2,
					},
				],
			});
		} finally {
			setLoading(false);
		}
	};

	const chartOptions = {
		responsive: true,
		maintainAspectRatio: false,
		plugins: {
			legend: {
				position: "top",
				labels: {
					color: "#333",
					font: { size: 14, weight: "bold" },
				},
			},
		},
	};

	if (loading) {
		return (
			<div className="row" style={{ display: "flex", flexWrap: "nowrap", gap: "30px" }}>
				<div className="col-md-6" style={{ flex: 1 }}>
					<div className="panel panel-default site-bg-white">
						<div className="panel-heading wt-panel-heading p-a25">
							<h4 className="panel-tittle m-a0">
								<i className="far fa-chart-bar" /> Application Trends
							</h4>
						</div>
						<div className="panel-body wt-panel-body d-flex justify-content-center align-items-center" style={{ height: "350px" }}>
							<div className="text-center">
								<div className="spinner-border text-primary" role="status">
									<span className="sr-only">Loading...</span>
								</div>
								<p className="mt-2">Loading chart data...</p>
							</div>
						</div>
					</div>
				</div>
				<div className="col-md-6" style={{ flex: 1 }}>
					<div className="panel panel-default site-bg-white">
						<div className="panel-heading wt-panel-heading p-a25">
							<h4 className="panel-tittle m-a0">
								<i className="fas fa-chart-pie" /> Most Active Employers
							</h4>
						</div>
						<div className="panel-body wt-panel-body d-flex justify-content-center align-items-center" style={{ height: "350px" }}>
							<div className="text-center">
								<div className="spinner-border text-primary" role="status">
									<span className="sr-only">Loading...</span>
								</div>
								<p className="mt-2">Loading chart data...</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div
			className="row"
			style={{
				display: "flex",
				flexWrap: "nowrap",
				gap: "30px",
			}}
		>
			{/* Error Message */}
			{error && (
				<div className="col-12 mb-3">
					<div className="alert alert-warning" role="alert">
						<small>{error}</small>
					</div>
				</div>
			)}

			{/* Bar Chart */}
			<div className="col-md-6" style={{ flex: 1 }}>
				<div className="panel panel-default site-bg-white">
					<div className="panel-heading wt-panel-heading p-a25 d-flex justify-content-between align-items-center">
						<h4 className="panel-tittle m-a0">
							<i className="far fa-chart-bar" /> Application Trends
						</h4>
						<button 
							className="btn btn-sm btn-outline-primary"
							onClick={fetchChartData}
							disabled={loading}
							title="Refresh data"
						>
							<i className="fas fa-sync-alt"></i>
						</button>
					</div>

					<div className="panel-body wt-panel-body" style={{ height: "350px" }}>
						{barData ? (
							<Bar data={barData} options={chartOptions} />
						) : (
							<div className="d-flex justify-content-center align-items-center h-100">
								<p className="text-muted">No data available</p>
							</div>
						)}
					</div>
				</div>
			</div>

			{/* Pie Chart */}
			<div className="col-md-6" style={{ flex: 1 }}>
				<div className="panel panel-default site-bg-white">
					<div className="panel-heading wt-panel-heading p-a25 d-flex justify-content-between align-items-center">
						<h4 className="panel-tittle m-a0">
							<i className="fas fa-chart-pie" /> Most Active Employers
						</h4>
						<button 
							className="btn btn-sm btn-outline-primary"
							onClick={fetchChartData}
							disabled={loading}
							title="Refresh data"
						>
							<i className="fas fa-sync-alt"></i>
						</button>
					</div>
					
					<div className="panel-body wt-panel-body" style={{ height: "350px" }}>
						{pieData ? (
							<Pie data={pieData} options={chartOptions} />
						) : (
							<div className="d-flex justify-content-center align-items-center h-100">
								<p className="text-muted">No data available</p>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}

export default AdminDashboardActivityChart;



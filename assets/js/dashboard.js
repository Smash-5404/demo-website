// Sidebar toggle
document.getElementById("sidebarToggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("collapsed");
});

// Sample Orders Data
const orders = [
  { id: 101, product: "Organic Fertilizer", qty: 3, total: 120, status: "Completed", date: "2025-01-10" },
  { id: 102, product: "Smart Irrigation", qty: 1, total: 350, status: "Pending", date: "2025-02-05" },
  { id: 103, product: "High-Yield Seeds", qty: 5, total: 250, status: "Completed", date: "2025-03-12" },
  { id: 104, product: "Organic Fertilizer", qty: 2, total: 80, status: "Cancelled", date: "2025-04-22" },
  { id: 105, product: "Smart Irrigation", qty: 2, total: 700, status: "Completed", date: "2025-05-15" },
];

let table;

// Chart setup
const ctx = document.getElementById("salesChart").getContext("2d");
const salesChart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [{
      label: "Sales",
      data: [12, 19, 15, 22, 30, 25],
      backgroundColor: "rgba(84, 180, 53, 0.7)"
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true } }
  }
});

// Render Dashboard
function renderDashboard(filteredOrders) {
  // Summary
  document.getElementById("totalSales").textContent = filteredOrders.length;
  document.getElementById("totalOrders").textContent = filteredOrders.length;
  document.getElementById("totalRevenue").textContent = "$" + filteredOrders.reduce((acc, o) => acc + o.total, 0);

  // DataTable
  if (table) {
    table.clear().rows.add(filteredOrders).draw();
  } else {
    table = $('#ordersTable').DataTable({
      data: filteredOrders,
      columns: [
        { data: "id" },
        { data: "product" },
        { data: "qty" },
        { data: "total", render: (d) => "$" + d },
        { data: "status" }
      ]
    });
  }

  // Chart
  const monthly = {};
  filteredOrders.forEach(o => {
    const month = new Date(o.date).toLocaleString("default", { month: "short" });
    monthly[month] = (monthly[month] || 0) + o.total;
  });
  salesChart.data.labels = Object.keys(monthly);
  salesChart.data.datasets[0].data = Object.values(monthly);
  salesChart.update();
}

// Filters
function applyFilters() {
  let filtered = [...orders];
  const product = document.getElementById("productFilter").value;
  const start = document.getElementById("startDate").value;
  const end = document.getElementById("endDate").value;

  if (product !== "all") filtered = filtered.filter(o => o.product === product);
  if (start) filtered = filtered.filter(o => new Date(o.date) >= new Date(start));
  if (end) filtered = filtered.filter(o => new Date(o.date) <= new Date(end));

  renderDashboard(filtered);
}

// Export CSV
function exportCSV(data) {
  let csv = "ID,Product,Qty,Total,Status,Date\n";
  data.forEach(o => {
    csv += `${o.id},${o.product},${o.qty},${o.total},${o.status},${o.date}\n`;
  });
  const blob = new Blob([csv], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "sales_report.csv";
  a.click();
}

// Events
let currentFilteredOrders = [...orders];
document.getElementById("applyFilters").addEventListener("click", () => {
  applyFilters();
  currentFilteredOrders = [...orders];
});
document.getElementById("exportCSV").addEventListener("click", () => exportCSV(currentFilteredOrders));
document.getElementById("logoutBtn").addEventListener("click", () => alert("Logged out!"));

// Initial load
renderDashboard(orders);
currentFilteredOrders = [...orders];

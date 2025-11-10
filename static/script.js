const ctx = document.getElementById('systemChart').getContext('2d');
const systemChart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['CPU %', 'Memory %', 'Disk %'],
        datasets: [{
            label: 'Usage (%)',
            data: [0, 0, 0],
            borderWidth: 1
        }]
    },
    options: {
        scales: {
            y: { beginAtZero: true, max: 100 }
        }
    }
});

async function updateMetrics() {
    const res = await fetch('/metrics');
    const data = await res.json();
    systemChart.data.datasets[0].data = [data.cpu, data.memory, data.disk];
    systemChart.update();
}

setInterval(updateMetrics, 2000);
updateMetrics();

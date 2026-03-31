import './styles.css'
import { Chart } from 'chart.js/auto'
import { csvParse } from 'd3'

async function loadAndChartData() {
  // --- Fetch both CSVs in parallel ---
  const [shootingsResponse, investmentsResponse] = await Promise.all([
    fetch('data/police_shootings_wide.csv'),
    fetch('investments.csv')
  ])

  const shootingsData = csvParse(await shootingsResponse.text())
  const investmentsData = csvParse(await investmentsResponse.text())

  Chart.defaults.color = 'white'

  const lineCtx = document.getElementById('chart')
  new Chart(lineCtx, {
    type: 'line',
    data: {
      labels: shootingsData.map(d => d.Year),
      datasets: [
        {
          label: 'Fatal Police Shootings in the US',
          data: shootingsData.map(d => d['Fatal police shootings (US)']),
          borderColor: 'red',
          fill: false,
          backgroundColor: 'white'
        },
        {
          label: 'Fatal Police Shootings in Canada',
          data: shootingsData.map(d => d['Fatal police shootings (Canada)']),
          borderColor: 'blue',
          fill: false,
          backgroundColor: 'white'
        }
      ]
    },
    options: {
      plugins: {
        legend: {
          labels: {
            font: { size: 16, weight: 'bold' }
          }
        }
      },
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Number of Incidents',
            font: { size: 16, weight: 'bold' }
          }
        },
        x: {
          title: {
            display: true,
            text: 'Year',
            font: { size: 16, weight: 'bold' }
          }
        }
      }
    }
  })

  const barCtx = document.getElementById('bar-chart')
  new Chart(barCtx, {
    type: 'bar',
    data: {
      labels: investmentsData.map(d => d.Year),
      datasets: [
        {
          label: 'Investments in Central America and the Caribbean',
          data: investmentsData.map(d => Number(d['Central America and the Caribbean'].replace(/,/g, ''))),
          backgroundColor: 'red',
          borderColor: 'red',
          borderWidth: 1
        }
      ]
    },
    options: {
      plugins: {
        legend: {
          labels: {
            font: { size: 16, weight: 'bold' }
          }
        }
      },
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Investment Amount (USD)',
            font: { size: 16, weight: 'bold' }
          }
        },
        x: {
			reverse: true,
          title: {
            display: true,
            text: 'Year',
            font: { size: 16, weight: 'bold' }
          }
        }
      }
    }
  })
}

loadAndChartData()
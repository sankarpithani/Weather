const { getWeather } = require('./Service/API')
const { sendMail } = require('./Service/mailSErvice')

async function main() {
  try {
    const data = await getWeather()

    const city = data?.location?.name ?? 'Unknown city'
    const tempC = data?.current?.temp_c
    const feelsLikeC = data?.current?.feelslike_c
    const condition = data?.current?.condition?.text

    const subject = `Weather update: ${city}`
    const text = `
    <h2>Weather Report</h2>
    <table border="1" cellpadding="10" cellspacing="0" style="border-collapse: collapse; text-align: left;">
      <tr>
        <th>Field</th>
        <th>Value</th>
      </tr>
      <tr>
        <td><b>City</b></td>
        <td>${city}</td>
      </tr>
      <tr>
        <td><b>Temperature (°C)</b></td>
        <td>${tempC}</td>
      </tr>
      <tr>
        <td><b>Feels Like (°C)</b></td>
        <td>${feelsLikeC}</td>
      </tr>
      <tr>
        <td><b>Condition</b></td>
        <td>${condition}</td>
      </tr>
    </table>
  `;

    await sendMail(subject, text)
  } catch (error) {
    console.error(
      'Weather -> Mail workflow failed:',
      error?.response?.status,
      error?.response?.data || error?.message || error
    )
  }
}

main()


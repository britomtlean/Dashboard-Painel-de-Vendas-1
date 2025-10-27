import { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';

const Graficos = () => {

  const canvasRef = useRef();
  const chartRef = useRef(null);

  useEffect(() => {

    console.log(chartRef.current)

    const dadosGrafico = () => {
      /************************************************************************************** */

      if (chartRef.current) {
        chartRef.current.destroy();
      }

      chartRef.current = new Chart(canvasRef.current, {
        type: 'bar',
        data: {
          labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
          datasets: [{
            label: '# of Votes',
            data: [12, 19, 3, 5, 17, 3],
            backgroundColor: [
              'MidnightBlue',
              'Crimson',
              'DarkSlateGray',
              'MediumVioletRed',
              'Indigo',
              'rgb(0, 134, 134)'
            ],
            borderColor: [
              '#000000'
            ],
            borderWidth: 1
          }]
        },
        options: {
          scales: {
            y: {
              beginAtZero: true
            }
          }
        }
      })

      /****************************************************************************************** */
    }
    dadosGrafico()
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className='flex flex-wrap py-5 px-7 bg-radial from-gray-400 to-gray-500 rounded-[15px] shadow-xl/30 hover:border-1 border-cyan-400 hover:shadow-[0_0_80px_2px_rgba(100,197,223,0.2)] inset-shadow-sm transition delay-150 duration-300 ease-in-out' ></canvas>
    </>


  );
};

export default Graficos;

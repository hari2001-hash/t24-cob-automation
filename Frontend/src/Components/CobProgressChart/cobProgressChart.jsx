import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './cobProgressChart.scss';
import { config } from '../../config';
 
const CobProgressChart = () => {
  const [progressData, setProgressData] = useState([]);
 
                    const baseUrl = process.env.COB_APP_API_BASE_URL;
                    console.log("baseURL: "+baseUrl);
                      
  useEffect(() => {
    const fetchData = async () => {
      try {
        // const response = await fetch('http://172.24.133.69:80/CobMonitor/api/v1.0.0/party/cob');
                // const response = await fetch('http://localhost:81/CobMonitor/api/v1.0.0/party/cob');
                            console.log("BaseURL from config"+config.BASE_URL);
                                    const response = await fetch(`${config.BASE_URL}/api/v1.0.0/party/cob`);
                
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const jsonData = await response.json();    
 
        const extractedData = jsonData.body.map(item => {
          let name;
          switch (item.Service) {
            case 'COB':
              name = 'COB';
              break;
            case 'COB-1':
              name = 'BNK';
              break;
            case 'COB-2':
              name = 'UK';
              break;
            case 'COB-3':
              name = 'MX';
              break;
            case 'COB-4':
              name = 'US';
              break;
            case 'COB-5':
              name = 'AU';
              break;
            case 'COB-6':
              name = 'BSG';
              break;
            default:
              name = ''; 
          }

          return {
            name: name,
            value: parseFloat(item.Progress.split(' ')[2])
          };
        });
 
        setProgressData(extractedData);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
 
    fetchData();
 
    const intervalId = setInterval(fetchData, 3000);
 
    return () => clearInterval(intervalId);
 
  }, []);
 
 
 
  // Default ticks for the Y-axis
  const yAxisTicks = [0, 25, 50, 75, 100];
 
  return (
    <div className='parentDiv row mt-3'>
  <div className="cobProgressChart col-md-12 col-sm-12">
    <div className='header2 m-0 col-md-12 d-flex justify-content-center'>Cob Progress Chart</div>
 
    <ResponsiveContainer width="100%" height={225}>
      <BarChart
        data={progressData}
        margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
        barSize={20}>
        <XAxis dataKey="name" scale="point" padding={{ left: 10, right: 10 }} />
        <YAxis ticks={yAxisTicks} />
          <Tooltip formatter={(value) => `${value.toFixed(2)}%`} />
        <Legend />
        <CartesianGrid strokeDasharray="3 3" />
        <Bar dataKey="value" fill="#4A0575" background={{ fill: "#eee" }} />
      </BarChart>
    </ResponsiveContainer>
  </div>
</div>
  );
};
 
export default CobProgressChart;
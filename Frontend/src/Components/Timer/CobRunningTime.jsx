import React, { useState, useEffect, createContext } from 'react';
import CobElapsedTime from './DisplayPausedTime.jsx';
import './CobRunningTime.scss';
export const TimerContext=createContext();
 
const CobRunningTime = () => {
  const [startTime, setStartTime] = useState(null);
  const [elapsedTime, setElapsedTime] = useState(() => {
    // Initialize with the value from local storage if it exists, otherwise 0
    const storedElapsedTime = localStorage.getItem('elapsedTime');
    return storedElapsedTime ? parseInt(storedElapsedTime, 10) : 0;
  });
  const [isRunning, setIsRunning] = useState(false);
  const [jsonData, setJsonData] = useState({
    "header": {
      "audit": {
        "T24_time": 4656,
        "responseParse_time": 8,
        "requestParse_time": 1188
      },
      "page_start": 1,
      "page_token": "202204195230244035.01,99",
      "total_size": 7,
      "page_size": 99,
      "status": "success"
    },
    "body": []
  });
  const [pausedTime, setPausedTime] = useState(null); // State to hold the paused time
 
  useEffect(() => {
    const fetchStartData = async () => {      
      try {
        // const response = await fetch('http://172.24.133.69:80/CobMonitor/api/v1.0.0/party/cob');
                const response = await fetch('http://localhost:81/CobMonitor/api/v1.0.0/party/cob');

        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const jsonData = await response.json();
        setJsonData(jsonData);
 
        const hasProgressData = jsonData.body.some(item => {
          const progressParts = item.Progress.split(' ');
          const progressValue = parseFloat(progressParts[2]);
          return progressValue > 0.0000;
        });
        // console.log("hasProgressData: "+hasProgressData);
        if (hasProgressData) {
          // console.log("Clock started");
          handleStart();
        } else {
          handleReset(); // Reset the timer if there's no progress data
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchStartData();
    const intervalId = setInterval(fetchStartData, 1000);
    return () => clearInterval(intervalId);
  }, []);
 
  useEffect(() => {
    let intervalId;
    if (isRunning) {
      intervalId = setInterval(() => {
        setElapsedTime(prevElapsedTime => prevElapsedTime + 1);
      }, 1000);
    } else {
      clearInterval(intervalId);
    }
    return () => clearInterval(intervalId);
  }, [isRunning]);
 
  useEffect(() => {
    // Update local storage whenever elapsedTime changes
    localStorage.setItem('elapsedTime', elapsedTime.toString());
  }, [elapsedTime]);
 
  const handleStart = () => {
    setIsRunning(prevIsRunning => !prevIsRunning);
    const now = Date.now();
    localStorage.setItem('startTime', now.toString());
    setStartTime(now);
    setIsRunning(true);
  };
 
  const handleReset = () => {
    localStorage.removeItem('startTime');
    localStorage.setItem('pausedTime', elapsedTime.toString());
    setPausedTime(elapsedTime.toString()); // Update paused time
    setStartTime(null);
    setElapsedTime(0);
    setIsRunning(false);
  };
 
  const formatTime = (timeInSeconds) => {
    const hours = Math.floor(timeInSeconds / 3600);
    const minutes = Math.floor((timeInSeconds % 3600) / 60);
    const seconds = Math.floor(timeInSeconds % 60);
 
    return `${String(hours).padStart(2, '0')} : ${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`;
  };
 
  return (
    <div className='container-fluid'>
      <div className="col-md-12 d-flex justify-content-end">
        <div className="col-md-11 clock-container">
          <h2 className='header'>Elapsed Time</h2>
          <div className='time '><h2>{formatTime(elapsedTime)}</h2></div>
          <CobElapsedTime pausedTime={pausedTime} />
        </div>
      </div>
    </div>
  );
};
 
export default CobRunningTime;








import './cobRuntime_CobCompletiontime.scss';
import 'bootstrap/dist/css/bootstrap.min.css';
import ProgressBar from "@ramonak/react-progress-bar";
import React, { useState, useEffect, useContext, useRef } from 'react';
import CobCompletionStatus from './completionStatus';
import "react-toastify/dist/ReactToastify.css";
import { Context } from '../../App';
import Swal from 'sweetalert2';
import { config } from '../../config';
const fetch = require("node-fetch");

let applicationCounter = 0;
let systemWideCounter = 0;
let reportingCounter = 0;
let startOfDayCounter = 0;
let onlineCounter = 0;

function Table({ shouldStartTimer }) {
  const value = useContext(Context);
  const [progressPercent, setProgressPercent] = useState(0);
  const [starOfDayDone, setStarOfDayDone] = useState(false);
  const [hasProgressData, sethasProgressData] = useState(false);
  const [COBCompleted, setCOBCompleted] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [bankName, setBankName] = useState('');
  const [showPipe, setShowPipe] = useState(false);
  const [localflag, setLocalFlag] = useState(false);
  const [validServices, setValidServices] = useState([]);
  const pollingRef = useRef(null);

  const [totals, setTotals] = useState({
    'Application': { total: 0, processed: 0 },
    'System Wide': { total: 0, processed: 0 },
    'Reporting': { total: 0, processed: 0 },
    'Start of the Day': { total: 0, processed: 0 },
    'Online': { total: 0, processed: 0 }
  });

  // Fetch service list
  const fetchServices = async () => {
    try {
      // const response = await fetch('http://localhost:81/CobMonitor/api/v1.0.0/party/cob');
       const response = await fetch(`${config.BASE_URL}/api/v1.0.0/party/cob`);
      
      const json = await response.json();

      if (!Array.isArray(json.body)) {
        console.error("Unexpected response format");
        return;
      }

      const services = json.body;
      const filteredServices = services.filter(item => parseInt(item["The max"]) !== 0).map(item => item.Service);

      setValidServices(filteredServices);

      const allZero = services.every(item => parseInt(item["The max"]) === 0);

      if (allZero && pollingRef.current) {
        clearInterval(pollingRef.current);
        pollingRef.current = null;
        console.log("Stopped polling - all services completed.");
      }
    } catch (error) {
      console.error("Failed to fetch service data:", error);
    }
  };

  useEffect(() => {
    fetchServices();
    pollingRef.current = setInterval(fetchServices, 10000);

    return () => {
      if (pollingRef.current) clearInterval(pollingRef.current);
    };
  }, []);

  // Fetch bank name once valid services are loaded
  useEffect(() => {
    const fetchBankName = async () => {
      if (!validServices || validServices.length === 0) return;

      try {
        const firstService = validServices[0];
        // const response = await fetch(`http://localhost:81/CobMonitor/api/v1.0.0/party/tsaservice/${firstService}/get`);
        const response = await fetch(`${config.BASE_URL}/api/v1.0.0/party/tsaservice/${firstService}/get`);

        const serviceData = await response.json();

        const description = serviceData.body?.DESCRIPTION;
        if (description) {
          const bank = description.split(" ")[2];
          setBankName(bank);
          setShowPipe(true);
        }
      } catch (error) {
        console.error("Failed to fetch bank name:", error);
      }
    };

    fetchBankName();
  }, [validServices]);

  useEffect(() => {
    const fetchStartData = async () => {
      try {
        // const response = await fetch('http://localhost:81/CobMonitor/api/v1.0.0/party/cob');
         const response = await fetch(`${config.BASE_URL}/api/v1.0.0/party/cob`);

        

        if (!response.ok) throw new Error('Failed to fetch data COBRUNTIME1');
        const jsonData = await response.json();

        const progressData = jsonData.body.some(item => {
          const progressParts = item.Progress.split(' ');
          return parseInt(progressParts[2]) > 90;
        });

        const progressData1 = jsonData.body.some(item => {
          const progressParts = item.Progress.split(' ');
          return parseInt(progressParts[2]) > 97;
        });

        if (progressData1) {
          Swal.fire({
            title: "UK ModelBank",
            text: "Completed Successfully",
            icon: "success"
          });
        }

        sethasProgressData(progressData);
        return hasProgressData;
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchStartData();
    const intervalId = setInterval(fetchStartData, 1000);
    return () => clearInterval(intervalId);
  }, [hasProgressData]);

  useEffect(() => {
    const FetchData = async () => {
      if (!bankName) return;

      try {
        localStorage.setItem('isCOBRunningLocal', value.isCOBRunning);
        if (value.isCOBRunning && value.selectedCOB) {
          localStorage.setItem('COBName', value.selectedCOB);
        }
        if (localflag) localStorage.removeItem('COBName');

        // const cobResponse = await fetch(`http://localhost:81/CobMonitor/api/v1.0.0/party/cob/batch/stage/${bankName}?page_size=1000`);
                const cobResponse = await fetch(`${config.BASE_URL}/api/v1.0.0/party/cob/batch/stage/${bankName}?page_size=1000`);

        const cobData = await cobResponse.json();
        const newData = cobData.body;
        let newTotals = {
          'Application': { total: 0, processed: 0 },
          'System Wide': { total: 0, processed: 0 },
          'Reporting': { total: 0, processed: 0 },
          'Start of the Day': { total: 0, processed: 0 },
          'Online': { total: 0, processed: 0 }
        };

        newData.forEach(item => {
          let batchStage = item['BATCH STAGE'];
          let jobStage = item['JOB STATUS'];
          if (typeof batchStage === 'string' && typeof jobStage === 'string') {
            let stage = getStageFromBatchStage(batchStage);
            if (stage) {
              newTotals[stage].total++;
              if (jobStage === '2') newTotals[stage].processed++;
            }
          }
        });

        // Set previous stages to 100% if next stage has started
        const stageOrder = ['Application', 'System Wide', 'Reporting', 'Start of the Day', 'Online'];
        stageOrder.forEach((stage, idx) => {
          for (let nextIdx = idx + 1; nextIdx < stageOrder.length; nextIdx++) {
            const nextStage = stageOrder[nextIdx];
            if (newTotals[nextStage].processed > 0) {
              newTotals[stage].processed = newTotals[stage].total;
              break;
            }
          }
        });

        setTotals(newTotals);

        let totalCount = 0;
        let processedCount = 0;
        Object.values(newTotals).forEach(({ total, processed }) => {
          totalCount += total;
          processedCount += processed;
        });

        const percentage = totalCount > 0 ? (processedCount / totalCount) * 100 : 0;
        setProgressPercent(percentage);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    FetchData();
    const interval = setInterval(FetchData, 3000);
    return () => clearInterval(interval);
  }, [value.selectedCOB, value.COBStarted, value.isCOBRunning, starOfDayDone, hasProgressData, bankName, localflag]);

  const sendValue = async (stage) => {
    console.log("Inside send Value: " + stage);
    if (stage === 'Online') setCOBCompleted(true);
    try {
      const response = await fetch('http://localhost:5000/api/sendmail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: stage }),
      });
      if (!response.ok) {
        throw new Error('Failed to edit the record');
      }
    } catch (error) {
      console.error('Error updating data:', error);
    }
  };

  const getStageFromBatchStage = (batchStage) => {
    switch (batchStage.charAt(0)) {
      case 'A': return 'Application';
      case 'S': return 'System Wide';
      case 'R': return 'Reporting';
      case 'D': return 'Start of the Day';
      case 'O': return 'Online';
      default: return null;
    }
  };

  const handleClick = () => setShowPopup(true);
  const handleClose = () => setShowPopup(false);

  return (
    <div className="container-fluid">
      <div className="row d-flex align-items-center justify-content-center">
        <div className="col-md-12 tab px-3">
          <table className="table p-0 my-1">
            <thead>
              <tr className='stage text-center'>
                <th style={{ color: "#4A0575", padding: "0.5rem", fontSize: "17px", fontWeight: 600, margin: 0 }}>
                  COB Stage {showPipe ? "|" : null} {bankName}
                </th>
                <th className='progressHead'>Progress Bar</th>
                <th className='processedHead'>Processed</th>
                <th className='progressHead'>Total</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(totals).map(([stage, { total, processed }]) => (
                <tr key={stage}>
                  <td className='stagerow d-flex justify-content-center'>{stage}</td>
                  <td className='progressbar'>
                    <div className="progressbarload d-flex w-100 justify-content-center gap-2">
                      <ProgressBar
                        height="12px"
                        width='15rem'
                        className='progressPercent'
                        visuallyHidden={false}
                        completed={total > 0 ? parseInt((processed / total) * 100) : 0}
                      />
                      <small className='w-0'>{total > 0 ? parseInt((processed / total) * 100) : 0}%</small>
                    </div>
                  </td>
                  <td className='text-center processed-count' onClick={handleClick}>{processed}</td>
                  {showPopup && <CobCompletionStatus onClose={handleClose} />}
                  <td className='text-center'>{total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Table;

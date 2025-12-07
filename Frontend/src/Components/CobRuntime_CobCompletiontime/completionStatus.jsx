import React, { useState, useEffect } from 'react';
import './completionStatus.scss';
import axios from 'axios';
import { toast } from "react-toastify";
import { config } from '../../config';

const CobCompletionStatus = ({ onClose }) => {
  const [databody, setDatabody] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage] = useState(6);
  console.log("DATEDFGH"+databody);
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = databody.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalRecords = databody.length;
  const totalPages = Math.ceil(totalRecords / recordsPerPage);
 
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const handleDownloadCsv = async () => {
    try {
      // const response = await axios.post('http://172.24.133.69:5000/api/processedbatch/download-csv', databody);
            const response = await axios.post('http://localhost:5000/api/processedbatch/download-csv', databody);

      const blob = new Blob([response.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Processed_Batch.csv`;
      ;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
     
        toast.success("download successfull");
   
    } catch (error) {
      console.error('Error downloading CSV:', error);
      toast.error("download failed");
    }
  };
  const renderPageNumbers = () => {
    const pageNumbers = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(
          <li key={i} className={`page-item ${currentPage === i ? 'active' : ''}`}>
            <button onClick={() => paginate(i)} className="page-link">
              {i}
            </button>
          </li>
        );
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 5; i++) {
          pageNumbers.push(
            <li key={i} className={`page-item ${currentPage === i ? 'active' : ''}`}>
              <button onClick={() => paginate(i)} className="page-link">
                {i}
              </button>
            </li>
          );
        }
        pageNumbers.push(<li key="ellipsis1" className="page-item">...</li>);
        pageNumbers.push(
          <li key={totalPages} className="page-item">
            <button onClick={() => paginate(totalPages)} className="page-link">
              {totalPages}
            </button>
          </li>
        );
      } else if (currentPage >= totalPages - 2) {
        pageNumbers.push(
          <li key={1} className="page-item">
            <button onClick={() => paginate(1)} className="page-link">
              1
            </button>
          </li>
        );
        pageNumbers.push(<li key="ellipsis2" className="page-item">...</li>);
        for (let i = totalPages - 4; i <= totalPages; i++) {
          pageNumbers.push(
            <li key={i} className={`page-item ${currentPage === i ? 'active' : ''}`}>
              <button onClick={() => paginate(i)} className="page-link">
                {i}
              </button>
            </li>
          );
        }
      } else {
        pageNumbers.push(
          <li key={1} className="page-item">
            <button onClick={() => paginate(1)} className="page-link">
              1
            </button>
          </li>
        );
        pageNumbers.push(<li key="ellipsis3" className="page-item">...</li>);
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pageNumbers.push(
            <li key={i} className={`page-item ${currentPage === i ? 'active' : ''}`}>
              <button onClick={() => paginate(i)} className="page-link">
                {i}
              </button>
            </li>
          );
        }
        pageNumbers.push(<li key="ellipsis4" className="page-item">...</li>);
        pageNumbers.push(
          <li key={totalPages} className="page-item">
            <button onClick={() => paginate(totalPages)} className="page-link">
              {totalPages}
            </button>
          </li>
        );
      }
    }
    return pageNumbers;
  };
 
  useEffect(() => {
    const getcompletionStatus = async () => {
      try {
        // const response = await fetch(`http://172.24.133.69:80/CobMonitor/api/v1.0.0/party/runningbatch/completestatus`);
                const response = await fetch(`${config.BASE_URL}/api/v1.0.0/party/runningbatch/completestatus`);

        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const jsonData = await response.json();
        setDatabody(jsonData.body);
        console.log("json"+jsonData.body);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    getcompletionStatus();
  }, []);
 
  return (
    <div className="status row d-flex justify-content-center">
      <div className="col-md-12 d-flex flex-column justify-content-between">
        <div className="popup-content">
        <div className="col-md-12 d-flex justify-content-end">
          <button className="close-button"  onClick={onClose}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" clipRule="evenodd" d="M5.46967 5.46967C5.76256 5.17678 6.23744 5.17678 6.53033 5.46967L12 10.9393L17.4697 5.46967C17.7626 5.17678 18.2374 5.17678 18.5303 5.46967C18.8232 5.76256 18.8232 6.23744 18.5303 6.53033L13.0607 12L18.5303 17.4697C18.8232 17.7626 18.8232 18.2374 18.5303 18.5303C18.2374 18.8232 17.7626 18.8232 17.4697 18.5303L12 13.0607L6.53033 18.5303C6.23744 18.8232 5.76256 18.8232 5.46967 18.5303C5.17678 18.2374 5.17678 17.7626 5.46967 17.4697L10.9393 12L5.46967 6.53033C5.17678 6.23744 5.17678 5.76256 5.46967 5.46967Z" fill="#4A0575"/>
            </svg>
          </button>
        </div>
        <table className="status-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>JOB NAME</th>
              <th>BATCH STAGE</th>
              <th>JOB STATUS</th>
            </tr>
          </thead>
          <tbody>
            {currentRecords.length === 0 ? (
              <tr>
                <td colSpan="5">There is no data to display.</td>
              </tr>
            ) : (
              currentRecords.map((item, index) => (
                <tr key={index}>
                  <td>{item.ID}</td>
                  <td>{item.jobName}</td>
                  <td>{item.batchStage}</td>
                  <td>{item.jobStatus}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        </div>
        <nav className='pop-btn'>
        <ul className="pop-pagination d-flex justify-content-center col-md-12">
       {renderPageNumbers()}
      </ul>
      <ul className=" d-flex justify-content-end col-md-12">
      <button className='dwncsv d-flex align-items-center gap-2' disabled={currentRecords.length === 0} onClick={handleDownloadCsv}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2.25C12.4142 2.25 12.75 2.58579 12.75 3V14.6893L15.9697 11.4697C16.2626 11.1768 16.7374 11.1768 17.0303 11.4697C17.3232 11.7626 17.3232 12.2374 17.0303 12.5303L12.5303 17.0303C12.2374 17.3232 11.7626 17.3232 11.4697 17.0303L6.96967 12.5303C6.67678 12.2374 6.67678 11.7626 6.96967 11.4697C7.26256 11.1768 7.73744 11.1768 8.03033 11.4697L11.25 14.6893V3C11.25 2.58579 11.5858 2.25 12 2.25ZM3 15.75C3.41421 15.75 3.75 16.0858 3.75 16.5V18.75C3.75 19.5784 4.42157 20.25 5.25 20.25H18.75C19.5784 20.25 20.25 19.5784 20.25 18.75V16.5C20.25 16.0858 20.5858 15.75 21 15.75C21.4142 15.75 21.75 16.0858 21.75 16.5V18.75C21.75 20.4069 20.4069 21.75 18.75 21.75H5.25C3.59315 21.75 2.25 20.4069 2.25 18.75V16.5C2.25 16.0858 2.58579 15.75 3 15.75Z" fill="#FFFFFF"/>
      </svg>
        Download as csv</button>
      </ul>
        </nav>
      </div>
    </div>
  );
};
 
export default CobCompletionStatus;
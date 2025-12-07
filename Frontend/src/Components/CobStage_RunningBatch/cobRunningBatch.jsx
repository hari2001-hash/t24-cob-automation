import './cobRunningBatch.scss';
import React, { useState, useEffect } from 'react';
import DataTable from "react-data-table-component";
import Swal from 'sweetalert2';
import { config } from '../../config';
const fetch = require("node-fetch");


const CobRunningBatch = ({ batchName }) => {
  const [batchData, setBatchData] = useState([]);
  const [recordsContain, setRecordsContain] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // const response = await fetch('http://172.24.133.69:80/CobMonitor/api/v1.0.0/party/runningbatch?page_size=1000');
                // const response = await fetch('http://localhost:81/CobMonitor/api/v1.0.0/party/runningbatch?page_size=1000');
          const response = await fetch(`${config.BASE_URL}/api/v1.0.0/party/runningbatch?page_size=1000`);


        const result = await response.json();
        setBatchData(result.body);

        // Check if batchData contains records
    
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 4000);

    return () => clearInterval(interval);
  }, [recordsContain]);

  

  const columns = [
    {
      name: 'ID',
      selector: (row) => row['ID'],
      wrap: true,
      width: '10.8rem'
    },
    {
      name: 'JOB Name',
      selector: (row) => row['JOB NAME'],
      wrap: true,
      width: '10.8rem'
    },
    {
      name: 'Batch Stage',
      selector: (row) => row['BATCH STAGE'],
      wrap: true,
      width: '10.8rem'
    },
  ];

  return (
    <div className="row">
      <div className='cobRunningBatch mt-3 col-md-12 col-sm-12 overflow-y-hidden'>
        <div className='header'>Running Batch</div>
        <DataTable className="cob-running-batch-table w-100"
          columns={columns}
          data={batchData}
          fixedHeader
          noHeader
          text-overflow='clip'
          overflowY
        />
      </div>
    </div>
  );
};

export default CobRunningBatch;

const express = require('express');
const CSVDownload = express.Router();
const { createObjectCsvWriter } = require('csv-writer');

CSVDownload.post('/download-csv', async (req, res) => {
  try {
    const records = req.body; 
    const csvWriter = createObjectCsvWriter({
      path: `${records.errorDetailId}_Error_data.csv`,
      header: [
        { id: 'errorDetailId', title: 'ID' },
        { id: 'applicationId', title: 'Application' },
        { id: 'errorMessage', title: 'Description' },
        { id: 'dateTime', title: 'Time Date' }
      ]
    });

    await csvWriter.writeRecords(records);
    res.download( `${records.errorDetailId}_Error_data.csv`);
  } catch (error) {
    console.error('Error generating CSV:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = { CSVDownload }; 
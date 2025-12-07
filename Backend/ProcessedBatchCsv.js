const express = require('express');
const ProcessedBatch = express.Router();
const { createObjectCsvWriter } = require('csv-writer');

ProcessedBatch.post('/processedbatch/download-csv', async (req, res) => {
  try {
    const records = req.body; 
    const csvWriter = createObjectCsvWriter({
        
      path: `Processed_Batch.csv`,
      header: [
        { id: 'ID', title: 'ID' },
        { id: 'jobName', title: 'Job Name' },
        { id: 'batchStage', title: 'Batch Stage' },
      ]
    });

    await csvWriter.writeRecords(records);
    res.download( `Processed_Batch.csv`);
  } catch (error) {
    console.error('Error generating CSV:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = { ProcessedBatch }; 
import React, { useState, useEffect } from "react";
import './Cobselectedbox.scss'
import { useNavigate } from 'react-router-dom';
import { config } from '../../config';

const SelectBox = ({ onChange }) => {
    const [selectedOption, setSelectedOption] = useState('');
    const [cobList, setCobList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [companies, setCompanies] = useState([]);
    const navigate = useNavigate();
    console.log("cobList"+cobList);
    const handleChange = (event) => {
        const selectedDisplayName = event.target.value;
        setSelectedOption(selectedDisplayName);
        const selectedCompany = companies.find(company => company.displayName === selectedDisplayName);
        if (selectedCompany) {
            const matchingService = cobList.find(service => service.Description.split(" ")[2] === selectedCompany.mnemonic);
            if (matchingService) {
                onChange(matchingService['Service Name']);
                console.log("cobname"+matchingService['Service Name']);
            }
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                // const response = await fetch('http://172.24.133.69:80/CobMonitor/api/v1.0.0/party/cobserveice/list');
                                // const response = await fetch('http://localhost:81/CobMonitor/api/v1.0.0/party/cobserveice/list');
                 const response = await fetch(`${config.BASE_URL}/api/v1.0.0/party/cobserveice/list`);

                if (!response.ok) {
                    throw new Error('Failed to fetch COB data');
                }
                const jsonData = await response.json();
    
                // Manipulate the data before setting it in the state
                const modifiedCobList = jsonData.body.map(item => {
                    if (item.Description.includes("MX") || item.Description.includes("UK")) {
                        const descriptionParts = item.Description.split(" ");
                        if (descriptionParts.length >= 3) {
                            descriptionParts[2] += "1";
                            item.Description = descriptionParts.join(" ");
                        }
                    }
                    return item;
                });
    
                setCobList(modifiedCobList);
                console.log("mode"+modifiedCobList);
            } catch (error) {
                console.error('Error fetching COB data:', error);
                // navigate("/internalError");
            } finally {
                setIsLoading(false);
            }
        };
    
        const fetchCompanies = async () => {
            try {
                                // const response = await fetch('http://localhost:81/CobMonitor/api/v1.0.0/reference/companies');
                     const response = await fetch(` ${config.BASE_URL}/api/v1.0.0/reference/companies`);

                if (!response.ok) {
                    throw new Error('Failed to fetch company data');
                }
                const jsonData = await response.json();
                setCompanies(jsonData.body);
            } catch (error) {
                console.error('Error fetching company data:', error);
            }
        };

        fetchData();
        fetchCompanies();
    }, [navigate]);
    const cobListString = JSON.stringify(cobList);
    console.log("dataCOB"+cobListString);
    return (
        <div>
            { console.log("cobList"+cobList)}
            {isLoading ? (
                <p>Loading...</p>
            ) : (
                <select className="selectBox rounded" value={selectedOption} onChange={handleChange} >
                    <option value="">SELECT COB</option>
                    {companies.map((company, index) => (
                        <option key={index} value={company.displayName}>
                            {company.displayName}
                        </option>
                    ))}
                </select>
            )}
        </div>
    );
}

export default SelectBox;

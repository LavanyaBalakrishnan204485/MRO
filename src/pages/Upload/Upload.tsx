import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import React, { useState, useEffect } from 'react';
import { BookingService } from './uploadData';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { FilterMatchMode } from 'primereact/api';

interface Booking {
  id: number;
  documentName: string;
  version: number;
  manufacturer: string;
  model: string;
  releaseDate: Date;
  uploadedDate: Date;
  mroStatus: string;
}

const Upload: React.FC = () => {
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filters, setFilters] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    documentName: { value: null, matchMode: FilterMatchMode.CONTAINS },
    version: { value: null, matchMode: FilterMatchMode.CONTAINS },
    manufacturer: { value: null, matchMode: FilterMatchMode.CONTAINS },
    model: { value: null, matchMode: FilterMatchMode.CONTAINS },
    releaseDate: { value: null, matchMode: FilterMatchMode.CONTAINS },
    uploadedDate: { value: null, matchMode: FilterMatchMode.CONTAINS },
    mroStatus: { value: null, matchMode: FilterMatchMode.CONTAINS }
  });

  const [globalFilterValue, setGlobalFilterValue] = useState('');
  useEffect(() => {
    BookingService.getBookingList().then(data => setBookings(data));
  }, []);

  const actionBodyTemplate = (rowData) => {
    return (
      <Button text
        icon="pi pi-ellipsis-v"
      />
    );
  };

  const onGlobalFilterChange = (e) => {
    const value = e.target.value;
    const _filters = { ...filters };
    _filters['global'].value = value;
    setFilters(_filters);
    setGlobalFilterValue(value);
  };

  return (
    <section className="upload">
      <div className="l-titlebar">
        <div>
          <h1>Uploaded Manuals</h1>
          <p>Lorem ipsum</p>
        </div>
        <Button label="Upload New" />
      </div>
      <div className='upload-list'>
        <div className='upload-list__search flex justify-end'>
          <IconField iconPosition="right">
            <InputText value={globalFilterValue} onChange={onGlobalFilterChange} placeholder="Search" />
            <InputIcon className="pi pi-search" />
          </IconField>
        </div>
        <DataTable value={bookings} onSelectionChange={(e) => setSelectedProducts(e.value)}  
          selection={selectedProducts} paginator rows={6} dataKey="id" globalFilterFields={['documentName', 'version', 'manufacturer', 'model', 'releaseDate', 
          'uploadedDate', 'mroStatus']} >
          <Column selectionMode="multiple" headerStyle={{ width: '3rem' }}></Column>
          <Column field="documentName" header="Document Name" sortable ></Column>
          <Column field="version" header="Version" sortable ></Column>
          <Column field="manufacturer" header="Manufacturer" sortable ></Column>
          <Column field="model" header="Model" sortable ></Column>
          <Column field="releaseDate" header="Release Date" sortable ></Column>
          <Column field="uploadedDate" header="Uploaded Date" sortable ></Column>
          <Column field="mroStatus" header="MRO Status" sortable body={(rowData) => (
              <span className={`l-status l-status--${rowData.mroStatus}`}>
                {rowData.mroStatus}
              </span>
            )}>
          </Column>
          <Column body={actionBodyTemplate} headerStyle={{ width: '80px' }} bodyStyle={{ textAlign: 'center' }}></Column>
        </DataTable>
      </div>
    </section>
  );
};

export default Upload;


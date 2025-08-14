export const BookingService = {
  getBookingData() {
    return [
      {
        id: '1',
        documentName: 'Wiring Manual Diagram',
        version: '1.0',
        manufacturer: 'Airbus',
        model: 'A320',
        releaseDate: '07/02/2025',
        uploadedDate: '07/02/2025',
        mroStatus: 'uploaded'
      },
      {
        id: '2',
        documentName: 'Structural Repair',
        version: '2.0',
        manufacturer: 'Boeing',
        model: 'A320',
        releaseDate: '07/02/2025',
        uploadedDate: '07/02/2025',
        mroStatus: 'processed'
      },
      {
        id: '3',
        documentName: 'Service Bulletin',
        version: '1.0',
        manufacturer: 'Airbus',
        model: 'A320',
        releaseDate: '07/02/2025',
        uploadedDate: '07/02/2025',
        mroStatus: 'inprogress'
      },
      {
        id: '4',
        documentName: 'Wiring Diagram Manual',
        version: '1.0',
        manufacturer: 'Boeing',
        model: '8788',
        releaseDate: '07/02/2025',
        uploadedDate: '07/02/2025',
        mroStatus: 'processed'
      },
      {
        id: '5',
        documentName: 'Aircraft Maintenance',
        version: '1.0',
        manufacturer: 'Boeing',
        model: 'A320',
        releaseDate: '07/02/2025',
        uploadedDate: '07/02/2025',
        mroStatus: 'uploaded'
      },
      {
        id: '6',
        documentName: 'Wiring Manual Diagram',
        version: '1.0',
        manufacturer: 'Airbus',
        model: 'A320',
        releaseDate: '07/02/2025',
        uploadedDate: '07/02/2025',
        mroStatus: 'uploaded'
      },
      {
        id: '7',
        documentName: 'Aircraft Maintenance',
        version: '1.0',
        manufacturer: 'Airbus',
        model: 'A320',
        releaseDate: '07/02/2025',
        uploadedDate: '07/02/2025',
        mroStatus: 'inprogress'
      }
    ];
  },

  getBookingList() {
    return Promise.resolve(this.getBookingData().slice(0, 50));
  },
};


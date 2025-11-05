import React, { useState } from 'react';

export default function DoctorDashboard() {

  const [appointments, setAppointments] = useState([
    { id: 1, patient: 'Preethi', date: '2025-05-01', time: '09:00 AM', status: 'Confirmed' },
  ]);

  const [patients, setPatients] = useState([
    { id: 1, name: 'Preethi', age: 21, lastVisit: '2025-04-20' },
    { id: 2, name: 'Arun kumar', age: 42, lastVisit: '2025-04-18' },
    { id: 3, name: 'Pradeep', age: 25, lastVisit: '2025-04-15' },
  ]);

  const [noteForm, setNoteForm] = useState({ patientName: '', note: '' });
  const [search, setSearch] = useState('');
  const [newPatient, setNewPatient] = useState({ name: '', age: '', lastVisit: '' });

  const completeAppointment = (id) => {
    setAppointments(appointments.map(a =>
      a.id === id ? { ...a, status: 'Completed' } : a
    ));
  };

  const addNote = () => {
    if (!noteForm.patientName || !noteForm.note) {
      return alert('Fill in both patient name and note');
    }
    alert(`Note for ${noteForm.patientName}: ${noteForm.note}`);
    setNoteForm({ patientName: '', note: '' });
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value.toLowerCase());
  };

  const filteredAppointments = appointments.filter(appt =>
    appt.patient.toLowerCase().includes(search)
  );

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(search)
  );

  const addPatient = () => {
    if (!newPatient.name || !newPatient.age || !newPatient.lastVisit) {
      return alert('Please fill out all fields for the new patient.');
    }
    setPatients([...patients, { ...newPatient, id: patients.length + 1 }]);
    setNewPatient({ name: '', age: '', lastVisit: '' });
  };

  const removePatient = (id) => {
    setPatients(patients.filter(p => p.id !== id));
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      
      <aside className="w-1/4 bg-green-700 text-white p-6 space-y-6">
        <h2 className="text-2xl font-bold mb-6">Doctor Panel</h2>
        <p>📅 Today's Appts: {appointments.filter(a => a.date === '2025-05-01').length}</p>
        <p>👥 Total Patients: {patients.length}</p>
        <p>✓ Completed: {appointments.filter(a => a.status === 'Completed').length}</p>
      </aside>

      <main className="flex-1 p-8 overflow-auto">
        <h1 className="text-3xl font-bold text-green-700 mb-8">Your Dashboard</h1>

        
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search by Patient Name"
            value={search}
            onChange={handleSearchChange}
            className="w-full px-4 py-2 border rounded shadow"
          />
        </div>

        
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Today's Appointments</h2>
          <div className="space-y-4">
            {filteredAppointments.length === 0 ? (
              <p className="text-gray-600">No appointments for today.</p>
            ) : (
              filteredAppointments.map(appt => (
                <div
                  key={appt.id}
                  className="flex justify-between items-center bg-white p-4 rounded shadow"
                >
                  <div>
                    <p className="font-semibold">{appt.time} — {appt.patient}</p>
                    <p className="text-sm text-gray-500">Status: {appt.status}</p>
                  </div>
                  {appt.status !== 'Completed' && (
                    <button
                      onClick={() => completeAppointment(appt.id)}
                      className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
                    >
                      Mark Completed
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </section>

       
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Your Patients</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPatients.map(p => (
              <div key={p.id} className="bg-white p-4 rounded shadow">
                <h3 className="font-bold">{p.name}</h3>
                <p className="text-sm text-gray-600">Age: {p.age}</p>
                <p className="text-sm text-gray-500">Last Visit: {p.lastVisit}</p>
                <button
                  onClick={() => alert(`View history of ${p.name}`)}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 mt-4"
                >
                  View History
                </button>
                <button
                  onClick={() => removePatient(p.id)}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 mt-4"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </section>

      
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Add New Patient</h2>
          <div className="bg-white p-6 rounded shadow space-y-4 max-w-lg">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                value={newPatient.name}
                onChange={e => setNewPatient({ ...newPatient, name: e.target.value })}
                className="w-full border px-3 py-2 rounded"
                placeholder="Enter patient's name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
              <input
                type="number"
                value={newPatient.age}
                onChange={e => setNewPatient({ ...newPatient, age: e.target.value })}
                className="w-full border px-3 py-2 rounded"
                placeholder="Enter patient's age"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Last Visit</label>
              <input
                type="date"
                value={newPatient.lastVisit}
                onChange={e => setNewPatient({ ...newPatient, lastVisit: e.target.value })}
                className="w-full border px-3 py-2 rounded"
              />
            </div>
            <button
              onClick={addPatient}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
            >
              Add Patient
            </button>
          </div>
        </section>

        
        <section>
          <h2 className="text-2xl font-semibold mb-4">Add Medical Note</h2>
          <div className="bg-white p-6 rounded shadow space-y-4 max-w-lg">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Patient Name</label>
              <input
                type="text"
                value={noteForm.patientName}
                onChange={e => setNoteForm({ ...noteForm, patientName: e.target.value })}
                className="w-full border px-3 py-2 rounded"
                placeholder="e.g. name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Note</label>
              <textarea
                value={noteForm.note}
                onChange={e => setNoteForm({ ...noteForm, note: e.target.value })}
                className="w-full border px-3 py-2 rounded"
                placeholder="Enter your note here..."
                rows={4}
              />
            </div>
            <button
              onClick={addNote}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
            >
              Save Note
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

import React, { useState } from 'react';

export default function PatientDashboard() {

  const [appointments, setAppointments] = useState([
    { id: 1, date: '2025-05-01', time: '09:00 AM', doctor: 'Dr. Rajesh Kumar', status: 'Confirmed' },
    { id: 2, date: '2025-05-10', time: '11:30 AM', doctor: 'Dr. Priya', status: 'Pending' },
  ]);
  const [prescriptions] = useState([
    { id: 1, medication: 'Atorvastatin', dosage: '10mg once daily', date: '2025-04-20', },
    { id: 2, medication: 'Metformin', dosage: '500mg twice daily', date: '2025-04-15' },
  ]);
  const [reports] = useState([
    { id: 1, name: 'Blood Test Report', date: '2025-04-10', url: '#' },
    { id: 2, name: 'X-Ray Results', date: '2025-03-28', url: '#' },
  ]);

  const [newAppt, setNewAppt] = useState({ date: '', time: '', reason: '' });
  const [editAppt, setEditAppt] = useState(null);

  const requestAppointment = () => {
    if (newAppt.date && newAppt.time && newAppt.reason) {
      setAppointments([
        ...appointments,
        { id: appointments.length + 1, ...newAppt, doctor: 'TBD', status: 'Pending' },
      ]);
      setNewAppt({ date: '', time: '', reason: '' });
    } else {
      alert('Please fill in all fields to request an appointment.');
    }
  };

  const cancelAppointment = (id) => {
    setAppointments(appointments.filter((a) => a.id !== id));
  };

  const handleEditAppointment = (appt) => {
    setEditAppt(appt);
    setNewAppt({ date: appt.date, time: appt.time, reason: appt.reason });
  };

  const saveEditedAppointment = () => {
    setAppointments(appointments.map((appt) =>
      appt.id === editAppt.id ? { ...appt, ...newAppt } : appt
    ));
    setEditAppt(null);
    setNewAppt({ date: '', time: '', reason: '' });
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      <aside className="w-1/4 bg-yellow-700 text-white p-6 space-y-6">
        <h2 className="text-2xl font-bold mb-6">Patient Panel</h2>
        <p>📅 Upcoming Appts: {appointments.length}</p>
        <p>💊 Prescriptions: {prescriptions.length}</p>
        <p>📄 Reports: {reports.length}</p>
      </aside>

      <main className="flex-1 p-8 overflow-auto">
        <h1 className="text-3xl font-bold text-yellow-700 mb-8">Your Dashboard</h1>

     
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Upcoming Appointments</h2>
          <div className="space-y-4">
            {appointments.map((appt) => (
              <div
                key={appt.id}
                className="flex justify-between items-center bg-white p-4 rounded shadow"
              >
                <div>
                  <p className="font-semibold">{appt.date} @ {appt.time}</p>
                  <p className="text-gray-600">
                    With: {appt.doctor} — <span className="italic">{appt.reason || appt.status}</span>
                  </p>
                  <p className="text-sm text-gray-500">Status: {appt.status}</p>
                </div>
                <div className="flex space-x-2">
                  {appt.status !== 'Completed' && (
                    <button
                      onClick={() => handleEditAppointment(appt)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      Edit
                    </button>
                  )}
                  <button
                    onClick={() => cancelAppointment(appt.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ))}
            {appointments.length === 0 && (
              <p className="text-gray-600">No upcoming appointments.</p>
            )}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Request New Appointment</h2>
          <div className="bg-white p-6 rounded shadow space-y-4 max-w-md">
            <input
              type="date"
              value={newAppt.date}
              onChange={(e) => setNewAppt({ ...newAppt, date: e.target.value })}
              className="w-full border px-3 py-2 rounded"
            />
            <input
              type="time"
              value={newAppt.time}
              onChange={(e) => setNewAppt({ ...newAppt, time: e.target.value })}
              className="w-full border px-3 py-2 rounded"
            />
            <input
              type="text"
              placeholder="Reason for visit"
              value={newAppt.reason}
              onChange={(e) => setNewAppt({ ...newAppt, reason: e.target.value })}
              className="w-full border px-3 py-2 rounded"
            />
            {editAppt ? (
              <button
                onClick={saveEditedAppointment}
                className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700 transition"
              >
                Save Edited Appointment
              </button>
            ) : (
              <button
                onClick={requestAppointment}
                className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700 transition"
              >
                Submit Request
              </button>
            )}
          </div>
        </section>

    
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Prescriptions</h2>
          <div className="grid gap-4">
            {prescriptions.map((rx) => (
              <div key={rx.id} className="bg-white p-4 rounded shadow">
                <p className="font-semibold">{rx.medication}</p>
                <p className="text-gray-600">{rx.dosage}</p>
                <p className="text-sm text-gray-500">Prescribed on: {rx.date}</p>
              </div>
            ))}
          </div>
        </section>

      
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Medical Reports</h2>
          <div className="grid gap-4">
            {reports.map((rep) => (
              <a
                key={rep.id}
                href={rep.url}
                className="flex justify-between items-center bg-white p-4 rounded shadow hover:bg-gray-50 transition"
              >
                <div>
                  <p className="font-semibold">{rep.name}</p>
                  <p className="text-sm text-gray-500">Date: {rep.date}</p>
                </div>
                <span className="text-blue-600 hover:underline">View</span>
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

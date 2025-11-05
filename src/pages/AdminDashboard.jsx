import { useState } from 'react';

export default function AdminDashboard() {
  const [doctors, setDoctors] = useState([
    { id: 1, name: 'Dr. Rajesh Kumar', specialization: 'Cardiologist' },
    { id: 2, name: 'Dr. Priya', specialization: 'Neurologist' },
    { id: 3, name: 'Dr. Arjun Raj', specialization: 'Orthopedic Surgeon' },
    { id: 4, name: 'Dr. Prem Kumar', specialization: 'Dermatologist' },
    { id: 5, name: 'Dr. Aishwarya', specialization: 'Pediatrician' },
    { id: 6, name: 'Dr. Vikram R', specialization: 'General Surgeon' },
    { id: 7, name: 'Dr. Rithika S', specialization: 'Gynecologist' },
    { id: 8, name: 'Dr. Raghavan M', specialization: 'Psychiatrist' },
]);


  const [patients, setPatients] = useState([
    { id: 1, name: 'Preethi', age: 21 },
    { id: 2, name: 'Pradeep ', age: 25 },
  ]);

  const [newDoctor, setNewDoctor] = useState({ name: '', specialization: '' });
  const [newPatient, setNewPatient] = useState({ name: '', age: '' });
  
  const [doctorError, setDoctorError] = useState('');
  const [patientError, setPatientError] = useState('');

  const addDoctor = () => {
    if (!newDoctor.name || !newDoctor.specialization) {
      setDoctorError('Both name and specialization are required');
      return;
    }
    setDoctorError('');
    setDoctors([...doctors, { id: doctors.length + 1, ...newDoctor }]);
    setNewDoctor({ name: '', specialization: '' });
  };

  const addPatient = () => {
    if (!newPatient.name || !newPatient.age) {
      setPatientError('Both name and age are required');
      return;
    }
    setPatientError('');
    setPatients([...patients, { id: patients.length + 1, ...newPatient }]);
    setNewPatient({ name: '', age: '' });
  };

  const removeDoctor = (id) => {
    setDoctors(doctors.filter(doc => doc.id !== id));
  };

  const removePatient = (id) => {
    setPatients(patients.filter(pat => pat.id !== id));
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      <div className="w-1/4 bg-blue-800 text-white p-6 space-y-6 shadow-lg">
        <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>
        <div className="space-y-4">
          <p>👨‍⚕️ Doctors: {doctors.length}</p>
          <p>🧑‍🤝‍🧑 Patients: {patients.length}</p>
        </div>
      </div>


      <div className="flex-1 p-8 overflow-auto bg-gray-50">
        <h1 className="text-3xl font-bold mb-8 text-blue-700">Manage Hospital</h1>

       
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Doctors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {doctors.map((doc) => (
              <div
                key={doc.id}
                className="p-4 bg-white rounded shadow-md transition-transform transform hover:scale-105 duration-300"
              >
                <div>
                  <h3 className="font-bold">{doc.name}</h3>
                  <p className="text-sm text-gray-500">{doc.specialization}</p>
                </div>
                <button
                  onClick={() => removeDoctor(doc.id)}
                  className="text-red-500 hover:text-red-700 mt-2"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          
          <div className="mt-6 p-4 bg-white rounded shadow-md">
            <h3 className="font-semibold mb-4">Add New Doctor</h3>
            <input
              type="text"
              placeholder="Name"
              value={newDoctor.name}
              onChange={(e) => setNewDoctor({ ...newDoctor, name: e.target.value })}
              className="border px-4 py-2 mr-2 rounded mb-2 w-full md:w-auto"
            />
            <input
              type="text"
              placeholder="Specialization"
              value={newDoctor.specialization}
              onChange={(e) => setNewDoctor({ ...newDoctor, specialization: e.target.value })}
              className="border px-4 py-2 mr-2 rounded mb-2 w-full md:w-auto"
            />
            {doctorError && <p className="text-red-500 text-sm mt-2">{doctorError}</p>}
            <button
              onClick={addDoctor}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 mt-4"
            >
              Add Doctor
            </button>
          </div>
        </section>

        
        <section>
          <h2 className="text-2xl font-semibold mb-4">Patients</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {patients.map((pat) => (
              <div
                key={pat.id}
                className="p-4 bg-white rounded shadow-md transition-transform transform hover:scale-105 duration-300"
              >
                <div>
                  <h3 className="font-bold">{pat.name}</h3>
                  <p className="text-sm text-gray-500">Age: {pat.age}</p>
                </div>
                <button
                  onClick={() => removePatient(pat.id)}
                  className="text-red-500 hover:text-red-700 mt-2"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

      
          <div className="mt-6 p-4 bg-white rounded shadow-md">
            <h3 className="font-semibold mb-4">Add New Patient</h3>
            <input
              type="text"
              placeholder="Name"
              value={newPatient.name}
              onChange={(e) => setNewPatient({ ...newPatient, name: e.target.value })}
              className="border px-4 py-2 mr-2 rounded mb-2 w-full md:w-auto"
            />
            <input
              type="number"
              placeholder="Age"
              value={newPatient.age}
              onChange={(e) => setNewPatient({ ...newPatient, age: e.target.value })}
              className="border px-4 py-2 mr-2 rounded mb-2 w-full md:w-auto"
            />
            {patientError && <p className="text-red-500 text-sm mt-2">{patientError}</p>}
            <button
              onClick={addPatient}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 mt-4"
            >
              Add Patient
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

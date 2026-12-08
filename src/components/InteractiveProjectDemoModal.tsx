import React, { useState } from 'react';
import { 
  X, CheckCircle, Calendar, Clock, User, Shield, 
  ShoppingCart, Plus, Minus, Trash2, ArrowRight,
  TrendingUp, Database, FileSpreadsheet, RefreshCw,
  Search, Check, Sparkles, AlertCircle
} from 'lucide-react';
import { Project } from '../types/portfolio';

interface InteractiveProjectDemoModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenSpecsModal?: () => void;
}

export const InteractiveProjectDemoModal: React.FC<InteractiveProjectDemoModalProps> = ({
  project,
  onClose,
  onOpenSpecsModal
}) => {
  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#000000]/75 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-5xl bg-[#EFEDE6] dark:bg-[#111111] text-[#000000] dark:text-[#EFEDE6] border-2 border-[#000000] dark:border-[#333333] rounded-xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.4),8px_8px_0px_0px_#000000] dark:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),8px_8px_0px_0px_#CD0000] flex flex-col max-h-[92vh] overflow-hidden transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#000000] dark:bg-[#0A0A0A] text-[#EFEDE6] border-b-2 border-[#000000] dark:border-[#262626] shrink-0">
          <div className="flex items-center gap-3">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CD0000] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#CD0000]"></span>
            </span>
            <div>
              <div className="text-[10px] font-mono font-bold tracking-wider text-[#CD0000] uppercase">
                Interactive Live Demo Environment
              </div>
              <h3 className="text-sm sm:text-base font-black tracking-wide uppercase text-[#EFEDE6]">
                {project.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onOpenSpecsModal && (
              <button
                onClick={() => {
                  onClose();
                  onOpenSpecsModal();
                }}
                className="hidden sm:inline-flex px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider text-[#EFEDE6] bg-[#000000] dark:bg-[#1A1A1A] border border-[#EFEDE6]/40 hover:border-[#EFEDE6] transition-colors"
              >
                Case Study Specs
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 border border-[#EFEDE6]/30 hover:border-[#EFEDE6] text-[#EFEDE6] hover:bg-[#CD0000] transition-colors cursor-pointer rounded"
              aria-label="Close demo modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body Container with Custom Interactive Demo Components */}
        <div className="overflow-y-auto p-4 sm:p-6 flex-1 bg-[#EFEDE6] dark:bg-[#111111]">
          {project.demoType === 'doctor-booking' && <DoctorBookingSimulator />}
          {project.demoType === 'ecommerce' && <EcommerceSimulator />}
          {project.demoType === 'bi-dashboard' && <BIDashboardSimulator />}
          {project.demoType === 'sales-analytics' && <SalesAnalyticsSimulator />}
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 bg-[#EFEDE6] dark:bg-[#0A0A0A] border-t-2 border-[#000000] dark:border-[#262626] flex flex-wrap items-center justify-between gap-3 text-xs font-mono font-bold shrink-0">
          <div className="flex items-center gap-2 text-[#000000]/70 dark:text-[#EFEDE6]/70">
            <span className="inline-block w-2 h-2 rounded-full bg-[#CD0000]"></span>
            <span>Client State: Active Memory &amp; Real React Event Handlers</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#000000] dark:text-[#EFEDE6] underline hover:text-[#CD0000] dark:hover:text-[#CD0000] transition-colors"
            >
              Inspect Source on GitHub →
            </a>
            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-[#000000] dark:bg-[#1A1A1A] text-[#EFEDE6] uppercase hover:bg-[#CD0000] dark:hover:bg-[#CD0000] transition-colors rounded text-xs border border-transparent dark:border-[#333333] cursor-pointer"
            >
              Close Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   1. DOCTOR APPOINTMENT BOOKING SIMULATOR
   ========================================================================= */
const DoctorBookingSimulator: React.FC = () => {
  const [activeRole, setActiveRole] = useState<'patient' | 'doctor' | 'admin'>('patient');
  const [selectedSpecialty, setSelectedSpecialty] = useState('Cardiology');
  const [selectedDoctorId, setSelectedDoctorId] = useState('doc-1');
  const [selectedSlot, setSelectedSlot] = useState('10:30 AM');
  const [patientName, setPatientName] = useState('Sarah Jenkins');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [lastBookingId, setLastBookingId] = useState('');

  const doctors = [
    {
      id: 'doc-1',
      name: 'Dr. Sarah Chen, MD',
      specialty: 'Cardiology',
      experience: '12 Years Exp.',
      rating: '4.9 ★',
      fee: '$120',
      availability: ['09:00 AM', '10:30 AM', '02:00 PM', '04:15 PM']
    },
    {
      id: 'doc-2',
      name: 'Dr. Marcus Vance, MD',
      specialty: 'Neurology',
      experience: '15 Years Exp.',
      rating: '4.95 ★',
      fee: '$150',
      availability: ['11:00 AM', '01:30 PM', '03:45 PM']
    },
    {
      id: 'doc-3',
      name: 'Dr. Elena Rostova, MD',
      specialty: 'General Medicine',
      experience: '9 Years Exp.',
      rating: '4.8 ★',
      fee: '$90',
      availability: ['09:30 AM', '11:15 AM', '02:30 PM', '05:00 PM']
    }
  ];

  const [appointments, setAppointments] = useState([
    {
      id: 'APT-1042',
      patient: 'Michael Scott',
      doctor: 'Dr. Sarah Chen, MD',
      time: 'Today · 09:00 AM',
      specialty: 'Cardiology',
      status: 'In Consultation'
    },
    {
      id: 'APT-1043',
      patient: 'David Wallace',
      doctor: 'Dr. Marcus Vance, MD',
      time: 'Today · 11:00 AM',
      specialty: 'Neurology',
      status: 'Confirmed'
    }
  ]);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) return;

    const doc = doctors.find(d => d.id === selectedDoctorId) || doctors[0];
    const newId = `APT-${Math.floor(1000 + Math.random() * 9000)}`;

    const newAppointment = {
      id: newId,
      patient: patientName,
      doctor: doc.name,
      time: `Tomorrow · ${selectedSlot}`,
      specialty: doc.specialty,
      status: 'Confirmed'
    };

    setAppointments([newAppointment, ...appointments]);
    setLastBookingId(newId);
    setBookingSuccess(true);
  };

  const handleCancelAppointment = (id: string) => {
    setAppointments(appointments.filter(a => a.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Role Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-[#FFFFFF] dark:bg-[#141414] border border-[#000000] dark:border-[#2A2A2A] rounded-lg">
        <div className="text-xs font-mono font-bold text-[#000000] dark:text-[#EFEDE6] uppercase">
          Simulated Portal Role:
        </div>
        <div className="flex gap-2">
          {(['patient', 'doctor', 'admin'] as const).map(role => (
            <button
              key={role}
              onClick={() => setActiveRole(role)}
              className={`px-3 py-1.5 text-xs font-mono font-bold uppercase transition-all rounded cursor-pointer ${
                activeRole === role
                  ? 'bg-[#CD0000] text-[#EFEDE6] shadow-[2px_2px_0px_0px_#000000] dark:shadow-[2px_2px_0px_0px_#EFEDE6]'
                  : 'bg-[#EFEDE6] dark:bg-[#1E1E1E] text-[#000000] dark:text-[#EFEDE6] hover:bg-[#000000] hover:text-[#EFEDE6]'
              }`}
            >
              {role === 'patient' && '👤 Patient View'}
              {role === 'doctor' && '🩺 Physician Panel'}
              {role === 'admin' && '🛡️ Admin Console'}
            </button>
          ))}
        </div>
      </div>

      {/* Role 1: PATIENT BOOKING WIZARD */}
      {activeRole === 'patient' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-[#FFFFFF] dark:bg-[#141414] border-2 border-[#000000] dark:border-[#2A2A2A] p-5 rounded-lg shadow-[4px_4px_0px_0px_#000000] dark:shadow-[4px_4px_0px_0px_#CD0000]">
            <h4 className="text-sm font-mono font-black uppercase text-[#000000] dark:text-[#EFEDE6] border-b border-[#000000]/20 dark:border-[#2A2A2A] pb-2 mb-4 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#CD0000]" />
              <span>Step 1: Choose Clinic Service &amp; Doctor</span>
            </h4>

            {bookingSuccess ? (
              <div className="p-6 bg-[#EFEDE6] dark:bg-[#1A1A1A] border-2 border-[#000000] dark:border-[#333333] rounded text-center space-y-3">
                <CheckCircle className="w-12 h-12 text-[#CD0000] mx-auto animate-bounce" />
                <h5 className="text-base font-black uppercase text-[#000000] dark:text-[#EFEDE6]">
                  Appointment Successfully Confirmed!
                </h5>
                <p className="text-xs font-mono text-[#000000]/80 dark:text-[#EFEDE6]/80">
                  Confirmation Ticket: <strong className="text-[#CD0000] font-black">{lastBookingId}</strong>
                </p>
                <p className="text-xs text-[#000000]/70 dark:text-[#EFEDE6]/70 font-medium">
                  Assigned to {doctors.find(d => d.id === selectedDoctorId)?.name} for tomorrow at {selectedSlot}.
                </p>
                <button
                  onClick={() => setBookingSuccess(false)}
                  className="mt-3 px-4 py-2 bg-[#000000] dark:bg-[#CD0000] text-[#EFEDE6] font-mono text-xs font-bold uppercase hover:bg-[#CD0000] dark:hover:bg-[#EFEDE6] dark:hover:text-[#000000] transition-colors rounded cursor-pointer"
                >
                  Book Another Appointment
                </button>
              </div>
            ) : (
              <form onSubmit={handleBook} className="space-y-4">
                {/* Specialty Selection */}
                <div>
                  <label className="block text-[11px] font-mono font-bold text-[#000000]/70 dark:text-[#EFEDE6]/70 uppercase mb-1">
                    Select Medical Specialty
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Cardiology', 'Neurology', 'General Medicine'].map((spec) => (
                      <button
                        type="button"
                        key={spec}
                        onClick={() => {
                          setSelectedSpecialty(spec);
                          const matchingDoc = doctors.find(d => d.specialty === spec);
                          if (matchingDoc) setSelectedDoctorId(matchingDoc.id);
                        }}
                        className={`p-2 text-xs font-mono font-bold border rounded transition-all text-left cursor-pointer ${
                          selectedSpecialty === spec
                            ? 'bg-[#000000] dark:bg-[#CD0000] text-[#EFEDE6] border-[#000000] dark:border-[#CD0000]'
                            : 'bg-[#EFEDE6] dark:bg-[#1A1A1A] text-[#000000] dark:text-[#EFEDE6] border-[#000000]/20 dark:border-[#333333] hover:border-[#000000] dark:hover:border-[#CD0000]'
                        }`}
                      >
                        {spec}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Doctor Selection */}
                <div>
                  <label className="block text-[11px] font-mono font-bold text-[#000000]/70 dark:text-[#EFEDE6]/70 uppercase mb-1">
                    Select Available Physician
                  </label>
                  <div className="space-y-2">
                    {doctors
                      .filter(d => d.specialty === selectedSpecialty)
                      .map((doc) => (
                        <div
                          key={doc.id}
                          onClick={() => setSelectedDoctorId(doc.id)}
                          className={`p-3 border rounded cursor-pointer transition-all flex items-center justify-between ${
                            selectedDoctorId === doc.id
                              ? 'border-[#CD0000] bg-[#EFEDE6] dark:bg-[#1E1E1E] shadow-[2px_2px_0px_0px_#CD0000]'
                              : 'border-[#000000]/20 dark:border-[#2A2A2A] bg-[#FFFFFF] dark:bg-[#141414] hover:border-[#000000] dark:hover:border-[#CD0000]'
                          }`}
                        >
                          <div>
                            <div className="text-xs font-black text-[#000000] dark:text-[#EFEDE6] uppercase">{doc.name}</div>
                            <div className="text-[10px] font-mono text-[#000000]/60 dark:text-[#EFEDE6]/60">
                              {doc.experience} · Consultation {doc.fee}
                            </div>
                          </div>
                          <span className="text-xs font-mono font-bold text-[#CD0000]">{doc.rating}</span>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Time Slot */}
                <div>
                  <label className="block text-[11px] font-mono font-bold text-[#000000]/70 dark:text-[#EFEDE6]/70 uppercase mb-1">
                    Available Time Slot
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {doctors
                      .find(d => d.id === selectedDoctorId)
                      ?.availability.map((slot) => (
                        <button
                          type="button"
                          key={slot}
                          onClick={() => setSelectedSlot(slot)}
                          className={`py-1.5 px-2 text-[11px] font-mono font-bold border rounded text-center transition-all cursor-pointer ${
                            selectedSlot === slot
                              ? 'bg-[#CD0000] text-[#EFEDE6] border-[#CD0000]'
                              : 'bg-[#EFEDE6] dark:bg-[#1A1A1A] text-[#000000] dark:text-[#EFEDE6] border-[#000000]/20 dark:border-[#333333] hover:border-[#000000] dark:hover:border-[#CD0000]'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                  </div>
                </div>

                {/* Patient Information Input */}
                <div>
                  <label className="block text-[11px] font-mono font-bold text-[#000000]/70 dark:text-[#EFEDE6]/70 uppercase mb-1">
                    Patient Name
                  </label>
                  <input
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    required
                    placeholder="e.g. John Doe"
                    className="w-full px-3 py-2 bg-[#EFEDE6] dark:bg-[#1A1A1A] border border-[#000000] dark:border-[#333333] rounded text-xs font-mono font-bold text-[#000000] dark:text-[#EFEDE6] focus:outline-none focus:ring-1 focus:ring-[#CD0000]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#CD0000] text-[#EFEDE6] font-mono text-xs font-black uppercase tracking-wider hover:bg-[#000000] dark:hover:bg-[#EFEDE6] dark:hover:text-[#000000] transition-colors rounded shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Confirm Appointment Reservation</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Live Bookings Queue */}
          <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#141414] border-2 border-[#000000] dark:border-[#2A2A2A] p-5 rounded-lg shadow-[4px_4px_0px_0px_#000000] dark:shadow-[4px_4px_0px_0px_#CD0000] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-[#000000]/20 dark:border-[#2A2A2A] pb-2 mb-3">
                <h4 className="text-xs font-mono font-black uppercase text-[#000000] dark:text-[#EFEDE6] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#CD0000]" />
                  <span>Active Clinic Queue ({appointments.length})</span>
                </h4>
                <span className="text-[10px] font-mono font-bold text-[#CD0000] bg-[#CD0000]/10 px-2 py-0.5 rounded">
                  Live Sync
                </span>
              </div>

              <div className="space-y-2.5">
                {appointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="p-3 bg-[#EFEDE6] dark:bg-[#1A1A1A] border border-[#000000]/20 dark:border-[#2E2E2E] rounded relative group"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold">
                      <span className="text-[#CD0000]">{apt.id}</span>
                      <span className="text-[#000000]/60 dark:text-[#EFEDE6]/60">{apt.time}</span>
                    </div>
                    <div className="text-xs font-bold text-[#000000] dark:text-[#EFEDE6] mt-1">{apt.patient}</div>
                    <div className="text-[10px] font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 flex items-center justify-between mt-1">
                      <span>{apt.doctor}</span>
                      <span className="font-bold text-[#000000] dark:text-[#EFEDE6]">{apt.status}</span>
                    </div>

                    <button
                      onClick={() => handleCancelAppointment(apt.id)}
                      className="mt-2 text-[10px] font-mono text-[#CD0000] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Cancel Reservation</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#000000]/15 dark:border-[#2A2A2A] text-[11px] font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70">
              💡 <strong>Simulated Feature</strong>: State mutations simulate real React state, token generation, and multi-tier booking confirmation.
            </div>
          </div>
        </div>
      )}

      {/* Role 2: DOCTOR PANEL */}
      {activeRole === 'doctor' && (
        <div className="bg-[#FFFFFF] dark:bg-[#141414] border-2 border-[#000000] dark:border-[#2A2A2A] p-6 rounded-lg shadow-[4px_4px_0px_0px_#000000] dark:shadow-[4px_4px_0px_0px_#CD0000] space-y-4">
          <div className="flex items-center justify-between border-b border-[#000000]/20 dark:border-[#2A2A2A] pb-3">
            <div>
              <h4 className="text-base font-black uppercase text-[#000000] dark:text-[#EFEDE6]">
                Physician Daily Schedule &amp; Patient Check-In
              </h4>
              <p className="text-xs font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70">
                Dr. Sarah Chen, MD · Cardiology Department
              </p>
            </div>
            <div className="text-xs font-mono font-bold bg-[#EFEDE6] dark:bg-[#1A1A1A] border border-[#000000] dark:border-[#333333] text-[#000000] dark:text-[#EFEDE6] px-3 py-1.5 rounded">
              3 Confirmed Sessions
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b-2 border-[#000000] dark:border-[#333333] bg-[#EFEDE6] dark:bg-[#1A1A1A] text-[#000000] dark:text-[#EFEDE6]">
                  <th className="p-2.5 uppercase">Token</th>
                  <th className="p-2.5 uppercase">Patient</th>
                  <th className="p-2.5 uppercase">Scheduled Slot</th>
                  <th className="p-2.5 uppercase">Clinical Notes</th>
                  <th className="p-2.5 uppercase text-right">Status Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#000000]/10 dark:divide-[#2E2E2E]">
                {appointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-[#EFEDE6]/50 dark:hover:bg-[#1A1A1A]/50">
                    <td className="p-2.5 font-bold text-[#CD0000]">{apt.id}</td>
                    <td className="p-2.5 font-bold text-[#000000] dark:text-[#EFEDE6]">{apt.patient}</td>
                    <td className="p-2.5 text-[#000000]/80 dark:text-[#EFEDE6]/80">{apt.time}</td>
                    <td className="p-2.5 text-[#000000]/70 dark:text-[#EFEDE6]/70">Routine checkup &amp; ECG review</td>
                    <td className="p-2.5 text-right">
                      <span className="inline-block px-2 py-0.5 bg-[#000000] dark:bg-[#2A2A2A] text-[#EFEDE6] text-[10px] font-bold rounded">
                        {apt.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Role 3: ADMIN CONSOLE */}
      {activeRole === 'admin' && (
        <div className="bg-[#FFFFFF] dark:bg-[#141414] border-2 border-[#000000] dark:border-[#2A2A2A] p-6 rounded-lg shadow-[4px_4px_0px_0px_#000000] dark:shadow-[4px_4px_0px_0px_#CD0000] space-y-5">
          <div className="flex items-center justify-between border-b border-[#000000]/20 dark:border-[#2A2A2A] pb-3">
            <h4 className="text-base font-black uppercase text-[#000000] dark:text-[#EFEDE6] flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#CD0000]" />
              <span>Clinic System Operations &amp; Audit Logs</span>
            </h4>
            <span className="text-xs font-mono font-bold text-[#CD0000] bg-[#CD0000]/10 px-2.5 py-1 rounded">
              System Health 100%
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Total Appts Today', val: '24' },
              { label: 'Active Physicians', val: '6' },
              { label: 'Slot Utilization', val: '94%' },
              { label: 'Avg Wait Time', val: '4.2 Min' },
            ].map((stat, i) => (
              <div key={i} className="p-3 bg-[#EFEDE6] dark:bg-[#1A1A1A] border border-[#000000] dark:border-[#333333] rounded">
                <div className="text-[10px] font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 uppercase">{stat.label}</div>
                <div className="text-xl font-black text-[#000000] dark:text-[#EFEDE6] mt-1">{stat.val}</div>
              </div>
            ))}
          </div>

          <div className="p-3 bg-[#EFEDE6] dark:bg-[#1A1A1A] border border-[#000000] dark:border-[#333333] rounded text-xs font-mono text-[#000000]/80 dark:text-[#EFEDE6]/80">
            <strong>Security &amp; RBAC Architecture:</strong> Express.js middleware verifies JWT authentication headers with role claims (<code className="text-[#CD0000]">role: 'admin' | 'doctor' | 'patient'</code>) before granting controller access.
          </div>
        </div>
      )}
    </div>
  );
};

/* =========================================================================
   2. MODERN E-COMMERCE SIMULATOR
   ========================================================================= */
const EcommerceSimulator: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [cart, setCart] = useState<{ id: string; name: string; price: number; count: number }[]>([
    { id: 'item-1', name: 'Keychron K2 Mechanical Keyboard', price: 119, count: 1 }
  ]);
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoStatus, setPromoStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  const products = [
    {
      id: 'item-1',
      name: 'Keychron K2 Mechanical Keyboard',
      category: 'tech',
      price: 119,
      badge: 'Bestseller',
      spec: 'Cherry MX Switches · RGB Backlit'
    },
    {
      id: 'item-2',
      name: 'Anodized Aluminum Laptop Stand',
      category: 'ergonomics',
      price: 49,
      badge: 'Ergonomic',
      spec: 'CNC Milled · Heat Dissipation'
    },
    {
      id: 'item-3',
      name: 'Precision Wireless Studio Mouse',
      category: 'tech',
      price: 79,
      badge: '4000 DPI',
      spec: 'Silent Switches · Multi-Device BT'
    },
    {
      id: 'item-4',
      name: 'Desk Pad Waterproof Microfiber',
      category: 'essentials',
      price: 35,
      badge: 'Premium',
      spec: '900x400mm · Anti-Fray Stitched'
    }
  ];

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const addToCart = (prod: typeof products[0]) => {
    const existing = cart.find(item => item.id === prod.id);
    if (existing) {
      setCart(cart.map(item => item.id === prod.id ? { ...item, count: item.count + 1 } : item));
    } else {
      setCart([...cart, { id: prod.id, name: prod.name, price: prod.price, count: 1 }]);
    }
  };

  const updateCount = (id: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const next = item.count + delta;
        return next > 0 ? { ...item, count: next } : null;
      }
      return item;
    }).filter(Boolean) as any);
  };

  const applyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'ZUBAIR10') {
      setDiscountPercent(10);
      setPromoStatus({ type: 'success', message: '10% demo discount applied!' });
    } else {
      setPromoStatus({ type: 'error', message: 'Invalid code. Use "ZUBAIR10" for 10% demo discount.' });
    }
  };

  const subtotal = cart.reduce((acc, curr) => acc + (curr.price * curr.count), 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  const grandTotal = Math.max(0, subtotal - discountAmount);
  const totalItemCount = cart.reduce((acc, curr) => acc + curr.count, 0);

  return (
    <div className="space-y-6">
      {/* Top Shop Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-[#FFFFFF] dark:bg-[#141414] border-2 border-[#000000] dark:border-[#2A2A2A] rounded-lg shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000]">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: 'All Items' },
            { id: 'tech', label: 'Tech & Input' },
            { id: 'ergonomics', label: 'Ergonomics' },
            { id: 'essentials', label: 'Desk Essentials' },
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 text-xs font-mono font-bold uppercase transition-all rounded cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#CD0000] text-[#EFEDE6]'
                  : 'bg-[#EFEDE6] dark:bg-[#1E1E1E] text-[#000000] dark:text-[#EFEDE6] hover:bg-[#000000] hover:text-[#EFEDE6]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Cart Drawer Trigger */}
        <button
          onClick={() => setIsCartDrawerOpen(!isCartDrawerOpen)}
          className="px-3.5 py-1.5 bg-[#000000] dark:bg-[#1A1A1A] text-[#EFEDE6] font-mono text-xs font-bold uppercase rounded flex items-center gap-2 hover:bg-[#CD0000] transition-colors cursor-pointer border border-transparent dark:border-[#333333]"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>Cart ({totalItemCount})</span>
          <span className="font-mono text-[#EFEDE6] bg-[#CD0000] px-1.5 py-0.5 rounded text-[10px]">
            ${grandTotal.toFixed(0)}
          </span>
        </button>
      </div>

      {orderPlaced ? (
        <div className="p-8 bg-[#FFFFFF] dark:bg-[#141414] border-2 border-[#000000] dark:border-[#2A2A2A] rounded-lg shadow-[4px_4px_0px_0px_#000000] dark:shadow-[4px_4px_0px_0px_#CD0000] text-center space-y-4">
          <CheckCircle className="w-14 h-14 text-[#CD0000] mx-auto animate-bounce" />
          <h4 className="text-xl font-black uppercase text-[#000000] dark:text-[#EFEDE6]">
            Order Checkout Simulated Successfully!
          </h4>
          <p className="text-xs font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 max-w-md mx-auto">
            Order #EC-{Math.floor(100000 + Math.random() * 900000)} generated. Client state updated with instantaneous zero-reload reactivity.
          </p>
          <button
            onClick={() => {
              setOrderPlaced(false);
              setCart([]);
            }}
            className="px-5 py-2 bg-[#CD0000] text-[#EFEDE6] font-mono text-xs font-black uppercase tracking-wider rounded cursor-pointer hover:bg-[#000000] dark:hover:bg-[#EFEDE6] dark:hover:text-[#000000] transition-colors"
          >
            Reset Storefront Demo
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Product Catalog Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredProducts.map(prod => (
              <div 
                key={prod.id}
                className="bg-[#FFFFFF] dark:bg-[#141414] border-2 border-[#000000] dark:border-[#2A2A2A] p-4 rounded-lg shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase text-[#000000]/60 dark:text-[#EFEDE6]/60 mb-2">
                    <span className="bg-[#EFEDE6] dark:bg-[#1E1E1E] px-2 py-0.5 border border-[#000000]/20 dark:border-[#333333] rounded font-bold text-[#000000] dark:text-[#EFEDE6]">
                      {prod.category}
                    </span>
                    <span className="text-[#CD0000] font-black">{prod.badge}</span>
                  </div>
                  <h5 className="text-sm font-black text-[#000000] dark:text-[#EFEDE6] uppercase tracking-tight">
                    {prod.name}
                  </h5>
                  <p className="text-[11px] font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 mt-1">
                    {prod.spec}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#000000]/10 dark:border-[#2A2A2A] flex items-center justify-between">
                  <span className="text-base font-black text-[#000000] dark:text-[#EFEDE6] font-mono">
                    ${prod.price}
                  </span>
                  <button
                    onClick={() => addToCart(prod)}
                    className="px-3 py-1.5 bg-[#000000] dark:bg-[#222222] text-[#EFEDE6] font-mono text-xs font-bold uppercase rounded hover:bg-[#CD0000] transition-colors flex items-center gap-1.5 cursor-pointer border border-transparent dark:border-[#333333]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart & Checkout Panel */}
          <div className="lg:col-span-4 bg-[#FFFFFF] dark:bg-[#141414] border-2 border-[#000000] dark:border-[#2A2A2A] p-5 rounded-lg shadow-[4px_4px_0px_0px_#000000] dark:shadow-[4px_4px_0px_0px_#CD0000] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-[#000000]/20 dark:border-[#2A2A2A] pb-2 mb-3">
                <h4 className="text-xs font-mono font-black uppercase text-[#000000] dark:text-[#EFEDE6] flex items-center gap-1.5">
                  <ShoppingCart className="w-4 h-4 text-[#CD0000]" />
                  <span>Order Summary</span>
                </h4>
                <span className="text-xs font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 font-bold">
                  {cart.length} item kinds
                </span>
              </div>

              {cart.length === 0 ? (
                <div className="py-8 text-center text-xs font-mono text-[#000000]/60 dark:text-[#EFEDE6]/60">
                  Cart is currently empty. Click "Add to Cart" to test.
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                  {cart.map(item => (
                    <div key={item.id} className="p-2.5 bg-[#EFEDE6] dark:bg-[#1E1E1E] border border-[#000000]/20 dark:border-[#333333] rounded text-xs font-mono flex items-center justify-between">
                      <div className="truncate pr-2">
                        <div className="font-bold text-[#000000] dark:text-[#EFEDE6] truncate">{item.name}</div>
                        <div className="text-[10px] text-[#000000]/70 dark:text-[#EFEDE6]/70">${item.price} each</div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => updateCount(item.id, -1)}
                          className="p-1 bg-[#FFFFFF] dark:bg-[#2A2A2A] border border-[#000000]/30 dark:border-[#444444] rounded hover:bg-[#CD0000] hover:text-[#EFEDE6] cursor-pointer"
                        >
                          <Minus className="w-3 h-3 text-[#000000] dark:text-[#EFEDE6]" />
                        </button>
                        <span className="font-bold px-1.5 text-[#000000] dark:text-[#EFEDE6]">{item.count}</span>
                        <button
                          onClick={() => updateCount(item.id, 1)}
                          className="p-1 bg-[#FFFFFF] dark:bg-[#2A2A2A] border border-[#000000]/30 dark:border-[#444444] rounded hover:bg-[#000000] hover:text-[#EFEDE6] cursor-pointer"
                        >
                          <Plus className="w-3 h-3 text-[#000000] dark:text-[#EFEDE6]" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Promo Code Input */}
              <form onSubmit={applyPromo} className="mt-4 pt-3 border-t border-[#000000]/15 dark:border-[#2A2A2A] flex flex-col gap-1.5">
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    placeholder="Coupon (ZUBAIR10)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1 px-2.5 py-1.5 bg-[#EFEDE6] dark:bg-[#1A1A1A] border border-[#000000] dark:border-[#333333] text-[#000000] dark:text-[#EFEDE6] rounded text-xs font-mono uppercase focus:outline-none focus:ring-1 focus:ring-[#CD0000]"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 bg-[#000000] dark:bg-[#222222] text-[#EFEDE6] font-mono text-xs font-bold uppercase rounded hover:bg-[#CD0000] transition-colors cursor-pointer border border-transparent dark:border-[#333333]"
                  >
                    Apply
                  </button>
                </div>
                {promoStatus && (
                  <p className={`text-[11px] font-mono font-bold mt-1 ${promoStatus.type === 'success' ? 'text-emerald-600 dark:text-emerald-400' : 'text-[#CD0000]'}`}>
                    {promoStatus.message}
                  </p>
                )}
              </form>
            </div>

            <div className="mt-4 pt-3 border-t-2 border-[#000000] dark:border-[#2A2A2A] space-y-1.5">
              <div className="flex justify-between text-xs font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between text-xs font-mono text-[#CD0000] font-bold">
                  <span>Demo Promo (-{discountPercent}%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-xs font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70">
                <span>Shipping</span>
                <span className="text-[#000000] dark:text-[#EFEDE6] font-bold">FREE (Demo)</span>
              </div>
              <div className="flex justify-between text-sm font-mono font-black text-[#000000] dark:text-[#EFEDE6] pt-1 border-t border-[#000000]/20 dark:border-[#2A2A2A]">
                <span>Total</span>
                <span className="text-[#CD0000]">${grandTotal.toFixed(2)}</span>
              </div>

              <button
                disabled={cart.length === 0}
                onClick={() => setOrderPlaced(true)}
                className="w-full mt-3 py-2.5 bg-[#CD0000] text-[#EFEDE6] font-mono text-xs font-black uppercase tracking-wider rounded hover:bg-[#000000] dark:hover:bg-[#EFEDE6] dark:hover:text-[#000000] transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000] cursor-pointer"
              >
                Place Simulated Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* =========================================================================
   3. EXECUTIVE BI DASHBOARD SIMULATOR
   ========================================================================= */
const BIDashboardSimulator: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | 'qtd' | 'ytd'>('30d');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [activeQueryIndex, setActiveQueryIndex] = useState(0);
  const [queryExecutionDuration, setQueryExecutionDuration] = useState('18ms');
  const [isExecuting, setIsExecuting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const kpis = {
    '7d': { rev: '$342,800', growth: '+15.2%', profit: '$89,200', cac: '$108', rows: '4,120 rows' },
    '30d': { rev: '$1,452,800', growth: '+12.4%', profit: '$385,400', cac: '$112', rows: '18,420 rows' },
    'qtd': { rev: '$4,190,000', growth: '+14.1%', profit: '$1,120,000', cac: '$115', rows: '54,300 rows' },
    'ytd': { rev: '$16,240,000', growth: '+18.8%', profit: '$4,280,000', cac: '$119', rows: '198,000 rows' },
  }[timeframe];

  const sqlSnippets = [
    {
      title: 'Regional Revenue & Target Attainment',
      query: `SELECT region, \n       SUM(gross_revenue) AS total_revenue,\n       ROUND(AVG(margin_pct), 2) AS avg_margin,\n       COUNT(DISTINCT order_id) AS total_orders\nFROM sales_transactions_clean\nWHERE status = 'Completed'\nGROUP BY region\nORDER BY total_revenue DESC;`,
      results: [
        { col1: 'North America', col2: '$640,000', col3: '46.2%', col4: '7,890 orders' },
        { col2: '$410,000', col1: 'Europe', col3: '44.8%', col4: '5,210 orders' },
        { col2: '$280,000', col1: 'Asia Pacific', col3: '42.1%', col4: '3,840 orders' },
        { col2: '$122,800', col1: 'LATAM', col3: '41.5%', col4: '1,480 orders' }
      ]
    },
    {
      title: 'Top Product Contribution & Profit Margin',
      query: `SELECT product_name,\n       category,\n       SUM(units_sold) AS units,\n       SUM(net_profit) AS total_profit\nFROM inventory_fact_normalized\nGROUP BY product_name, category\nHAVING SUM(units_sold) > 500\nORDER BY total_profit DESC\nLIMIT 3;`,
      results: [
        { col1: 'Enterprise Tier X1', col2: '$194,500', col3: 'Software', col4: '1,240 units' },
        { col1: 'Cloud Infrastructure Pack', col2: '$112,000', col3: 'DevOps', col4: '880 units' },
        { col1: 'Data Engine Pro', col2: '$78,900', col3: 'Analytics', col4: '620 units' }
      ]
    }
  ];

  const handleRunQuery = () => {
    setIsExecuting(true);
    setTimeout(() => {
      setIsExecuting(false);
      setQueryExecutionDuration(`${Math.floor(12 + Math.random() * 15)}ms`);
      setToastMessage('Query executed successfully against clean SQL warehouse!');
      setTimeout(() => setToastMessage(null), 3000);
    }, 350);
  };

  const handleExportCSV = () => {
    setToastMessage('Dataset export generated: executive_bi_metrics.csv downloaded.');
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="space-y-6">
      {/* Timeframe Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-[#FFFFFF] dark:bg-[#141414] border-2 border-[#000000] dark:border-[#2A2A2A] rounded-lg shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000]">
        <div className="text-xs font-mono font-bold text-[#000000] dark:text-[#EFEDE6] uppercase">
          Fiscal Reporting Period:
        </div>
        <div className="flex gap-2">
          {(['7d', '30d', 'qtd', 'ytd'] as const).map(tf => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1.5 text-xs font-mono font-bold uppercase transition-all rounded cursor-pointer ${
                timeframe === tf
                  ? 'bg-[#CD0000] text-[#EFEDE6] shadow-[2px_2px_0px_0px_#000000] dark:shadow-[2px_2px_0px_0px_#EFEDE6]'
                  : 'bg-[#EFEDE6] dark:bg-[#1E1E1E] text-[#000000] dark:text-[#EFEDE6] hover:bg-[#000000] hover:text-[#EFEDE6]'
              }`}
            >
              {tf.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {toastMessage && (
        <div className="p-3 bg-[#000000] dark:bg-[#181818] text-[#EFEDE6] border border-[#CD0000] rounded text-xs font-mono flex items-center gap-2 animate-fadeIn">
          <Sparkles className="w-4 h-4 text-[#CD0000]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* KPI Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Gross Revenue', val: kpis.rev, note: kpis.growth, positive: true },
          { label: 'Operating Profit', val: kpis.profit, note: '38.4% Margin', positive: true },
          { label: 'Blended CAC', val: kpis.cac, note: '-8.3% Cost Reduc.', positive: true },
          { label: 'Dataset Scanned', val: kpis.rows, note: 'SQL Sub-50ms', positive: false },
        ].map((k, i) => (
          <div key={i} className="p-4 bg-[#FFFFFF] dark:bg-[#141414] border-2 border-[#000000] dark:border-[#2A2A2A] rounded-lg shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000]">
            <div className="text-[10px] font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 uppercase font-bold">{k.label}</div>
            <div className="text-xl font-black text-[#000000] dark:text-[#EFEDE6] font-mono mt-1">{k.val}</div>
            <div className="text-[10px] font-mono font-bold text-[#CD0000] mt-1">{k.note}</div>
          </div>
        ))}
      </div>

      {/* Interactive SQL Workbench & Query Tester */}
      <div className="bg-[#FFFFFF] dark:bg-[#141414] border-2 border-[#000000] dark:border-[#2A2A2A] p-5 rounded-lg shadow-[4px_4px_0px_0px_#000000] dark:shadow-[4px_4px_0px_0px_#CD0000] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#000000]/20 dark:border-[#2A2A2A] pb-3">
          <div>
            <h4 className="text-sm font-black uppercase text-[#000000] dark:text-[#EFEDE6] flex items-center gap-2">
              <Database className="w-4 h-4 text-[#CD0000]" />
              <span>Interactive SQL Query &amp; Data Pipeline Inspector</span>
            </h4>
            <p className="text-[11px] font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70">
              Execute live transactional queries on Zubair Ali's cleaned relational warehouse schema.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setActiveQueryIndex(0)}
              className={`px-2.5 py-1 text-[11px] font-mono font-bold rounded cursor-pointer ${
                activeQueryIndex === 0 ? 'bg-[#000000] dark:bg-[#CD0000] text-[#EFEDE6]' : 'bg-[#EFEDE6] dark:bg-[#1E1E1E] text-[#000000] dark:text-[#EFEDE6]'
              }`}
            >
              Query #1 (Regional)
            </button>
            <button
              onClick={() => setActiveQueryIndex(1)}
              className={`px-2.5 py-1 text-[11px] font-mono font-bold rounded cursor-pointer ${
                activeQueryIndex === 1 ? 'bg-[#000000] dark:bg-[#CD0000] text-[#EFEDE6]' : 'bg-[#EFEDE6] dark:bg-[#1E1E1E] text-[#000000] dark:text-[#EFEDE6]'
              }`}
            >
              Query #2 (Products)
            </button>
          </div>
        </div>

        {/* Code Snippet Box */}
        <div className="relative bg-[#000000] dark:bg-[#0A0A0A] text-[#EFEDE6] p-4 rounded border border-[#000000] dark:border-[#333333] font-mono text-xs overflow-x-auto">
          <pre className="text-[11px] leading-relaxed text-[#EFEDE6]/90">
            {sqlSnippets[activeQueryIndex].query}
          </pre>
          <div className="absolute top-3 right-3 text-[10px] font-mono text-[#CD0000] bg-[#EFEDE6]/10 px-2 py-0.5 rounded">
            PostgreSQL / MySQL ANSI Compliant
          </div>
        </div>

        {/* Query Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-3 text-xs font-mono">
            <button
              disabled={isExecuting}
              onClick={handleRunQuery}
              className="px-4 py-2 bg-[#CD0000] text-[#EFEDE6] font-mono text-xs font-black uppercase tracking-wider rounded hover:bg-[#000000] dark:hover:bg-[#EFEDE6] dark:hover:text-[#000000] transition-colors flex items-center gap-1.5 shadow-[2px_2px_0px_0px_#000000] dark:shadow-[2px_2px_0px_0px_#CD0000] cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isExecuting ? 'animate-spin' : ''}`} />
              <span>{isExecuting ? 'Querying Engine...' : 'Execute SQL Query'}</span>
            </button>
            <span className="text-[#000000]/70 dark:text-[#EFEDE6]/70 font-bold">
              Latency: <strong className="text-[#CD0000]">{queryExecutionDuration}</strong>
            </span>
          </div>

          <button
            onClick={handleExportCSV}
            className="px-3 py-1.5 bg-[#EFEDE6] dark:bg-[#1E1E1E] border border-[#000000] dark:border-[#333333] text-[#000000] dark:text-[#EFEDE6] text-xs font-mono font-bold uppercase rounded hover:bg-[#000000] hover:text-[#EFEDE6] transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-[#CD0000]" />
            <span>Export CSV Dataset</span>
          </button>
        </div>

        {/* Query Result Table */}
        <div className="overflow-x-auto border border-[#000000] dark:border-[#2A2A2A] rounded">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="bg-[#EFEDE6] dark:bg-[#1A1A1A] border-b border-[#000000] dark:border-[#2A2A2A]">
                <th className="p-2.5 uppercase font-bold text-[#000000] dark:text-[#EFEDE6]">Dimension</th>
                <th className="p-2.5 uppercase font-bold text-[#000000] dark:text-[#EFEDE6]">Aggregated Value</th>
                <th className="p-2.5 uppercase font-bold text-[#000000] dark:text-[#EFEDE6]">Ratio / Type</th>
                <th className="p-2.5 uppercase font-bold text-[#000000] dark:text-[#EFEDE6]">Volume</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#000000]/10 dark:divide-[#2E2E2E] bg-[#FFFFFF] dark:bg-[#141414]">
              {sqlSnippets[activeQueryIndex].results.map((r, idx) => (
                <tr key={idx} className="hover:bg-[#EFEDE6]/40 dark:hover:bg-[#1E1E1E]">
                  <td className="p-2.5 font-bold text-[#000000] dark:text-[#EFEDE6]">{r.col1}</td>
                  <td className="p-2.5 font-bold text-[#CD0000]">{r.col2}</td>
                  <td className="p-2.5 text-[#000000]/80 dark:text-[#EFEDE6]/80">{r.col3}</td>
                  <td className="p-2.5 text-[#000000]/70 dark:text-[#EFEDE6]/70">{r.col4}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   4. SALES & FINANCIAL PERFORMANCE SIMULATOR
   ========================================================================= */
const SalesAnalyticsSimulator: React.FC = () => {
  const [selectedChannel, setSelectedChannel] = useState<'all' | 'b2b' | 'retail' | 'marketplace'>('all');
  const [selectedQuarter, setSelectedQuarter] = useState<'Q1' | 'Q2' | 'Q3' | 'Q4'>('Q3');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const channelData = {
    all: { rev: '$2,180,000', quota: '109% of Plan', margin: '43.2%', orders: '14,200', leader: 'Enterprise B2B' },
    b2b: { rev: '$1,240,000', quota: '114% of Plan', margin: '48.5%', orders: '2,400', leader: 'North American Direct' },
    retail: { rev: '$580,000', quota: '103% of Plan', margin: '38.0%', orders: '6,800', leader: 'Flagship Store' },
    marketplace: { rev: '$360,000', quota: '98% of Plan', margin: '34.5%', orders: '5,000', leader: 'Amazon Prime Hub' }
  }[selectedChannel];

  const handleDownloadReport = () => {
    setToastMessage('Generated Zubair_Ali_Financial_Variance_Report.xlsx successfully.');
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="space-y-6">
      {/* Top Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-[#FFFFFF] dark:bg-[#141414] border-2 border-[#000000] dark:border-[#2A2A2A] rounded-lg shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold uppercase text-[#000000] dark:text-[#EFEDE6]">Sales Channel:</span>
          {(['all', 'b2b', 'retail', 'marketplace'] as const).map(ch => (
            <button
              key={ch}
              onClick={() => setSelectedChannel(ch)}
              className={`px-2.5 py-1 text-xs font-mono font-bold uppercase rounded transition-all cursor-pointer ${
                selectedChannel === ch
                  ? 'bg-[#CD0000] text-[#EFEDE6]'
                  : 'bg-[#EFEDE6] dark:bg-[#1E1E1E] text-[#000000] dark:text-[#EFEDE6] hover:bg-[#000000] hover:text-[#EFEDE6]'
              }`}
            >
              {ch}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-xs font-mono font-bold uppercase text-[#000000]/70 dark:text-[#EFEDE6]/70">Period:</span>
          {(['Q1', 'Q2', 'Q3', 'Q4'] as const).map(q => (
            <button
              key={q}
              onClick={() => setSelectedQuarter(q)}
              className={`px-2 py-0.5 text-xs font-mono font-bold rounded cursor-pointer ${
                selectedQuarter === q
                  ? 'bg-[#000000] dark:bg-[#CD0000] text-[#EFEDE6]'
                  : 'bg-[#EFEDE6] dark:bg-[#1E1E1E] text-[#000000] dark:text-[#EFEDE6] hover:bg-[#000000] hover:text-[#EFEDE6]'
              }`}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {toastMessage && (
        <div className="p-3 bg-[#000000] dark:bg-[#181818] text-[#EFEDE6] border border-[#CD0000] rounded text-xs font-mono flex items-center gap-2 animate-fadeIn">
          <Sparkles className="w-4 h-4 text-[#CD0000]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Metric Display Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Attained Revenue', val: channelData.rev, sub: `${selectedQuarter} Actual` },
          { label: 'Target Attainment', val: channelData.quota, sub: 'Exceeding Forecast' },
          { label: 'Operating Margin', val: channelData.margin, sub: 'Net Contribution' },
          { label: 'Top Contributor', val: channelData.leader, sub: 'Highest Volume' },
        ].map((m, idx) => (
          <div key={idx} className="p-4 bg-[#FFFFFF] dark:bg-[#141414] border-2 border-[#000000] dark:border-[#2A2A2A] rounded-lg shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000]">
            <div className="text-[10px] font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 uppercase font-bold">{m.label}</div>
            <div className="text-lg font-black text-[#000000] dark:text-[#EFEDE6] font-mono mt-1">{m.val}</div>
            <div className="text-[10px] font-mono font-bold text-[#CD0000] mt-1">{m.sub}</div>
          </div>
        ))}
      </div>

      {/* Detailed Variance Table */}
      <div className="bg-[#FFFFFF] dark:bg-[#141414] border-2 border-[#000000] dark:border-[#2A2A2A] p-5 rounded-lg shadow-[4px_4px_0px_0px_#000000] dark:shadow-[4px_4px_0px_0px_#CD0000] space-y-4">
        <div className="flex items-center justify-between border-b border-[#000000]/20 dark:border-[#2A2A2A] pb-3">
          <div>
            <h4 className="text-sm font-black uppercase text-[#000000] dark:text-[#EFEDE6]">
              Division Variance &amp; DAX Formula Audit
            </h4>
            <p className="text-[11px] font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70">
              Automated reconciliation models connecting Excel Power Query &amp; Power BI tabular models.
            </p>
          </div>
          <button
            onClick={handleDownloadReport}
            className="px-3 py-1.5 bg-[#000000] dark:bg-[#222222] text-[#EFEDE6] font-mono text-xs font-bold uppercase rounded hover:bg-[#CD0000] transition-colors flex items-center gap-1.5 cursor-pointer border border-transparent dark:border-[#333333]"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-[#CD0000]" />
            <span>Download Excel Model</span>
          </button>
        </div>

        <div className="overflow-x-auto border border-[#000000] dark:border-[#2A2A2A] rounded">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="bg-[#EFEDE6] dark:bg-[#1A1A1A] border-b border-[#000000] dark:border-[#2A2A2A]">
                <th className="p-2.5 uppercase font-bold text-[#000000] dark:text-[#EFEDE6]">Region Division</th>
                <th className="p-2.5 uppercase font-bold text-[#000000] dark:text-[#EFEDE6]">Quarterly Target</th>
                <th className="p-2.5 uppercase font-bold text-[#000000] dark:text-[#EFEDE6]">Actual Recognized</th>
                <th className="p-2.5 uppercase font-bold text-[#000000] dark:text-[#EFEDE6]">Variance %</th>
                <th className="p-2.5 uppercase font-bold text-right text-[#000000] dark:text-[#EFEDE6]">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#000000]/10 dark:divide-[#2E2E2E] bg-[#FFFFFF] dark:bg-[#141414]">
              {[
                { div: 'HQ North Division', plan: '$800,000', actual: '$890,000', var: '+11.2%', hit: true },
                { div: 'East Coast Commerce', plan: '$600,000', actual: '$640,000', var: '+6.6%', hit: true },
                { div: 'West Coast Logistics', plan: '$420,000', actual: '$410,000', var: '-2.3%', hit: false },
                { div: 'South Regional Hub', plan: '$230,000', actual: '$240,000', var: '+4.3%', hit: true },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-[#EFEDE6]/40 dark:hover:bg-[#1E1E1E]">
                  <td className="p-2.5 font-bold text-[#000000] dark:text-[#EFEDE6]">{row.div}</td>
                  <td className="p-2.5 text-[#000000]/70 dark:text-[#EFEDE6]/70">{row.plan}</td>
                  <td className="p-2.5 font-bold text-[#000000] dark:text-[#EFEDE6]">{row.actual}</td>
                  <td className={`p-2.5 font-bold ${row.hit ? 'text-[#000000] dark:text-[#EFEDE6]' : 'text-[#CD0000]'}`}>
                    {row.var}
                  </td>
                  <td className="p-2.5 text-right">
                    <span className={`inline-block px-2 py-0.5 text-[10px] font-bold rounded ${
                      row.hit ? 'bg-[#000000] dark:bg-[#2A2A2A] text-[#EFEDE6]' : 'bg-[#CD0000] text-[#EFEDE6]'
                    }`}>
                      {row.hit ? 'TARGET MET' : 'ATTENTION'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Phone, CheckCircle, XCircle, Info } from 'lucide-react';

const PhoneValidator = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [steps, setSteps] = useState([]);

  const validatePhone = (phone) => {
    const trimmedPhone = phone.trim();
    
    const validationSteps = [];
    let currentState = 'q0';
    let digitsInQ2 = 0; // Hitung digit saat di state q2
    
    for (let i = 0; i < trimmedPhone.length; i++) {
      const char = trimmedPhone[i];
      const prevState = currentState;
      
      // Transisi berdasarkan state sesuai diagram
      if (currentState === 'q0') {
        if (char === '0') currentState = 'q1';
        else if (char === '6') currentState = 'q3';
        else if (char === '+') currentState = 'q5';
        else currentState = 'qReject';
      } 
      else if (currentState === 'q1') {
        if (char === '8') currentState = 'q2';
        else currentState = 'qReject';
      } 
      else if (currentState === 'q3') {
        if (char === '2') currentState = 'q4';
        else currentState = 'qReject';
      } 
      else if (currentState === 'q4') {
        if (char === '8') currentState = 'q2';
        else currentState = 'qReject';
      } 
      else if (currentState === 'q5') {
        if (char === '6') currentState = 'q6';
        else currentState = 'qReject';
      } 
      else if (currentState === 'q6') {
        if (char === '2') currentState = 'q7';
        else currentState = 'qReject';
      } 
      else if (currentState === 'q7') {
        if (char === '8') currentState = 'q2';
        else currentState = 'qReject';
      } 
      else if (currentState === 'q2') {
        // Loop di q2 untuk digit 0-9
        if (/[0-9]/.test(char)) {
          currentState = 'q2';
          digitsInQ2++;
        }
        else currentState = 'qReject';
      }
      else {
        currentState = 'qReject';
      }
      
      // Jika baru masuk q2, hitung sebagai digit pertama
      if (currentState === 'q2' && prevState !== 'q2') {
        digitsInQ2 = 1;
      }
      
      validationSteps.push({
        step: i + 1,
        char: char,
        from: prevState,
        to: currentState
      });
      
      if (currentState === 'qReject') break;
    }
    
    // Validasi: harus berakhir di q2 dengan 8-11 digit
    const isValid = (currentState === 'q2') && (digitsInQ2 >= 8 && digitsInQ2 <= 11);
    
    const totalLength = trimmedPhone.length;
    const digitCount = trimmedPhone.replace(/[^0-9]/g, '').length;
    
    return {
      isValid,
      phone: trimmedPhone,
      length: totalLength,
      digitCount: digitCount,
      digitsInQ2: digitsInQ2,
      finalState: currentState,
      steps: validationSteps
    };
  };

  const handleValidate = () => {
    if (!input) {
      setResult(null);
      setSteps([]);
      return;
    }
    
    const validation = validatePhone(input);
    setResult(validation);
    setSteps(validation.steps);
  };

  const examples = [
    { label: 'Valid: 08123456789', value: '08123456789' },
    { label: 'Valid: 6281234567890', value: '6281234567890' },
    { label: 'Valid: +6281234567890', value: '+6281234567890' },
    { label: 'Invalid: 08123 (kurang)', value: '08123' },
    { label: 'Invalid: 09123456789 (09)', value: '09123456789' },
    { label: 'Invalid: 5123456789 (awalan 5)', value: '5123456789' },
    { label: 'Invalid: abc123 (huruf)', value: 'abc123' },
    { label: 'Invalid: +6271234567890', value: '+6271234567890' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Phone className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">
              Validasi Nomor Telepon Indonesia
            </h1>
          </div>
          
          <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 mb-6">
            <div className="flex items-start gap-2">
              <Info className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-gray-700">
                <p className="font-semibold mb-1">Format yang diterima:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Dimulai dengan 08, 628, atau +628</li>
                  <li>Diikuti 8-11 digit angka</li>
                  <li>Contoh: 08123456789, 6281234567890, +6281234567890</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Masukkan Nomor Telepon
              </label>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleValidate()}
                placeholder="Contoh: 08123456789"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
              />
            </div>

            <button
              onClick={handleValidate}
              className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-md"
            >
              Validasi Nomor
            </button>

            <div className="flex flex-wrap gap-2">
              <span className="text-sm font-medium text-gray-600">Contoh:</span>
              {examples.map((ex, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setInput(ex.value);
                    const validation = validatePhone(ex.value);
                    setResult(validation);
                    setSteps(validation.steps);
                  }}
                  className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full transition"
                >
                  {ex.label}
                </button>
              ))}
            </div>
          </div>

          {result && (
            <div className="mt-6 space-y-4">
              <div className={`p-4 rounded-lg border-2 ${
                result.isValid 
                  ? 'bg-green-50 border-green-500' 
                  : 'bg-red-50 border-red-500'
              }`}>
                <div className="flex items-center gap-3">
                  {result.isValid ? (
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  ) : (
                    <XCircle className="w-6 h-6 text-red-600" />
                  )}
                  <div>
                    <p className={`font-semibold ${
                      result.isValid ? 'text-green-800' : 'text-red-800'
                    }`}>
                      {result.isValid ? 'Valid ✓' : 'Tidak Valid ✗'}
                    </p>
                    <p className="text-sm text-gray-600">
                      Nomor: {result.phone} | Panjang: {result.length} | 
                      Digit: {result.digitCount} | Digit di q2: {result.digitsInQ2} | State Akhir: {result.finalState}
                    </p>
                  </div>
                </div>
              </div>

              {steps.length > 0 && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-800 mb-3">
                    Proses Validasi DFA (Step-by-step)
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-200">
                        <tr>
                          <th className="px-3 py-2 text-left">Step</th>
                          <th className="px-3 py-2 text-left">Input</th>
                          <th className="px-3 py-2 text-left">State Awal</th>
                          <th className="px-3 py-2 text-left">State Tujuan</th>
                        </tr>
                      </thead>
                      <tbody>
                        {steps.map((step, idx) => (
                          <tr key={idx} className={`border-b ${
                            step.to === 'qReject' ? 'bg-red-50' : 'bg-white'
                          }`}>
                            <td className="px-3 py-2">{step.step}</td>
                            <td className="px-3 py-2 font-mono font-bold">
                              '{step.char}'
                            </td>
                            <td className="px-3 py-2">{step.from}</td>
                            <td className="px-3 py-2 font-semibold">
                              {step.to}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Diagram Transisi State (DFA)
          </h2>
          <div className="bg-gray-50 p-6 rounded-lg overflow-x-auto">
            <div className="text-sm font-mono text-gray-700 whitespace-pre">
{`
         ┌──────┐
         │  q0  │ (State Awal)
         └──┬───┘
            │
    ┌───────┼───────┬────────┬
    │       │       │        │         
   '0'     '6'     '+'    lainnya     
    │       │       │        │         
    ▼       ▼       ▼        ▼         
 ┌──────┐┌──────┐┌──────┐┌────────┐  
 │  q1  ││  q3  ││  q5  ││qReject │  
 └──┬───┘└──┬───┘└──┬───┘└────────┘  
    │       │       │                  
   '8'     '2'     '6'                
    │       │       │                  
    │       ▼       ▼                  
    │    ┌──────┐┌──────┐             
    │    │  q4  ││  q6  │             
    │    └──┬───┘└──┬───┘             
    │       │       │                  
    │      '8'     '2'                
    │       │       │                  
    │       │       ▼                  
    │       │    ┌──────┐             
    │       │    │  q7  │            
    │       │    └──┬───┘             
    │       │       │                  
    │       │      '8'                
    │       ▼       │                  
    └────►┌──────┐◄─┘                 
          │  q2  │                     
          │(LOOP)│                     
          └──┬───┘                    
             ▲                         
             │                         
          [0-9]                        
          8-11                         
          digit                       
            
`}
            </div>
          </div>
          
          <div className="mt-4 text-sm text-gray-600">
            <p className="font-semibold mb-2">Penjelasan State:</p>
            <ul className="list-disc list-inside space-y-1">
              <li><strong>q0:</strong> State awal</li>
              <li><strong>q1:</strong> Setelah input '0' (format 08)</li>
              <li><strong>q2:</strong> State accept universal - menerima semua format dengan self-loop untuk 8-11 digit</li>
              <li><strong>q3:</strong> Setelah input '6' (format 628)</li>
              <li><strong>q4:</strong> Setelah input '62' (format 628)</li>
              <li><strong>q5:</strong> Setelah input '+' (format +628)</li>
              <li><strong>q6:</strong> Setelah input '+6' (format +628)</li>
              <li><strong>q7:</strong> Setelah input '+62' (format +628)</li>
              <li><strong>qReject:</strong> State reject - input tidak valid</li>
            </ul>
            <p className="font-semibold mt-3 mb-1">Desain Sederhana dengan Satu State Accept:</p>
            <p className="text-xs">DFA ini menggunakan SATU state accept (q2) untuk SEMUA format. Setelah prefix valid (08, 628, atau +628), semua jalur menuju q2 yang memiliki self-loop untuk menerima 8-11 digit. </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhoneValidator;
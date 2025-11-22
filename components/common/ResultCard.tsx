import React, { useRef } from 'react';
import { Student, SessionResult, TermResult } from '../../types';
import Button from '../ui/Button';

interface ResultCardProps {
  student: Student;
  sessionResult: SessionResult;
  termResult: TermResult;
}

const ResultCard: React.FC<ResultCardProps> = ({ student, sessionResult, termResult }) => {
    const printRef = useRef<HTMLDivElement>(null);

    const handlePrint = () => {
        const printContent = printRef.current;
        if (printContent) {
            const WinPrint = window.open('', '', 'width=900,height=650');
            WinPrint?.document.write(`
                <html>
                    <head>
                        <title>Print Result</title>
                        <script src="https://cdn.tailwindcss.com"></script>
                    </head>
                    <body>${printContent.innerHTML}</body>
                </html>
            `);
            WinPrint?.document.close();
            WinPrint?.focus();
            WinPrint?.print();
            WinPrint?.close();
        }
    };
    
  return (
    <>
        <div className="flex justify-end mb-4">
            <Button onClick={handlePrint}>
                <i className="fas fa-print mr-2"></i> Print Result
            </Button>
        </div>
        <div ref={printRef} className="p-4 sm:p-8 bg-white rounded-lg shadow-lg">
            {/* Header */}
            <div className="text-center border-b-2 border-primary pb-4 mb-4">
                <h1 className="text-3xl font-bold text-primary">Jadan Academy</h1>
                <p>123 Education Lane, Knowledge City</p>
                <h2 className="text-2xl font-semibold mt-4 text-neutral">{termResult.term} Term Report Card</h2>
            </div>

            {/* Student Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div>
                    <p><strong>Student Name:</strong> {student.name}</p>
                    <p><strong>Admission No:</strong> {student.admissionNumber}</p>
                    <p><strong>Class:</strong> {sessionResult.class}</p>
                </div>
                <div>
                    <p><strong>Session:</strong> {sessionResult.session}</p>
                    <p><strong>Term:</strong> {termResult.term}</p>
                    <p><strong>Gender:</strong> {student.gender}</p>
                </div>
                <div className="flex justify-center sm:justify-end">
                    <img src={student.photoUrl} alt="student" className="w-24 h-24 rounded-lg border-2 border-primary object-cover" />
                </div>
            </div>

            {/* Results Table */}
            <table className="w-full text-sm text-left text-gray-500 mb-6">
                <thead className="text-xs text-gray-700 uppercase bg-gray-200">
                    <tr>
                        <th scope="col" className="px-6 py-3">Subject</th>
                        <th scope="col" className="px-6 py-3 text-center">CA1 (20)</th>
                        <th scope="col" className="px-6 py-3 text-center">CA2 (20)</th>
                        <th scope="col" className="px-6 py-3 text-center">Exam (60)</th>
                        <th scope="col" className="px-6 py-3 text-center">Total (100)</th>
                        <th scope="col" className="px-6 py-3 text-center">Grade</th>
                        <th scope="col" className="px-6 py-3">Remark</th>
                    </tr>
                </thead>
                <tbody>
                    {termResult.results.map((res, index) => (
                        <tr key={index} className="bg-white border-b">
                            <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{res.subject}</th>
                            <td className="px-6 py-4 text-center">{res.ca1}</td>
                            <td className="px-6 py-4 text-center">{res.ca2}</td>
                            <td className="px-6 py-4 text-center">{res.exam}</td>
                            <td className="px-6 py-4 text-center font-bold">{res.total}</td>
                            <td className="px-6 py-4 text-center font-semibold">{res.grade}</td>
                            <td className="px-6 py-4">{res.remark}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Summary and Comments */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">Performance Summary</h4>
                    <p><strong>Total Score:</strong> {termResult.overallTotal}</p>
                    <p><strong>Average Score:</strong> {termResult.overallAverage}%</p>
                    <p><strong>Position in Class:</strong> {termResult.position}</p>
                </div>
                 <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">Comments</h4>
                    <p><strong>Teacher's Comment:</strong> {termResult.teacherComment}</p>
                    <p><strong>Principal's Comment:</strong> {termResult.principalComment}</p>
                </div>
            </div>
            
             <div className="mt-12 text-center text-xs text-gray-500">
                <p>This is an electronically generated report and does not require a physical signature.</p>
             </div>
        </div>
    </>
  );
};

export default ResultCard;
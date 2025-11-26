"use client";

import { useState, useEffect } from "react";
import { Student, Payment, Class } from "@prisma/client";
import Image from "next/image";
import PaymentDetails from "@/components/PaymentDetails";
import OverduePaymentsAlert from "@/components/OverduePaymentsAlert";

// If you want to allow manual editing of the "montant total" per student, add this field in your Student table & backend
type StudentWithPayments = Student & { 
  payments: Payment[];
  class: Class;
};

function formatDate(date: string | Date) {
  const d = typeof date === "string" ? new Date(date) : date;
  if (isNaN(d.getTime())) return ""; // invalid date
  return d.toLocaleDateString('fr-FR');
}

export default function PaymentsPage() {
  const [students, setStudents] = useState<StudentWithPayments[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<StudentWithPayments | null>(null);
  const [showPaymentDetails, setShowPaymentDetails] = useState(false);

  // Charger les étudiants avec leurs paiements
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await fetch('/api/students-with-payments');
        const data = await response.json();
        setStudents(data);
      } catch (error) {
        console.error('Erreur lors du chargement des étudiants:', error);
      }
    };
    fetchStudents();
  }, []);

  // Handle refresh data after submitted new payment
  const refreshStudents = async () => {
    const response = await fetch('/api/students-with-payments');
    const data = await response.json();
    setStudents(data);
  };

  const handlePaymentFormSuccess = () => {
    refreshStudents();
  };

  const handlePaymentDetailsClose = () => {
    setShowPaymentDetails(false);
    setSelectedStudent(null);
  };

  const handleViewPaymentDetails = (student: StudentWithPayments) => {
    setSelectedStudent(student);
    setShowPaymentDetails(true);
  };

  // PDF download moved to details view

  // Utility: get montant total d'un élève (from class or fixed, fallback to sum payments for safety)
  function getMontantTotal(student: StudentWithPayments): number {
    // Use the new totalAmount field from the database
    if (student.totalAmount) return Number(student.totalAmount);
    
    // Fallback: take the largest payment for "complete" or the sum for "tranche"
    if (student.paymentType === "complete" && student.payments.length) {
      return Math.max(...student.payments.map(p => p.amount));
    }
    
    // fallback for tranche: sum + reste = total, but if not known fallback 0
    return 0;
  }

  return (
    <div className="bg-white p-4 rounded-md flex-1 m-4 mt-0">
      <OverduePaymentsAlert />
      
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-lg font-semibold">Gestion des Paiements</h1>
        <div className="flex gap-2">
          <button
            onClick={async () => {
              try {
                const res = await fetch('/api/export/payments');
                if (!res.ok) throw new Error('Export failed');
                const blob = await res.blob();
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'students_payments.csv';
                document.body.appendChild(a);
                a.click();
                a.remove();
                window.URL.revokeObjectURL(url);
              } catch (err) {
                console.error(err);
                alert('Erreur lors de l\'export CSV');
              }
            }}
            className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600"
          >
            Exporter CSV
          </button>
        </div>
      </div>

      {/* Payment Details Modal */}
      {showPaymentDetails && selectedStudent && (
        <PaymentDetails
          student={selectedStudent}
          onClose={handlePaymentDetailsClose}
          onPaymentAdded={refreshStudents}
        />
      )}

      {/* Tableau des étudiants & paiements */}
      <div className="overflow-x-auto mt-8">
        <table className="min-w-full border border-gray-200">
          <thead>
            <tr className="bg-gray-50">
              <th className="p-3 border-b text-left"></th>
              <th className="p-3 border-b text-left">Nom</th>
              <th className="p-3 border-b text-left">Classe</th>
              <th className="p-3 border-b text-left">Type paiement</th>
              <th className="p-3 border-b text-left">Montant total</th>
              <th className="p-3 border-b text-left">Montant payé</th>
              <th className="p-3 border-b text-left">Reste</th>
              <th className="p-3 border-b text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-6 text-center text-gray-500">Aucun élève</td>
              </tr>
            ) : (
              students.map(student => {
                // montant total/student (see getMontantTotal)
                const montantTotal = getMontantTotal(student);
                const montantPaye = student.payments.reduce((s, p) => s + (p.amount || 0), 0);
                const reste = montantTotal ? (montantTotal - montantPaye) : "-";

                return (
                  <tr key={student.id} className="border-b hover:bg-gray-50 transition">
                    <td className="p-3 align-top">
                      <Image
                        src={student.img || "/noAvatar.png"}
                        alt=""
                        width={40}
                        height={40}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    </td>
                    <td className="p-3 align-top">
                      <div>{student.name} {student.surname}</div>
                    </td>
                    <td className="p-3 align-top">{student.class.name}</td>
                    <td className="p-3 align-top">
                      <span className={`inline-block px-2 py-1 rounded text-xs ${
                        student.paymentType === "complete" 
                          ? "bg-green-200 text-green-900" 
                          : "bg-blue-100 text-blue-900"
                      }`}>
                        {student.paymentType === "complete" ? "Complet" : "Tranches"}
                      </span>
                    </td>
                    <td className="p-3 align-top">
                      {montantTotal ? montantTotal.toFixed(2) + " TND" : "-"}
                    </td>
                    <td className="p-3 align-top">
                      {montantPaye.toFixed(2)} TND
                    </td>
                    <td className="p-3 align-top font-semibold">
                      {typeof reste === "string"
                        ? reste
                        : (typeof reste === 'number' && !isNaN(reste) && reste !== 0)
                        ? reste.toFixed(2) + " TND"
                        : "-"
                      }
                    </td>
                    {/* Paiements details moved to Détails modal */}
                    <td className="p-3 align-top">
                      <button
                        onClick={() => handleViewPaymentDetails(student)}
                        className="bg-blue-500 text-white px-3 py-1 rounded text-xs hover:bg-blue-600"
                      >
                        Détails
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

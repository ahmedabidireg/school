"use client";

import {
  deleteClass,
  deleteExam,
  deleteStudent,
  deleteSubject,
  deleteParent,
  deleteTeacher,
  deleteLesson,
  deleteAssignment,
  deleteResult,
  deleteAttendance,
  deleteAnnouncement,
  deleteEvent,
  deleteTeacherAbsence,
  deleteSalaryPayment,
  deleteStaffUser,
} from "@/lib/actions";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { useFormState } from "react-dom";
import { toast } from "react-toastify";
import { FormContainerProps } from "./FormContainer";
import BulkAttendance from "./attendance/BulkAttendance";

// Dictionnaire des actions de suppression pour chaque table
const deleteActionMap = {
  subject: deleteSubject,
  class: deleteClass,
  teacher: deleteTeacher,
  student: deleteStudent,
  exam: deleteExam,
  // TODO : Autres actions de suppression à ajouter
  parent: deleteParent,
  lesson: deleteLesson,
  assignment: deleteAssignment,
  result: deleteResult,
  attendance: deleteAttendance,
  event: deleteEvent,
  announcement: deleteAnnouncement,
  teacherAbsence: deleteTeacherAbsence,
  salaryPayment: deleteSalaryPayment,
  staff: deleteStaffUser,
};

// Chargement dynamique (lazy loading) des formulaires
const TeacherForm = dynamic(() => import("./forms/TeacherForm"), {
  loading: () => <h1>Chargement...</h1>,
});
const StudentForm = dynamic(() => import("./forms/StudentForm"), {
  loading: () => <h1>Chargement...</h1>,
});
const SubjectForm = dynamic(() => import("./forms/SubjectForm"), {
  loading: () => <h1>Chargement...</h1>,
});
const ClassForm = dynamic(() => import("./forms/ClassForm"), {
  loading: () => <h1>Chargement...</h1>,
});
const ExamForm = dynamic(() => import("./forms/ExamForm"), {
  loading: () => <h1>Chargement...</h1>,
});
const ParentForm = dynamic(() => import("./forms/parentForm"), {
  loading: () => <h1>Chargement...</h1>,
});
const LessonForm = dynamic(() => import("./forms/LessonForm"), {
  loading: () => <h1>Chargement...</h1>,
});
const AssignmentForm = dynamic(() => import("./forms/AssignmentForm"), {
  loading: () => <h1>Chargement...</h1>,
});
const ResultForm = dynamic(() => import("./forms/ResultForm"), {
  loading: () => <h1>Chargement...</h1>,
});
const AttendanceForm = dynamic(() => import("./forms/AttendanceForm"), {
  loading: () => <h1>Chargement...</h1>,
});
const AnnouncementForm = dynamic(() => import("./forms/AnnouncementForm"), {
  loading: () => <h1>Chargement...</h1>,
});
const EventForm = dynamic(() => import("./forms/EventForm"), {
  loading: () => <h1>Chargement...</h1>,
});
const InstructorAbsenceForm = dynamic(() => import("./forms/InstructorAbsenceForm"), {
  loading: () => <h1>Chargement...</h1>,
});
const SalaryForm = dynamic(() => import("./forms/SalaryForm"), {
  loading: () => <h1>Chargement...</h1>,
});
const StaffForm = dynamic(() => import("./forms/StaffForm"), {
  loading: () => <h1>Chargement...</h1>,
});
// TODO : Autres formulaires à charger dynamiquement

// Dictionnaire des composants de formulaire selon la table
const formComponentMap: {
  [key: string]: React.ComponentType<{
    type: "create" | "update";
    data?: any;
    setOpen: Dispatch<SetStateAction<boolean>>;
    relatedData?: any;
  }>;
} = {
  subject: SubjectForm,
  class: ClassForm,
  teacher: TeacherForm,
  student: StudentForm,
  exam: ExamForm,
  parent: ParentForm,
  lesson: LessonForm,
  assignment: AssignmentForm,
  result: ResultForm,
  attendance: AttendanceForm,
  announcement: AnnouncementForm,
  event: EventForm,
  teacherAbsence: InstructorAbsenceForm,
  salaryPayment: SalaryForm,
  staff: StaffForm,
  // TODO: autres mappings si besoin
};

const FormModal = ({
  table,
  type,
  data,
  id,
  relatedData,
}: FormContainerProps & { relatedData?: any }) => {
  const taille = type === "create" ? "w-8 h-8" : "w-7 h-7";
  const couleurFond =
    type === "create"
      ? "bg-lamaYellow"
      : type === "update"
      ? "bg-lamaSky"
      : "bg-lamaPurple";

  const [ouvert, setOuvert] = useState(false);

  // Composant interne pour le contenu du formulaire
  const Formulaire = () => {
    const [etat, actionFormulaire] = useFormState(deleteActionMap[table], {
      success: false,
      error: false,
    });

    const router = useRouter();

    useEffect(() => {
      if (etat.success) {
        toast(`${table} a été supprimé !`);
        setOuvert(false);
        router.refresh();
      }
    }, [etat, router]);

    if (type === "delete" && id) {
      return (
        <form action={actionFormulaire} className="p-4 flex flex-col gap-4">
          <input type="text" name="id" value={id} hidden />
          <span className="text-center font-medium">
            Toutes les données seront perdues. Êtes-vous sûr de vouloir supprimer ce/cette {table} ?
          </span>
          <button className="bg-red-700 text-white py-2 px-4 rounded-md border-none w-max self-center">
            Supprimer
          </button>
        </form>
      );
    }

    if ((type === "create" || type === "update") && formComponentMap[table]) {
      if (table === 'attendance' && type === 'create') {
        return (
          <div className="p-2">
            <h2 className="text-lg font-semibold mb-4">Marquage en masse</h2>
            <BulkAttendance onDone={() => setOuvert(false)} />
          </div>
        );
      }
      const FormComponent = formComponentMap[table];
      return (
        <FormComponent
          type={type}
          data={data}
          setOpen={setOuvert}
          relatedData={relatedData}
        />
      );
    }

    return "Formulaire introuvable !";
  };

  return (
    <>
      <button
        className={`${taille} flex items-center justify-center rounded-full ${couleurFond}`}
        onClick={() => setOuvert(true)}
      >
        <Image src={`/${type}.png`} alt="" width={16} height={16} />
      </button>
      {ouvert && (
        <div className="w-screen h-screen absolute left-0 top-0 bg-black bg-opacity-60 z-50 flex items-center justify-center">
          <div className="bg-white p-4 rounded-md relative w-[90%] md:w-[70%] lg:w-[60%] xl:w-[50%] 2xl:w-[40%]">
            <Formulaire />
            <div
              className="absolute top-4 right-4 cursor-pointer"
              onClick={() => setOuvert(false)}
            >
              <Image src="/close.png" alt="" width={14} height={14} />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FormModal;

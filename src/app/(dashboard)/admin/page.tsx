import Annonces from "@/components/Announcements";
import AttendanceChartContainer from "@/components/AttendanceChartContainer";
import CountChartContainer from "@/components/CountChartContainer";
import EventCalendarContainer from "@/components/EventCalendarContainer";
import FinanceChart from "@/components/FinanceChart";
import UserCard from "@/components/UserCard";

// Page d'administration (FR)
const PageAdmin = ({
  searchParams,
}: {
  searchParams: { [keys: string]: string | undefined };
}) => {
  return (
    <div className="p-4 flex gap-4 flex-col md:flex-row">
      {/* GAUCHE */}
      <div className="w-full lg:w-2/3 flex flex-col gap-8">
        {/* CARTES UTILISATEURS */}
        <div className="flex gap-4 justify-between flex-wrap">
          <UserCard type="admin" />
          <UserCard type="teacher" />
          <UserCard type="student" />
          <UserCard type="parent" />
        </div>
        {/* CHARTS DU CENTRE */}
        <div className="flex gap-4 flex-col lg:flex-row">
          {/* GRAPHIQUE DES COMPTES */}
          <div className="w-full lg:w-1/3 h-[450px]">
            <CountChartContainer />
          </div>
          {/* GRAPHIQUE DE PRÉSENCE */}
          <div className="w-full lg:w-2/3 h-[450px]">
            <AttendanceChartContainer />
          </div>
        </div>
        {/* GRAPHIQUE DU BAS */}
        <div className="w-full h-[500px]">
          <FinanceChart />
        </div>
      </div>
      {/* DROITE */}
      <div className="w-full lg:w-1/3 flex flex-col gap-8">
        <EventCalendarContainer searchParams={searchParams}/>
        <Annonces />
      </div>
    </div>
  );
};

export default PageAdmin;

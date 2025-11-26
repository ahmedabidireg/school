const Tableau = ({
  colonnes = [],
  afficherLigne,
  donnees = [],
}: {
  colonnes?: { enTete: string; cle: string; classeNom?: string }[];
  afficherLigne: (element: any) => React.ReactNode;
  donnees?: any[];
}) => {
  return (
    <table className="w-full mt-4">
      <thead>
        <tr className="text-left text-gray-500 text-sm">
          {(colonnes ?? []).map((col) => (
            <th key={col.cle} className={col.classeNom}>{col.enTete}</th>
          ))}
        </tr>
      </thead>
      <tbody>{(donnees ?? []).map((element) => afficherLigne(element))}</tbody>
    </table>
  );
};

export default Tableau;

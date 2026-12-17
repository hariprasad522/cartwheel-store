import { useContext } from "react";
import { CompareContext } from "../context/compareContext";

export const useCompare = () => {
  const value = useContext(CompareContext);
  if (!value) throw new Error("useCompare must be used inside <CompareProvider>");
  return value;
};
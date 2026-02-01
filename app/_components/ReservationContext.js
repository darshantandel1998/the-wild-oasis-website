"use client";

import { createContext, useContext, useState } from "react";

const ReservationContext = createContext();

const initialState = { from: undefined, to: undefined };

export function ReservationContextProvider({ children }) {
  const [range, setRange] = useState(initialState);

  function setRangeSafe(range) {
    if (range === undefined) setRange(initialState);
    else setRange(range);
  }

  function resetRange() {
    setRange(initialState);
  }

  return (
    <ReservationContext.Provider
      value={{
        initialRange: initialState,
        range,
        setRange: setRangeSafe,
        resetRange,
      }}
    >
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservationContext() {
  const context = useContext(ReservationContext);
  if (context === undefined)
    throw new Error(
      "useReservationContext must be used within a ReservationContextProvider",
    );
  return context;
}

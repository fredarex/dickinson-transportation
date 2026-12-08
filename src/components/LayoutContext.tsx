"use client";

import { createContext, useContext } from "react";

type LayoutContextValue = { openChat: () => void };

export const LayoutContext = createContext<LayoutContextValue>({ openChat: () => {} });
export const useLayout = () => useContext(LayoutContext);

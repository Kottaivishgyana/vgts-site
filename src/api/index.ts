import type * as Types from "./types";


export const FETCH = async (endpoint: string) => {
  const res = await fetch(
    `${import.meta.env.PUBLIC_CMS_API_ENDPOINT}${endpoint}`,
  );
  const data = await res.json();
  return data;
};


export * as masters from "./masters";
export * as pages from "./pages";


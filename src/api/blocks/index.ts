import type {
  IClientGrid,
  IClientSlider,
  IClientStories,
  IInsights,
  IFAQ,
  ITeamSlider,
  ISubServices,
  ICTABanner,
  IProducts,
} from "./types";

import { FETCH } from "../index";
import type { ITeamMember } from "@api/masters/types";

export const blocks = {
  getClientsSlider: async () => {
    const data: IClientSlider = await FETCH("/api/globals/clients-slider");
    return data;
  },
  getClientsGrid: async () => {
    const data: IClientGrid = await FETCH("/api/globals/clients-grid");
    return data;
  },
  getClientStories: async () => {
    const data: IClientStories = await FETCH("/api/globals/client-stories");
    return data;
  },
  getInsights: async () => {
    const data: IInsights = await FETCH("/api/globals/insights");
    return data;
  },
  getFAQ: async () => {
    const data: IFAQ = await FETCH("/api/globals/faq");
    return data;
  },
  getTeamSlider: async () => {
    const data: ITeamSlider = await FETCH("/api/globals/team-slider");
    return data;
  },
  getProducts: async () => {
    const data: IProducts = await FETCH("/api/globals/products");
    return data;
  },
  getCTABanner: async () => {
    const data: ICTABanner = await FETCH("/api/globals/cta-banner");
    return data;
  },
  

};

import type { IBlog, IClient, ISubService, ITeamMember } from "@api/masters/types";
import type { ICTA, ITestimonial, IImage } from "@api/types";

export interface IClientSlider {
  shortDescription: string;
  clients: IClient[];
}

export interface IClientGrid {
  heading: string;
  shortDescription: string;
  clients: IClient[];
}

export interface IClientStories {
  heading: string;
  list: ITestimonial[];
}

export interface IInsights {
  heading: string;
  list: IBlog[];
  cta: ICTA;
}

export interface IFAQ {
  heading: string;
  shortDescription: string;
  list: {
    question: string;
    answer: string;
  }[];
}

export interface ITeamSlider {
  heading: string;
  items: {
    image: string;
  }[];
}

export interface ICTABanner {
  heading: string;
  description: string;
  backgroundVideo: IImage;
  cta: {
    label: string;
    link: string;
    isExternal?: boolean;
  };
}

export interface IProducts {
  heading: string;
  list: any[];
}



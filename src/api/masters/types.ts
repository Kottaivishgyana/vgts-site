import type { IBase, IImage, IRichText } from "@api/types";
import type { ICTA } from "@api/types";

export interface IService extends IBase {
  slug: string;
  title: string;
  shortDescription: string;
  image: IImage;
  video: IImage;
  subServices: ISubService[];
  works?: IWork[];
}

export interface ISubService extends IBase {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: IRichText;
  image: IImage;
  video: IImage;
}

export interface IClient {
  name: string;
  image: IImage;
}

export interface ITeamMember extends IBase {
  name: string;
  designation: string;
  image: IImage;
  socials: {
    icon: IImage;
    link: string;
  }[];  
}



export interface IBlog extends IBase {
  slug: string;
  title: string;
  shortDescription: string;
  infoText: string;
  image: IImage;
  content: IRichText;
  category: IBlogCategory;
}

export interface IBlogCategory extends IBase {
  shortDescription: string;
  title: string;
}

export interface IIndustry extends IBase {
  slug: string;
  title: string;
  shortDescription: string;
  images: IImage[];
  video: IImage;
}


export interface IWork extends IBase {
  slug: string;
  name: string;
  shortDescription: string;
  image?: IImage;
  logo: IImage;
  video?: IImage;
  images: IImage[];
  tags: {
    tag: string;
  }[];
}

export interface IAiModel extends IBase {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  image: IImage;
  video: IImage;
  hero?: {
    heroDescription: string;
    heroImage: IImage;
  };
  content?: {
    contentTagline: string;
    contentDetails: IRichText;
    contentImage: IImage;
  };
  accordion?: {
    accordionTitle: string;
    accordionItems: {
      itemTitle: string;
      itemContent: IRichText;
    }[];
  };
  works?: IWork[];
}


export interface IProduct extends IBase {
  slug: string;
  name: string;
  shortDescription?: string;
  bgColor?: string;
  textColor?: string;
  logo?: IImage;
  images?: IImage[];
  video?: IImage;
  cta?: ICTA;
  accordionSection?: {
    sections: {
      title: string;
      content?: IRichText;
    }[];
  };
}



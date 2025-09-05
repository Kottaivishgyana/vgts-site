import type {
  IIndustry,
  IProduct,
  IService,
  IWork,
  IBlog,
  ITeamMember,

} from "@api/masters/types";
import type { IBase, ICTA, IImage, IRichText, ISEO } from "@api/types";

export interface IHomePageLanding {
  leftDescription: {
    first: string;
    second: string;
  };
  rightDescription: {
    first: string;
    second: string;
    subtext: string;
    cta: {
      label: string;
      link: string;
      isExternal?: boolean;
    };

  };
  bgVideo: {
    scroll: IImage;
    initalLoop: IImage;
  };

}

export interface IHomePage extends IBase {
  landing: IHomePageLanding;
  metrics: IHomePageMetrics;
  showreel: IHomePageShowreel;
  services: {
    heading: string;
    list: IService[];
  };
  works: {
    heading: string;
    list: IWork[];
  };
  about: IHomePageAboutUs;
  ["ai-solutions"]: IHomePageAiSolutions;
  products: IHomePageProducts;
  expertise: IHomePageExpertise;
  SEO: ISEO;
}

export interface IHomePageProducts {
  heading: string;
  logo: IImage;
  logoSubtitle: string;
  shortDescription: string;
  list: IProduct[];
  cta: ICTA;
}

export interface IHomePageExpertise {
  heading: string;
  shortDescription: string;
  list: {
    id: string;
    label: string;
    link: { relationTo: string; value: IIndustry };
    bgVideo: IImage;
  }[];
}
export interface IHomePageMetrics {
  title: string;
  description: string;
  metrics: IMetric[];
  cta: ICTA;
}

export interface IMetric {
  label: string;
  value: string;
}

export interface IHomePageShowreel {
  title: string;
  video: IImage;
}

export interface IHomePageAboutUs {
  heading: string;
  description: string;
  image: IImage;
  cta: ICTA;
  leftImage: IImage;
  rightImage: IImage;
}

export interface IHomePageAiSolutions {
  heading: string;
  description: string;
  shortDescription: string;
  list: { title: string; description: string }[];
}

// Contact Page Types
export interface IContactPageLanding {
  title: string;
  brochure: {
    label: string;
    link: string;
  };
}

export interface IContactPageAddress {
  address: string;
  email: string;
  phone: string;
  locationLink: string;
  image: IImage;
}

export interface IContactPageAddressSection {
  india: IContactPageAddress;
  usa: IContactPageAddress;
}

export interface IContactPageSocial {
  heading: string;
  instagram: string;
  linkedin: string;
  facebook: string;
  dribble: string;
  behance: string;
}

export interface IContactPage extends IBase {
  landing: IContactPageLanding;
  address: IContactPageAddressSection;
  social: IContactPageSocial;
  SEO: ISEO;
}

// Careers Page Types
export interface ICareerPageLanding {
  title: string;
  topDescription: string;
  bottomDescription: string;
  images: IImage[]; // exactly 5
}

export interface ICareerPositionItemTag {
  tag: string;
}

export interface ICareerPositionItem {
  title: string;
  link: string;
  tags?: ICareerPositionItemTag[];
}

export interface ICareerPositionsSection {
  heading: string;
  list: ICareerPositionItem[];
}

export interface ICareerBlockImageSection {
  image: IImage;
}

export interface ICareerWhatWeBelieveItem {
  title: string;
  description: string;
}

export interface ICareerWhatWeBelieveSection {
  heading: string;
  description: string;
  list: ICareerWhatWeBelieveItem[]; // 4
}

export interface ICareerTeamReviewItem {
  name: string;
  designation?: string;
  review: string;
  rating: number;
  image?: IImage;
}

export interface ICareerTeamReviewSection {
  list: ICareerTeamReviewItem[];
}

export interface ICareerJoinUsSection {
  heading: string;
  description?: string;
  cta: ICTA;
  images: IImage[];
}

export interface ICareerPage extends IBase {
  landing: ICareerPageLanding;
  positions: ICareerPositionsSection;
  blockImage: ICareerBlockImageSection;
  whatWeBelieve: ICareerWhatWeBelieveSection;
  teamReview: ICareerTeamReviewSection;
  joinUs: ICareerJoinUsSection;
  SEO: ISEO;
}

// Blog Page Types
export interface IBlogPageLanding {
  title: string;
  featuredBlogs: IBlog[];
}

export interface IBlogPage extends IBase {
  landing: IBlogPageLanding;
  SEO: ISEO;
}

export interface IIndustriesPage extends IBase {
  landing: IIndustriesPageLanding;
  caseStudies: {
    works: IWork[];
  };
  SEO: ISEO;
}

export interface IIndustriesPageLanding {
  title: string;
  description: string;
  image: IImage;
}

export interface IIndustriesPageList {
  title: string;
  description: string;
  image: IImage;
}

export interface IWorksPage extends IBase {
  landing: IWorksPageLanding;
  SEO: ISEO;
}

export interface IWorksPageLanding {
  title: string;
  Description: IRichText;
}

// About Page Types
export interface IAboutUsPageLanding {
  title: string;
  images: {
    left: IImage;
    center: IImage;
    right: IImage;
  };
}

export interface IAboutUsPageContent {
  heading: string;
  info: {
    description1: string;
    image1: IImage;
    description2: string;
    image2: IImage;
  };
  mission: string;
  vision: string;
  metrics: IMetric[];
}

export interface IAboutUsPageJourney {
  heading: string;
  description?: string;
  timeline: {
    year: string;
    description: string;
  }[];
}

export interface IAboutUsPageTeam {
  heading: string;
  description?: string;
  team: any[]; // Will be populated with team members
}

export interface IAboutPage extends IBase {
  landing: IAboutUsPageLanding;
  content: IAboutUsPageContent;
  journey: IAboutUsPageJourney;
  team: IAboutUsPageTeam;
  SEO: ISEO;
}

// Services Page Types
export interface IServicesPageLanding {
  title: string;
  description: string;
  video: IImage;
}

export interface IContentServicesPage {
  leftDescription: string;
  rightDescription: string;
}

export interface IHowWeDoServicesPage {
  heading: string;
  list: {
    title: string;
    description: string;
  }[];
}

export interface IServicesPage extends IBase {
  landing: IServicesPageLanding;
  content: IContentServicesPage;
  howWeDo: IHowWeDoServicesPage;
  SEO: ISEO;
}

export interface IAiSolutionPage extends IBase {
  landing: IAiSolutionPageLanding;
  content: IAiSolutionPageContent;
  aiModels: {
    models: IAiSolutionPageModels[];
  };
  caseStudies: {
    works: IWork[];
  };
  SEO: ISEO;
}

export interface IAiSolutionPageLanding {
  title: string;
  description: string;
  video: IImage;
}

export interface IAiSolutionPageContent {
  leftDescription: string;
  rightDescription: string;
}

export interface IAiSolutionPageModels {
  title: string;
  tagline: string;
  description: string;
  video: IImage;
  slug: string;
}

// Products Page Types
export interface IProductsPageHero {
  title: string;
  image: IImage;
}

export interface IProductsPageShowreel {
  title: string;
  video: IImage;
}

export interface IProductsPageContentSection {
  tagline: string;
  details: IRichText;
}

export interface IProductsPage extends IBase {
  hero: IProductsPageHero;
  showreel: IProductsPageShowreel;
  content: IProductsPageContentSection;
  productsList: IProduct[];
  SEO: ISEO;
}


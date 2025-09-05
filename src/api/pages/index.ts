import { FETCH } from "@api/index";
import type {
  IHomePage,
  IContactPage,
  ICareerPage,
  IBlogPage,
  IIndustriesPage,
  IWorksPage,
  IHomePageMetrics,
  IAboutPage,
  IServicesPage,
  IAiSolutionPage,
  IProductsPage,
} from "./types";

export const getHomePage = async () => {
  const data: IHomePage = await FETCH(`/api/globals/homePage`);
  return data;
};

export const getHomepageMetrics = async (): Promise<{
  metrics: IHomePageMetrics;
}> => {
  const data: IHomePage = await FETCH(`/api/globals/homePage`);
  return { metrics: data.metrics };
};

export const getContactPage = async () => {
  const data: IContactPage = await FETCH(`/api/globals/contactPage`);
  return data;
};

export const getCareerPage = async () => {
  const data: ICareerPage = await FETCH(`/api/globals/careerPage`);
  return data;
};

export const getBlogPage = async () => {
  const data: IBlogPage = await FETCH(
    `/api/globals/blogPage?populate[landing][featuredBlogs][populate][category]=true`,
  );
  return data;
};

export const getIndustriesPage = async () => {
  const data: IIndustriesPage = await FETCH(
    `/api/globals/industriesPage?populate[caseStudies][populate][works]=true`,
  );
  return data;
};

export const getWorksPage = async () => {
  const data: IWorksPage = await FETCH(`/api/globals/worksPage`);
  return data;
};

export const getAboutUsPage = async () => {
  const data: IAboutPage = await FETCH(`/api/globals/aboutPage`);
  return data;
};

export const getServicesPage = async () => {
  const data: IServicesPage = await FETCH(`/api/globals/servicesPage`);
  return data;
};

export const getAiSolutionPage = async () => {
  const data: IAiSolutionPage = await FETCH(
    `/api/globals/aiPage?populate[caseStudies][populate][works]=true`,
  );
  return data;
};

export const getProductsPage = async (): Promise<IProductsPage> => {
  const raw = await FETCH(`/api/globals/productPage/`);
  // Map CMS shape { products: { products: IProduct[] } } -> productsList: IProduct[]
  const productsList = (raw?.products?.products as unknown as IProductsPage["productsList"]) || [];
  const mapped: IProductsPage = {
    ...(raw as IProductsPage),
    productsList,
  };
  return mapped;
};

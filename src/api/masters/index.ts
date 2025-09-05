import type { IPaginatedResponse } from "@api/types";
import { FETCH } from "../index";
import type {
  IClient,
  IService,
  ISubService,
  IBlog,
  IBlogCategory,
  IIndustry,
  IWork,
  ITeamMember,
  IProduct,
  IAiModel,
} from "./types";

export const services = {
  getAll: async () => {
    const data: IPaginatedResponse<IService> = await FETCH(
      "/api/services?limit=100",
    );
    return data;
  },
  getAllWithWorks: async () => {
    const data: IPaginatedResponse<IService> = await FETCH(
      "/api/services?limit=100&depth=2",
    );
    return data;
  },
  getAllSlugs: async () => {
    const data: IPaginatedResponse<{
      slug: string;
      id: string;
      title: string;
      subServices: { slug: string; id: string }[];
    }> = await FETCH(
      "/api/services?limit=100&select[slug]=true&select[title]=true&select[subServices]=true&populate[subServices][slug]=true",
    );
    return data.docs;
  },
  getBySlug: async (slug: string) => {
    const data: IPaginatedResponse<IService> = await FETCH(
      `/api/services?where[slug][equals]=${slug}&limit=1`,
    );
    return data.docs[0];
  },
};

export const subServices = {
  getAll: async () => {
    const data: IPaginatedResponse<ISubService> = await FETCH(
      "/api/subServices?limit=100",
    );
    return data;
  },
  getBySlug: async (slug: string) => {
    const data: IPaginatedResponse<ISubService> = await FETCH(
      `/api/subServices?where[slug][equals]=${slug}&limit=1`,
    );
    return data.docs[0];
  },
  getAllSlugs: async () => {
    const data: IPaginatedResponse<{ slug: string; id: string }> = await FETCH(
      "/api/subServices?select[slug]=true&limit=100",
    );
    return data.docs;
  },
};

export const clients = {
  getAll: async () => {
    const data: IPaginatedResponse<IClient> = await FETCH(
      "/api/clients?limit=100",
    );
    return data;
  },
};

export const blogs = {
  getAll: async () => {
    const data: IPaginatedResponse<IBlog> = await FETCH(
      "/api/blogs?limit=100&populate[category]=true",
    );
    return data;
  },
  getBySlug: async (slug: string) => {
    const data: IPaginatedResponse<IBlog> = await FETCH(
      `/api/blogs?where[slug][equals]=${slug}&limit=1&populate[category]=true`,
    );
    return data.docs[0];
  },
  getAllSlugs: async () => {
    const data: IPaginatedResponse<{ slug: string; id: string }> = await FETCH(
      "/api/blogs?select[slug]=true&limit=100",
    );
    return data.docs;
  },
};

export const blogCategories = {
  getAll: async () => {
    const data: IPaginatedResponse<IBlogCategory> = await FETCH(
      "/api/blog-categories?limit=100",
    );
    return data;
  },
};

export const industries = {
  getAll: async () => {
    const data: IPaginatedResponse<IIndustry> = await FETCH(
      "/api/industries?limit=100",
    );
    return data;
  },
  getAllSlugs: async () => {
    const data: IPaginatedResponse<{
      slug: string;
      id: string;
      title: string;
    }> = await FETCH(
      "/api/industries?select[slug]=true&select[title]=true&limit=100",
    );
    return data.docs;
  },
  getBySlug: async (slug: string) => {
    const data: IPaginatedResponse<IIndustry> = await FETCH(
      `/api/industries?where[slug][equals]=${slug}&limit=1`,
    );
    return data.docs[0];
  },
  getByIds: async (ids: string[]) => {
    const data: IPaginatedResponse<IIndustry> = await FETCH(
      `/api/industries?where[id][in]=${ids.join(",")}&limit=100`,
    );
    return data.docs;
  },
};

export const works = {
  getAll: async () => {
    const data: IPaginatedResponse<IWork> = await FETCH("/api/works?limit=100");
    return data;
  },
};

export const teamMembers = {
  getAll: async () => {
    const data: IPaginatedResponse<ITeamMember> = await FETCH(
      "/api/team-members?limit=100",
    );
    return data;
  },
};

export const aiModels = {
  getAll: async () => {
    const data: IPaginatedResponse<IAiModel> = await FETCH(
      "/api/ai-models?limit=100",
    );
    return data;
  },
  getBySlug: async (slug: string) => {
    const data: IPaginatedResponse<IAiModel> = await FETCH(
      `/api/ai-models?where[slug][equals]=${slug}&limit=1`,
    );
    return data.docs[0];
  },
  getAllSlugs: async () => {
    const data: IPaginatedResponse<{
      slug: string;
      id: string;
      title: string;
    }> = await FETCH(
      "/api/ai-models?select[slug]=true&select[title]=true&limit=100",
    );
    return data.docs;
  },
};

export const products = {
  getAll: async () => {
    const data: IPaginatedResponse<IProduct> = await FETCH(
      "/api/products?limit=100",
    );
    return data;
  },
};


export interface IPaginatedResponse<T> {
  docs: T[];
  totalDocs: number;
  limit: number;
  totalPages: number;
  page: number;
  pagingCounter: number;
  hasPrevPage: boolean;
  hasNextPage: boolean;
  prevPage: number | null;
  nextPage: number | null;
}

export interface IBase {
  createdAt: string;
  updatedAt: string;
  id: string;
}

export interface IImage extends IBase {
  alt: string;
  filename: string;
  mimeType: string;
  filesize: number;
  width: number;
  height: number;
  focalX: number;
  focalY: number;
  url: string;
  thumbnailURL: string | null;
  videoPoster: IImage | null;
}

export interface IRichText {
  root: IRichTextContent;
}

export interface IRichTextContent {
  children: IRichTextContent[];
  direction: string;
  format: string;
  indent: number;
  type: string;
  version: number;
}

export interface ICTA {
  label: string;
  link: string;
}

export interface ITestimonial {
  author: string;
  review: string;
  authorDesignation: string;
  authorImage: IImage;
  logo: IImage;
}

export interface ISEO {
  title: string;
  description: string;
}


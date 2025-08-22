type CourseDataType = {
  id: number;
  date: string;
  date_gmt: string;
  guid: {
    rendered: string;
  };
  modified: string;
  modified_gmt: string;
  slug: string;
  status: string;
  type: string;
  link: string;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
    protected: boolean;
  };
  author: number;
  featured_media: number;
  featured_media_data: any;
  menu_order: number;
  template: string;
  ld_course_category: number[];
  course_price: string;
  course_price_type: string;
  'total_sfwd-courses': string;
  process?: {
    progress_percentage: number;
    completed_steps: number;
    total_steps: number;
  };
};

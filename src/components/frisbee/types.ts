export type Chapter = {
  year: string;
  title: string;
  text: string;
  /**
   * Photo URL. Put photos in public/frisbee/ and use
   * `${import.meta.env.BASE_URL}frisbee/your-photo.jpg` (the site lives under
   * /Portfolio/ on GitHub Pages). Leave it out to show an empty photo frame.
   */
  image?: string;
  /** describes the photo for screen readers */
  imageAlt?: string;
};

export interface FilesServiceInterface {
  /**
   * @param file
   * @param path
   * @returns File name.
   */
  upload(file: Express.Multer.File, filePath: string): Promise<string>;
  delete(filePath: string): Promise<void>;
}

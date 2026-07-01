export interface StorageStrategy {
  upload(file: any): Promise<string>;
}

export interface StorageStrategy {
  readonly name: string;
  upload(file: any): Promise<string>;
}

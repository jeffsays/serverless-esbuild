declare module 'bestzip' {
  export type BestZipOptions = {
    /** Path or paths to files and folders to include in the zip file. */
    source: string | string[];
    /** Path to the generated .zip file. */
    destination: string;
    /** Directory to resolve `source` from. Defaults to `process.cwd()`. */
    cwd?: string;
    /**
     * Follow symlinks and archive their target contents (`true`), or store them as link entries (`false`).
     * When unset, links are stored and bestzip prints a warning if any are found.
     */
    followSymLinks?: boolean;
    /** Compression level, an integer from 0 (store) to 9 (maximum). */
    level?: number;
  };

  export function bestZip(options: BestZipOptions): Promise<void>;
  export function zip(options: BestZipOptions): Promise<void>;
  export function nodeZip(options: BestZipOptions): Promise<void>;
  export function nativeZip(options: BestZipOptions): Promise<void>;
  export function hasNativeZip(): boolean;
  export function nativeZipSupportsSymlinks(): boolean;

  export default zip;
}

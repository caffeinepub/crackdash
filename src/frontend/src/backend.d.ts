import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface PotholeReport {
    id: bigint;
    timestamp: bigint;
    severity: Severity;
    photo?: ExternalBlob;
    reporter: Principal;
    location: string;
}
export enum Severity {
    red = "red",
    blue = "blue",
    green = "green"
}
export interface backendInterface {
    getLeaderBoard(): Promise<Array<[Principal, bigint]>>;
    getReports(): Promise<Array<PotholeReport>>;
    reportIssue(location: string, severity: Severity, photo: ExternalBlob | null): Promise<void>;
}

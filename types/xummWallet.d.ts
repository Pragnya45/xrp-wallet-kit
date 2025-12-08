import { Xumm } from "xumm";
import type { ResolvedFlow } from "xumm-oauth2-pkce";
export declare function xummInit(apiKey: string): Promise<{
    xummClient: Xumm;
    activeSession: ResolvedFlow | Error | undefined;
}>;
export declare function signedXummTransaction(xummInstance: Xumm, transaction: any): Promise<any | undefined>;
export declare function xummDisconnect(xummInstance: Xumm): Promise<void>;
export declare function openPopWindow(url: string, height: number, width: number): void;

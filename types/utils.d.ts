import * as XRPL from "xrpl";
import { EsupportedWallet } from "./types/enums";
export declare function XrplInstance(serverUri?: string): Promise<XRPL.Client>;
export declare function formatTxResponse(params: any, wallet: EsupportedWallet): Promise<{
    hash: string;
} | any>;

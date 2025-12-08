import { IsInstalledResponse, GetAddressResponse, GetNetworkResponse } from "@gemwallet/api";
import * as XRPL from "xrpl";
export interface WalletInitResponse {
    isInstalled: boolean;
    publicKey?: string;
    currentNetwork?: any;
}
export declare function gemWalletInit(): Promise<{
    isInstalled: () => Promise<IsInstalledResponse>;
    publicKey: GetAddressResponse;
    currentNetwork: GetNetworkResponse;
}>;
export declare function signGemTransaction(transaction: XRPL.Transaction): Promise<import("@gemwallet/api").SubmitTransactionResponse>;

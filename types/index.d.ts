export * from "./types/constants";
export * from "./types/enums";
import { Xumm } from "xumm";
import type { ResolvedFlow } from "xumm-oauth2-pkce";
import { IsInstalledResponse, GetAddressResponse, GetNetworkResponse } from "@gemwallet/api";
import { SessionTypes } from "@walletconnect/types";
import { EsupportedWallet } from "./types/enums";
import { Networks } from "./types/enums";
export declare class XRPLKit {
    private selectedWallet;
    private network;
    private Client;
    private Session;
    constructor(selectedWallet: EsupportedWallet, network: Networks);
    addNetwork(network: Networks): void;
    addWallet(wallet: EsupportedWallet): void;
    connectKitToWallet(projectId?: string, apiKey?: string): Promise<{
        xummClient: Xumm;
        activeSession: Error | ResolvedFlow | undefined;
    } | {
        isInstalled: () => Promise<IsInstalledResponse>;
        publicKey: GetAddressResponse;
        currentNetwork: GetNetworkResponse;
    } | {
        client: any;
        activeSession: SessionTypes.Struct;
    }>;
    signTransaction(transaction: any): Promise<{
        hash: string | any;
    }>;
    disconnect(): Promise<void>;
    getSelectedWallet(): Promise<EsupportedWallet>;
    getNetwork(): {
        name: string;
        networkWss: string;
        walletconnectId: string;
        rpc: string;
    } | {
        name: string;
        networkWss: string;
        walletconnectId: string;
        rpc: string;
    } | {
        name: string;
        networkWss: string;
        walletconnectId: string;
        rpc: string;
    };
}

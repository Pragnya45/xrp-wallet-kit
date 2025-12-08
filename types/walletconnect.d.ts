import SignClient from "@walletconnect/sign-client";
import { ISignClient } from "@walletconnect/types/dist/types/sign-client/client";
import { SessionTypes } from "@walletconnect/types";
export interface IWallectConnectRequestParams {
    client: ISignClient;
    topic: string;
    request: any;
    chainId: string;
}
export declare enum EwalletConnectSupportedMethod {
    SINGLE_SIGN = "xrpl_signTransaction",
    MULTI_SIG_SIGN = "xrpl_signTransactionFor"
}
export declare function walletConnectInit(projectId: string, network: any): Promise<{
    client: SignClient;
    activeSession: SessionTypes.Struct;
} | undefined>;
export declare function signWalletConnectTx(params: IWallectConnectRequestParams, client: ISignClient): Promise<unknown>;
export declare function walletConnectDisconnect(activeSession: any): Promise<void>;

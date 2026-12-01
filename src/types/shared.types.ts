import type { AxiosRequestConfig } from 'axios';

export type HyperliquidNetwork = 'mainnet' | 'testnet';
export type HyperliquidChain = 'Mainnet' | 'Testnet';

export type JsonPrimitive = boolean | number | string | null;
export type JsonValue =
  JsonPrimitive | JsonValue[] | { [key: string]: JsonValue };
export type JsonObject = Record<string, unknown>;

export interface Signature {
  r: string;
  s: string;
  v: number;
}

export interface TypedDataField {
  name: string;
  type: string;
}

export interface TypedDataDomain {
  chainId: bigint | number | string;
  name: string;
  verifyingContract: string;
  version: string;
}

export type TypedDataTypes = Record<string, TypedDataField[]>;

/**
 * Portable signer contract used by the SDK.
 *
 * ethers Wallet and most browser wallet adapters already satisfy this shape.
 */
export interface HyperliquidSigner {
  address?: string;
  getAddress?: () => Promise<string> | string;
  signTypedData: (
    domain: TypedDataDomain,
    types: TypedDataTypes,
    value: Record<string, unknown>,
  ) => Promise<string>;
}

/**
 * Parameters passed to a viem style signTypedData call.
 */
export interface ViemSignTypedDataParameters {
  domain: {
    chainId: number;
    name: string;
    verifyingContract: `0x${string}`;
    version: string;
  };
  message: Record<string, unknown>;
  primaryType: string;
  types: TypedDataTypes;
}

/**
 * A viem account or wallet client.
 *
 * This matches a viem LocalAccount, such as one from privateKeyToAccount() or
 * from a wallet service like Privy or Turnkey, and a viem WalletClient created
 * with an account. viem itself is not a dependency of this SDK.
 */
export interface ViemSigner {
  account?: { address: `0x${string}` };
  address?: string;
  signTypedData(parameters: ViemSignTypedDataParameters): Promise<string>;
  /** 'local' for a viem LocalAccount, 'walletClient' for a WalletClient. */
  type: string;
}

/**
 * Any signer accepted by the SDK: a HyperliquidSigner or a viem account or
 * wallet client.
 */
export type HyperliquidSignerInput = HyperliquidSigner | ViemSigner;

export interface NonceProvider {
  nextNonce(signerAddress: string): Promise<number> | number;
}

export type RestClientNetworkOptions = Omit<
  AxiosRequestConfig,
  'baseURL' | 'data' | 'method' | 'url'
>;

export interface RequestOptions {
  signal?: AbortSignal;
  timeout?: number;
}

export interface RestClientOptions {
  accountAddress?: string;
  assetCacheTtlMs?: number;
  baseUrl?: string;
  keepAlive?: boolean;
  keepAliveMsecs?: number;
  nonceProvider?: NonceProvider;
  privateKey?: string;
  signer?: HyperliquidSignerInput;
  testnet?: boolean;
  vaultAddress?: string;
}

export interface ExchangeRequestEnvelope<Action = JsonObject> {
  action: Action;
  expiresAfter: number | null;
  nonce: number;
  signature: Signature;
  vaultAddress: string | null;
}

export interface BuilderCode {
  b: string;
  f: number;
}

export interface UserSignedActionDefinition {
  payloadTypes: TypedDataField[];
  primaryType: string;
}

export interface UserSignedActionInput {
  [key: string]: unknown;
  type: string;
}

export interface UserSignedActionOptions {
  nonce?: number;
  payloadMultiSigUser?: string;
  outerSigner?: string;
}

export interface L1ActionOptions {
  expiresAfter?: number;
  nonce?: number;
  vaultAddress?: string | null;
}

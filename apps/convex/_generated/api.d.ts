/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as auth from "../auth.js";
import type * as auth_private_admin_roles from "../auth/private/admin_roles.js";
import type * as auth_private_helpers from "../auth/private/helpers.js";
import type * as auth_public_mutations from "../auth/public/mutations.js";
import type * as auth_public_queries from "../auth/public/queries.js";
import type * as http from "../http.js";
import type * as orders_public_mutations from "../orders/public/mutations.js";
import type * as orders_public_queries from "../orders/public/queries.js";
import type * as products_private_operations from "../products/private/operations.js";
import type * as products_public_mutations from "../products/public/mutations.js";
import type * as products_public_queries from "../products/public/queries.js";
import type * as seed from "../seed.js";
import type * as settings_public_mutations from "../settings/public/mutations.js";
import type * as settings_public_queries from "../settings/public/queries.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  auth: typeof auth;
  "auth/private/admin_roles": typeof auth_private_admin_roles;
  "auth/private/helpers": typeof auth_private_helpers;
  "auth/public/mutations": typeof auth_public_mutations;
  "auth/public/queries": typeof auth_public_queries;
  http: typeof http;
  "orders/public/mutations": typeof orders_public_mutations;
  "orders/public/queries": typeof orders_public_queries;
  "products/private/operations": typeof products_private_operations;
  "products/public/mutations": typeof products_public_mutations;
  "products/public/queries": typeof products_public_queries;
  seed: typeof seed;
  "settings/public/mutations": typeof settings_public_mutations;
  "settings/public/queries": typeof settings_public_queries;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {
  betterAuth: import("@convex-dev/better-auth/_generated/component.js").ComponentApi<"betterAuth">;
};

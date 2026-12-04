/* eslint-disable */
/* tslint:disable */
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

import {
  ControllersApiErrorResponse,
  ControllersApiSuccessServicesTraderviewWatchList,
  ControllersApiWarningResponse,
  ControllersUnauthorizedResponse,
  DtoTraderviewWatchForm,
  ServicesValidationErrorResponse,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Traderview<SecurityDataType = unknown> extends HttpClient<SecurityDataType> {
  /**
   * @description The caller's TraderView watchlist: `{user_id, rev, watches}`, watches newest first (`created_at` ms), at most 20. A watch is a `coin` and market type (`spot`), as trades and `GET /exchanges/markets` rows carry them, plus the market it was watched from (`exchange_id`, `symbol`), which the chart opens. `rev` counts the caller's changes (0 = never): a list with a higher `rev` is newer, the order `team-watch` events and team reads follow too. Requires the `teamview` beta (403 `beta_required`).
   *
   * @tags traderview, internal
   * @name WatchesList
   * @summary List my watched coins
   * @request GET:/traderview/watches
   * @secure
   */
  watchesList = (params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesTraderviewWatchList,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/traderview/watches`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Watches the coin of a market: `exchange_id` and `symbol` as `GET /exchanges/markets` lists it (else 400 `invalid_exchange_id` / `invalid_symbol`). The server derives `coin` and `spot`. Watching a coin already watched (same coin and market type) replaces its market and refreshes `created_at`. A 21st coin answers 409 `watch_limit` and changes nothing. Answers the whole list after the change, with its new `rev`, and sends it as `team-watch` to the caller's TeamView teams and own solo view. Requires the `teamview` beta (403 `beta_required`). Read-only credentials get 403.
   *
   * @tags traderview, internal
   * @name WatchesUpdate
   * @summary Watch a coin
   * @request PUT:/traderview/watches
   * @secure
   */
  watchesUpdate = (payload: DtoTraderviewWatchForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesTraderviewWatchList,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | string
      | ControllersApiErrorResponse
    >({
      path: `/traderview/watches`,
      method: "PUT",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Stops watching `coin` of market type `spot` (as the watch carries them). Watching nothing of it is no error. Answers the whole list after the change, with its new `rev`, and sends it as `team-watch`. Requires the `teamview` beta (403 `beta_required`). Read-only credentials get 403.
   *
   * @tags traderview, internal
   * @name WatchesDelete
   * @summary Unwatch a coin
   * @request DELETE:/traderview/watches
   * @secure
   */
  watchesDelete = (
    query: {
      /**
       * Coin as the watch carries it (e.g. ETH).
       * @maxLength 40
       * @example "ETH"
       */
      coin: string;
      /**
       * Spot is the watch's market type: true for spot, false for perp.
       * @example false
       */
      spot: boolean;
    },
    params: RequestParams = {},
  ) =>
    this.request<
      ControllersApiSuccessServicesTraderviewWatchList,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | string
      | ControllersApiErrorResponse
    >({
      path: `/traderview/watches`,
      method: "DELETE",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
}

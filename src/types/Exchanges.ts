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
  ControllersApiSuccessArrayServicesMarket,
  ControllersApiWarningResponse,
  ControllersExchangesListResponse,
  ControllersTickersLeanListResponse,
  ControllersTickersListResponse,
  ControllersUnauthorizedResponse,
  ServicesValidationErrorResponse,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Exchanges<SecurityDataType = unknown> extends HttpClient<SecurityDataType> {
  /**
   * @description Retrieves a list of all exchanges available for connection.
   *
   * @tags exchange
   * @name ExchangesList
   * @summary List Available Exchanges
   * @request GET:/exchanges
   * @secure
   */
  exchangesList = (params: RequestParams = {}) =>
    this.request<ControllersExchangesListResponse, ControllersUnauthorizedResponse | string>({
      path: `/exchanges`,
      method: "GET",
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Lists the listable markets of every exchange TraderView searches, without needing a connected API key. Inactive markets, dated futures, prediction outcomes and margin-tagged symbols are left out; stocks, pre-IPO, commodities and forex are listed. Sorted by exchange, then symbol. An exchange that cannot be read is left out. TraderView only: needs the `teamview` beta (admins pass), else 403 `beta_required`.
   *
   * @tags exchange
   * @name MarketsList
   * @summary Get Markets List
   * @request GET:/exchanges/markets
   * @secure
   */
  marketsList = (params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessArrayServicesMarket,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/exchanges/markets`,
      method: "GET",
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Retrieves a combined list of tickers from all of the user's connected API keys.
   *
   * @tags exchange
   * @name TickersList
   * @summary Get Tickers List
   * @request GET:/exchanges/tickers
   * @secure
   */
  tickersList = (params: RequestParams = {}) =>
    this.request<
      ControllersTickersListResponse,
      ControllersUnauthorizedResponse | string | ControllersApiErrorResponse
    >({
      path: `/exchanges/tickers`,
      method: "GET",
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Same symbol list as GET /exchanges/tickers, with each `info` row cut to TickSize, DecimalsMax and InstrumentID (omitted when the symbol is the instrument id). Row keys match the full endpoint's.
   *
   * @tags exchange
   * @name TickersLeanList
   * @summary Get Tickers List (lean)
   * @request GET:/exchanges/tickers/lean
   * @secure
   */
  tickersLeanList = (
    query?: {
      /** Read the tickers of this user's keys instead of the caller's; needs read access to that user */
      user_id?: number;
    },
    params: RequestParams = {},
  ) =>
    this.request<
      ControllersTickersLeanListResponse,
      ServicesValidationErrorResponse | ControllersUnauthorizedResponse | string | ControllersApiErrorResponse
    >({
      path: `/exchanges/tickers/lean`,
      method: "GET",
      query: query,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
}

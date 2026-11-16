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
  ControllersApiSuccessArrayControllersPublicProfileSitemapEntry,
  ControllersApiSuccessControllersHotCoinsDetailed,
  ControllersHotCoinsResponse,
  ControllersServerStatsResponse,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Stats<SecurityDataType = unknown> extends HttpClient<SecurityDataType> {
  /**
   * @description Retrieves the trader sitemap entry set: only profiles passing the SEO index-hygiene gate (Spec 03), with a per-profile lastmod.
   *
   * @tags Stats
   * @name PpLinksList
   * @summary Get Public Profile Links
   * @request GET:/stats/pp-links
   */
  ppLinksList = (params: RequestParams = {}) =>
    this.request<ControllersApiSuccessArrayControllersPublicProfileSitemapEntry, any>({
      path: `/stats/pp-links`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * @description Retrieves public statistics for the server.
   *
   * @tags Stats
   * @name ServerList
   * @summary Get Server Statistics
   * @request GET:/stats/server
   */
  serverList = (params: RequestParams = {}) =>
    this.request<ControllersServerStatsResponse, string | ControllersApiErrorResponse>({
      path: `/stats/server`,
      method: "GET",
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Retrieves a list of 'hot' coins based on recent trading activity.
   *
   * @tags Stats
   * @name TopCoinsList
   * @summary Get Hot Coins
   * @request GET:/stats/top-coins
   */
  topCoinsList = (params: RequestParams = {}) =>
    this.request<ControllersHotCoinsResponse, string | ControllersApiErrorResponse>({
      path: `/stats/top-coins`,
      method: "GET",
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Same ranking as /stats/top-coins, plus the price context the public grid renders: the signed percentage move over that period, the last traded price, and an evenly spaced close-price sparkline for the same window. A ranked symbol whose book we do not ingest still appears, with `sparkline: []`, `change_pct: 0` and `exchange_id: 0` — the ranking counts trades our users opened anywhere, the chart only exists for the books we stream.
   *
   * @tags Stats
   * @name TopCoinsDetailedList
   * @summary Get Hot Coins With Price Context
   * @request GET:/stats/top-coins/detailed
   */
  topCoinsDetailedList = (params: RequestParams = {}) =>
    this.request<ControllersApiSuccessControllersHotCoinsDetailed, string | ControllersApiErrorResponse>({
      path: `/stats/top-coins/detailed`,
      method: "GET",
      type: ContentType.Json,
      format: "json",
      ...params,
    });
}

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
  ControllersApiSuccessArrayServicesCategory,
  ControllersApiSuccessArrayServicesOrder,
  ControllersApiSuccessArrayServicesTag,
  ControllersApiSuccessControllersUpdateDescBulkData,
  ControllersApiSuccessNoData,
  ControllersApiSuccessResponse,
  ControllersApiSuccessServicesSSETradeEventCatalog,
  ControllersApiSuccessServicesTag,
  ControllersApiSuccessServicesTagCategory,
  ControllersApiSuccessString,
  ControllersApiWarningResponse,
  ControllersGlobalChartConflictResponse,
  ControllersGlobalChartSaveResponse,
  ControllersOrdersListResponse,
  ControllersPublicTradeGroupResponse,
  ControllersPublicTradeResponse,
  ControllersTagCategoriesResponse,
  ControllersTagsResponse,
  ControllersUnauthorizedResponse,
  ControllersWindowTradesResponse,
  DtoCategoryListForm,
  DtoGlobalChartChangesForm,
  DtoGlobalChartDataForm,
  DtoTagCategoryForm,
  DtoTagCategoryListForm,
  DtoTagForm,
  DtoTagsColumnBulkUpdateForm,
  DtoTagsSortForm,
  DtoTradeChartDataForm,
  DtoTradeChartForm,
  DtoTradeDrawingForm,
  DtoTradeGroupShortLink,
  DtoTradeUpdateDescBulkForm,
  DtoTradeUpdateDescForm,
  DtoTradeUpdateTagsBulkForm,
  DtoTradeUpdateTagsForm,
  DtoTradesCategoryForm,
  DtoTradesMergeForm,
  ServicesTradeChartResponse,
  ServicesTradesListPagination,
  ServicesValidationErrorResponse,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Trades<SecurityDataType = unknown> extends HttpClient<SecurityDataType> {
  /**
   * @description Retrieves a paginated and filterable list of trades. For multiple values in a filter, repeat the query parameter (e.g., `&api_key_id=1&api_key_id=2`). Preferred tag filtering uses `tag_groups`, for example `tag_groups=[{"column":1,"ids":[10,11],"params":"all:"},{"column":2,"ids":[20],"params":"not:"}]`. Legacy `tags`/`exit_tags` remain supported but are deprecated.
   *
   * @tags trades
   * @name TradesList
   * @summary List Trades
   * @request GET:/trades/
   * @secure
   */
  tradesList = (
    query?: {
      /**
       * @min 1
       * @example 1
       */
      page?: number;
      itemsPerPage?: number;
      sortBy?: string;
      sortDesc?: boolean;
      /**
       * "1" - a leg was added while the position was losing, "0" - never.
       * "true" / "false" are accepted too. Empty - any.
       */
      addedToLoser?: "1" | "0";
      api_key_id?: number[];
      /**
       * string based params separated by ":"
       * "not:" - exclude trades with api key ids specified
       */
      api_key_id_params?: "not:";
      /** @example "0,10000" */
      avgTrades15m6h?: string;
      /** @example "0,40000" */
      avgTrades1h24h?: string;
      /**
       * Moving averages of trades
       * @example "0,1000"
       */
      avgTrades1m30m?: string;
      /** @example "0,20000" */
      avgTrades30m12h?: string;
      /** @example "0,5000" */
      avgTrades5m2h?: string;
      /** @example "0,1000000" */
      avgVolume15m6h?: string;
      /** @example "0,5000000" */
      avgVolume1h24h?: string;
      /**
       * Moving averages of volume
       * @example "0,100000"
       */
      avgVolume1m30m?: string;
      /** @example "0,2000000" */
      avgVolume30m12h?: string;
      /** @example "0,500000" */
      avgVolume5m2h?: string;
      /** @example "-0.8,0.8" */
      btcCorr1m50?: string;
      /**
       * BTC correlation [-1,1]
       * @example "-0.8,0.8"
       */
      btcCorr5m20?: string;
      /**
       * Trades by default have no category.
       * ID 1 is system category for archive trades. Excluded by default.
       */
      category?: number[];
      /**
       * string based params separated by ":"
       * "not:" - exclude trades with category ids specified
       */
      category_params?: "not:";
      /** @example "2019-01-01,2019-01-02" */
      closeBetween?: string;
      /**
       * Days of week 1=Sunday, 2=Monday, 3=Tuesday, 4=Wednesday, 5=Thursday, 6=Friday, 7=Saturday
       * @example [2]
       */
      daysOfWeek?: number[];
      /**
       * Dip before the peak, percent of MFE.
       * @example "0,50"
       */
      dipBeforePeakBetween?: string;
      /**
       * Duration specified in milliseconds
       * Example: 1000,10000 - trades with duration between 1 and 10 seconds
       */
      durationBetween?: string;
      /** @example "today" */
      durationType?:
        | "today"
        | "yesterday"
        | "past1w"
        | "past1m"
        | "past1y"
        | "1w"
        | "1m"
        | "7d"
        | "14d"
        | "30d"
        | "60d"
        | "90d"
        | "180d"
        | "365d"
        | "ytd";
      /**
       * Number of legs that grew the position.
       * @example "2,"
       */
      entryLegsBetween?: string;
      /**
       * Entry value (notional at entry) in USD.
       * @example "100,5000"
       */
      entryValueBetween?: string;
      /**
       * Number of legs that reduced the position.
       * @example "1,3"
       */
      exitLegsBetween?: string;
      /**
       * Exit type codes: 1=stop, 2=take profit, 3=limit, 4=market,
       * 5=liquidation, 6=other.
       * @example [1]
       */
      exitType?: number[];
      /** "not:" - exclude trades with the exit types specified */
      exitType_params?: "not:";
      /** Deprecated: prefer tag_groups with column=2. */
      exit_tags?: number[];
      /**
       * string based params separated by ":"
       * "not:" - exclude trades with tags specified
       * "all:" - all provided tags must be included/excluded
       * "only:" - trades with tags specified only
       * Deprecated: prefer tag_groups with column=2.
       * @example "not:all:"
       */
      exit_tags_params?: "not:" | "all:" | "not:all:" | "only:";
      /** @example "conclusion:empty" */
      extraInfo?:
        | "conclusion:empty"
        | "conclusion:not-empty"
        | "desc:empty"
        | "desc:not-empty"
        | "mentor_note:not-empty"
        | "mentor_note:empty";
      /**
       * Funding rate, e.g. "-0.01,0.01"
       * @example "-0.01,0.01"
       */
      fundingRate?: string;
      /** Used in summary widget settings */
      groupBy?: "minute" | "hour" | "month" | "date" | "week";
      /** Headers are required only for CSV export method */
      headers?: string[];
      hours_of_day?: number[];
      /**
       * string based params separated by ":"
       * "not:" - exclude trades with hours specified
       */
      hours_of_day_params?: string;
      /** @example 1 */
      id?: number;
      /** @example [1] */
      ids?: number[];
      /** "not:" - exclude the trades with the ids specified instead of selecting them */
      ids_params?: "not:";
      /** @example "0.5,1.5" */
      leverageBetween?: string;
      /** @example "-0.5,-1.5" */
      maeBetween?: string;
      /**
       * Max adverse excursion as percent of the balance at open.
       * @example "1,"
       */
      maePctBalanceBetween?: string;
      /**
       * Max adverse excursion in USD (negative).
       * @example "-500,-10"
       */
      maeUsdBetween?: string;
      /** @example "0.5,1.5" */
      mfeBetween?: string;
      /**
       * Max favourable excursion in USD.
       * @example "10,500"
       */
      mfeUsdBetween?: string;
      multiplier?: string;
      /** @example "0,2" */
      natr1m30?: string;
      /**
       * NATR
       * @example "0,2"
       */
      natr5m14?: string;
      /** @example "2019-01-01,2019-01-02" */
      openBetween?: string;
      /**
       * Peak position size in USD.
       * @example "1000,"
       */
      peakUsdBetween?: string;
      /** @example "0.5,1.5" */
      percentBetween?: string;
      /** @example "-2,2" */
      priceRange12h?: string;
      /** @example "-2,2" */
      priceRange15m?: string;
      /** @example "-2,2" */
      priceRange1h?: string;
      /**
       * Price range (normalized), e.g. "-2,2"
       * @example "-2,2"
       */
      priceRange1m?: string;
      /** @example "-2,2" */
      priceRange24h?: string;
      /** @example "-2,2" */
      priceRange2h?: string;
      /** @example "-2,2" */
      priceRange30m?: string;
      /** @example "-2,2" */
      priceRange4h?: string;
      /** @example "-2,2" */
      priceRange5m?: string;
      /** @example "-2,2" */
      priceRange6h?: string;
      profitBetween?: string;
      /** @example "0.5,1.5" */
      profitDepositBetween?: string;
      /**
       * Side-aware range "<key>:min,max" on priceRange* or fundingRate, display
       * units: value × (+1 long, −1 short). > 0 = the price moved with the
       * trade's side before entry / the trade's side pays funding. Either bound
       * may be empty. An invalid value is ignored.
       * @example "priceRange5m:0.3,"
       */
      screenerAlignedBetween?: string;
      /**
       * screener_split only: the market metric at entry the widget buckets
       * trades by (44 keys: volumeSpike*, tradesSpike*, priceRange*, natr1m30,
       * natr5m14, btcCorr1m50, btcCorr5m20, fundingRate, volume*, trades*).
       * Does not filter trades; picks the metric the Market Conditions widget
       * groups by.
       * @example "volumeSpike5m2h"
       */
      screener_metric?: string;
      side?: "LONG" | "SHORT";
      /** Select only open or only closed trades. */
      state?: 0 | 1 | 2;
      /** @example ["BTCUSDT"] */
      symbol?: string[];
      /** @example "not:" */
      symbol_params?: "not:";
      tag_columns?: number[];
      /** Deprecated for category filtering. Use repeated `tag_ids_<column>` query params instead. */
      tag_ids?: number[];
      /**
       * Deprecated for category filtering. Use `tag_params_<column>` query params instead.
       * @example "not:all:"
       */
      tag_params?: "not:" | "all:" | "not:all:" | "only:";
      /** Deprecated: prefer tag_groups with column=1. */
      tags?: number[];
      /**
       * string based params separated by ":"
       * "not:" - exclude trades with tags specified
       * "all:" - all provided tags must be included/excluded
       * "only:" - trades with tags specified only
       * Deprecated: prefer tag_groups with column=1.
       * @example "not:all:"
       */
      tags_params?: "not:" | "all:" | "not:all:" | "only:";
      /** Default value comes from user profile settings. By default is "open_time" */
      trade_time?: string;
      /** @example "0,150000" */
      trades12h?: string;
      /** @example "0,10000" */
      trades15m?: string;
      /** @example "0,40000" */
      trades1h?: string;
      /**
       * Trades count per window
       * @example "0,1000"
       */
      trades1m?: string;
      /** @example "0,200000" */
      trades24h?: string;
      /** @example "0,60000" */
      trades2h?: string;
      /** @example "0,20000" */
      trades30m?: string;
      /** @example "0,80000" */
      trades4h?: string;
      /** @example "0,5000" */
      trades5m?: string;
      /** @example "0,100000" */
      trades6h?: string;
      /** @example "50," */
      tradesSpike15m6h?: string;
      /** @example "50," */
      tradesSpike1h24h?: string;
      /**
       * Trades spikes: signed % change of the short window's trade count vs its
       * average over the longer window (0 = average, 150 = +150 %, -100 = no
       * trades). "50," = at least +50 %.
       * @example "50,"
       */
      tradesSpike1m30m?: string;
      /** @example "50," */
      tradesSpike30m12h?: string;
      /** @example "50," */
      tradesSpike5m2h?: string;
      /** @example 1 */
      user_id?: number;
      /** @example "0,20000000" */
      volume12h?: string;
      /** @example "0,1000000" */
      volume15m?: string;
      /** @example "0,5000000" */
      volume1h?: string;
      /**
       * Volumes (USD or native units—match your backend), counts per window
       * @example "0,100000"
       */
      volume1m?: string;
      /** @example "0,30000000" */
      volume24h?: string;
      /** @example "0,8000000" */
      volume2h?: string;
      /** @example "0,2000000" */
      volume30m?: string;
      /** @example "0,12000000" */
      volume4h?: string;
      /** @example "0,500000" */
      volume5m?: string;
      /** @example "0,16000000" */
      volume6h?: string;
      /**
       * Turnover in USD - including all buy and sell orders value
       * @example "0.5,1.5"
       */
      volumeBetween?: string;
      volumeFrom?: number;
      /** @example "50," */
      volumeSpike15m6h?: string;
      /** @example "50," */
      volumeSpike1h24h?: string;
      /**
       * Volume spikes: signed % change of the short window's volume vs its
       * average over the longer window (0 = average, 150 = +150 %, -100 = no
       * volume). "50," = at least +50 %. volumeSpike1h24h is currently not
       * populated (every trade has 0).
       * @example "50,"
       */
      volumeSpike1m30m?: string;
      /** @example "50," */
      volumeSpike30m12h?: string;
      /** @example "50," */
      volumeSpike5m2h?: string;
      volumeTo?: number;
      /**
       * By default archive trades are not included. If you want to include them,
       * set this to true. Or set category id to 1 (Archive ID).
       */
      with_archive?: boolean;
    },
    params: RequestParams = {},
  ) =>
    this.request<ServicesTradesListPagination, ControllersUnauthorizedResponse | string | ControllersApiErrorResponse>({
      path: `/trades/`,
      method: "GET",
      query: query,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Moves all of the user's trades to the archive category.
   *
   * @tags trades
   * @name ArchiveAllCreate
   * @summary Archive All Trades
   * @request POST:/trades/archive-all
   * @secure
   */
  archiveAllCreate = (params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessNoData,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/archive-all`,
      method: "POST",
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Retrieves a comprehensive list of categories, including a default archive category. The default archive category cannot be modified or deleted.
   *
   * @tags trades
   * @name CategoriesList
   * @summary Retrieve a list of categories
   * @request GET:/trades/categories
   * @secure
   */
  categoriesList = (params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessArrayServicesCategory,
      ControllersUnauthorizedResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/categories`,
      method: "GET",
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Allows for the bulk update of categories.
   *
   * @tags trades
   * @name CategoriesCreate
   * @summary Update multiple categories
   * @request POST:/trades/categories
   * @secure
   */
  categoriesCreate = (payload: DtoCategoryListForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessArrayServicesCategory,
      ControllersUnauthorizedResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/categories`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Updates the details of a specific category identified by its ID.
   *
   * @tags trades
   * @name CategoriesCreate2
   * @summary Update an existing category
   * @request POST:/trades/categories/{id}
   * @originalName categoriesCreate
   * @duplicate
   * @secure
   */
  categoriesCreate2 = (id: number, payload: DtoCategoryListForm, params: RequestParams = {}) =>
    this.request<ControllersApiSuccessResponse, ControllersUnauthorizedResponse | string | ControllersApiErrorResponse>(
      {
        path: `/trades/categories/${id}`,
        method: "POST",
        body: payload,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      },
    );
  /**
   * @description Deletes a specific category identified by its ID. The default archive category cannot be deleted.
   *
   * @tags trades
   * @name CategoriesDelete
   * @summary Delete a category
   * @request DELETE:/trades/categories/{id}
   * @secure
   */
  categoriesDelete = (id: number, params: RequestParams = {}) =>
    this.request<ControllersApiSuccessResponse, ControllersUnauthorizedResponse | string | ControllersApiErrorResponse>(
      {
        path: `/trades/categories/${id}`,
        method: "DELETE",
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      },
    );
  /**
   * @description Retrieves the user's trades and their orders for one exchange and up to two symbols that overlap the window: opened before `to` and closed after `from`, or still open. Every non-frozen key of the user on that exchange is included, including deleted keys (Tiger / WLC and Bybit demo keys count for their underlying exchange); no key gives an empty list. Independent of the open/close anchor setting. Oldest first. `to - from` is at most 31 days; at most 5000 trades (the newest), `truncated` is true when more exist. TraderView only: needs the `teamview` beta (admins pass), else 403 `beta_required`.
   *
   * @tags trades
   * @name ChartWindowList
   * @summary Get Trades Overlapping a Chart Window
   * @request GET:/trades/chart-window
   * @secure
   */
  chartWindowList = (
    query: {
      exchange_id: number;
      from: number;
      /**
       * @maxItems 2
       * @minItems 1
       */
      symbols: string[];
      to: number;
    },
    params: RequestParams = {},
  ) =>
    this.request<
      ControllersOrdersListResponse,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | string
      | ControllersApiErrorResponse
    >({
      path: `/trades/chart-window`,
      method: "GET",
      query: query,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Retrieves the list of orders placed on a specific day.
   *
   * @tags trades
   * @name DayOrdersList
   * @summary Get Orders for a Full Day
   * @request GET:/trades/day/orders
   * @secure
   */
  dayOrdersList = (
    query: {
      api_key_id: number;
      date: string;
      symbol: string;
    },
    params: RequestParams = {},
  ) =>
    this.request<
      ControllersOrdersListResponse,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/day/orders`,
      method: "GET",
      query: query,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Exports a list of trades to a file (e.g., CSV) based on the provided filters. For multiple values, repeat the query parameter. Preferred tag filtering uses `tag_groups`, for example `tag_groups=[{"column":1,"ids":[10,11],"params":"all:"},{"column":2,"ids":[20],"params":"not:"}]`. Legacy `tags`/`exit_tags` remain supported but are deprecated.
   *
   * @tags trades
   * @name ExportDetail
   * @summary Export Trades to File
   * @request GET:/trades/export/{format}
   * @secure
   */
  exportDetail = (
    format: string,
    query?: {
      /** Sort by field */
      sortBy?: string;
      /**
       * Descending order
       * @default true
       */
      sortDesc?: boolean;
      /**
       * "1" - a leg was added while the position was losing, "0" - never.
       * "true" / "false" are accepted too. Empty - any.
       */
      addedToLoser?: "1" | "0";
      api_key_id?: number[];
      /**
       * string based params separated by ":"
       * "not:" - exclude trades with api key ids specified
       */
      api_key_id_params?: "not:";
      /** @example "0,10000" */
      avgTrades15m6h?: string;
      /** @example "0,40000" */
      avgTrades1h24h?: string;
      /**
       * Moving averages of trades
       * @example "0,1000"
       */
      avgTrades1m30m?: string;
      /** @example "0,20000" */
      avgTrades30m12h?: string;
      /** @example "0,5000" */
      avgTrades5m2h?: string;
      /** @example "0,1000000" */
      avgVolume15m6h?: string;
      /** @example "0,5000000" */
      avgVolume1h24h?: string;
      /**
       * Moving averages of volume
       * @example "0,100000"
       */
      avgVolume1m30m?: string;
      /** @example "0,2000000" */
      avgVolume30m12h?: string;
      /** @example "0,500000" */
      avgVolume5m2h?: string;
      /** @example "-0.8,0.8" */
      btcCorr1m50?: string;
      /**
       * BTC correlation [-1,1]
       * @example "-0.8,0.8"
       */
      btcCorr5m20?: string;
      /**
       * Trades by default have no category.
       * ID 1 is system category for archive trades. Excluded by default.
       */
      category?: number[];
      /**
       * string based params separated by ":"
       * "not:" - exclude trades with category ids specified
       */
      category_params?: "not:";
      /** @example "2019-01-01,2019-01-02" */
      closeBetween?: string;
      /**
       * Days of week 1=Sunday, 2=Monday, 3=Tuesday, 4=Wednesday, 5=Thursday, 6=Friday, 7=Saturday
       * @example [2]
       */
      daysOfWeek?: number[];
      /**
       * Dip before the peak, percent of MFE.
       * @example "0,50"
       */
      dipBeforePeakBetween?: string;
      /**
       * Duration specified in milliseconds
       * Example: 1000,10000 - trades with duration between 1 and 10 seconds
       */
      durationBetween?: string;
      /** @example "today" */
      durationType?:
        | "today"
        | "yesterday"
        | "past1w"
        | "past1m"
        | "past1y"
        | "1w"
        | "1m"
        | "7d"
        | "14d"
        | "30d"
        | "60d"
        | "90d"
        | "180d"
        | "365d"
        | "ytd";
      /**
       * Number of legs that grew the position.
       * @example "2,"
       */
      entryLegsBetween?: string;
      /**
       * Entry value (notional at entry) in USD.
       * @example "100,5000"
       */
      entryValueBetween?: string;
      /**
       * Number of legs that reduced the position.
       * @example "1,3"
       */
      exitLegsBetween?: string;
      /**
       * Exit type codes: 1=stop, 2=take profit, 3=limit, 4=market,
       * 5=liquidation, 6=other.
       * @example [1]
       */
      exitType?: number[];
      /** "not:" - exclude trades with the exit types specified */
      exitType_params?: "not:";
      /** Deprecated: prefer tag_groups with column=2. */
      exit_tags?: number[];
      /**
       * string based params separated by ":"
       * "not:" - exclude trades with tags specified
       * "all:" - all provided tags must be included/excluded
       * "only:" - trades with tags specified only
       * Deprecated: prefer tag_groups with column=2.
       * @example "not:all:"
       */
      exit_tags_params?: "not:" | "all:" | "not:all:" | "only:";
      /** @example "conclusion:empty" */
      extraInfo?:
        | "conclusion:empty"
        | "conclusion:not-empty"
        | "desc:empty"
        | "desc:not-empty"
        | "mentor_note:not-empty"
        | "mentor_note:empty";
      /**
       * Funding rate, e.g. "-0.01,0.01"
       * @example "-0.01,0.01"
       */
      fundingRate?: string;
      /** Used in summary widget settings */
      groupBy?: "minute" | "hour" | "month" | "date" | "week";
      /** Headers are required only for CSV export method */
      headers?: string[];
      hours_of_day?: number[];
      /**
       * string based params separated by ":"
       * "not:" - exclude trades with hours specified
       */
      hours_of_day_params?: string;
      /** @example 1 */
      id?: number;
      /** @example [1] */
      ids?: number[];
      /** "not:" - exclude the trades with the ids specified instead of selecting them */
      ids_params?: "not:";
      /** @example "0.5,1.5" */
      leverageBetween?: string;
      /** @example "-0.5,-1.5" */
      maeBetween?: string;
      /**
       * Max adverse excursion as percent of the balance at open.
       * @example "1,"
       */
      maePctBalanceBetween?: string;
      /**
       * Max adverse excursion in USD (negative).
       * @example "-500,-10"
       */
      maeUsdBetween?: string;
      /** @example "0.5,1.5" */
      mfeBetween?: string;
      /**
       * Max favourable excursion in USD.
       * @example "10,500"
       */
      mfeUsdBetween?: string;
      multiplier?: string;
      /** @example "0,2" */
      natr1m30?: string;
      /**
       * NATR
       * @example "0,2"
       */
      natr5m14?: string;
      /** @example "2019-01-01,2019-01-02" */
      openBetween?: string;
      /**
       * Peak position size in USD.
       * @example "1000,"
       */
      peakUsdBetween?: string;
      /** @example "0.5,1.5" */
      percentBetween?: string;
      /** @example "-2,2" */
      priceRange12h?: string;
      /** @example "-2,2" */
      priceRange15m?: string;
      /** @example "-2,2" */
      priceRange1h?: string;
      /**
       * Price range (normalized), e.g. "-2,2"
       * @example "-2,2"
       */
      priceRange1m?: string;
      /** @example "-2,2" */
      priceRange24h?: string;
      /** @example "-2,2" */
      priceRange2h?: string;
      /** @example "-2,2" */
      priceRange30m?: string;
      /** @example "-2,2" */
      priceRange4h?: string;
      /** @example "-2,2" */
      priceRange5m?: string;
      /** @example "-2,2" */
      priceRange6h?: string;
      profitBetween?: string;
      /** @example "0.5,1.5" */
      profitDepositBetween?: string;
      /**
       * Side-aware range "<key>:min,max" on priceRange* or fundingRate, display
       * units: value × (+1 long, −1 short). > 0 = the price moved with the
       * trade's side before entry / the trade's side pays funding. Either bound
       * may be empty. An invalid value is ignored.
       * @example "priceRange5m:0.3,"
       */
      screenerAlignedBetween?: string;
      /**
       * screener_split only: the market metric at entry the widget buckets
       * trades by (44 keys: volumeSpike*, tradesSpike*, priceRange*, natr1m30,
       * natr5m14, btcCorr1m50, btcCorr5m20, fundingRate, volume*, trades*).
       * Does not filter trades; picks the metric the Market Conditions widget
       * groups by.
       * @example "volumeSpike5m2h"
       */
      screener_metric?: string;
      side?: "LONG" | "SHORT";
      /** Select only open or only closed trades. */
      state?: 0 | 1 | 2;
      /** @example ["BTCUSDT"] */
      symbol?: string[];
      /** @example "not:" */
      symbol_params?: "not:";
      tag_columns?: number[];
      /** Deprecated for category filtering. Use repeated `tag_ids_<column>` query params instead. */
      tag_ids?: number[];
      /**
       * Deprecated for category filtering. Use `tag_params_<column>` query params instead.
       * @example "not:all:"
       */
      tag_params?: "not:" | "all:" | "not:all:" | "only:";
      /** Deprecated: prefer tag_groups with column=1. */
      tags?: number[];
      /**
       * string based params separated by ":"
       * "not:" - exclude trades with tags specified
       * "all:" - all provided tags must be included/excluded
       * "only:" - trades with tags specified only
       * Deprecated: prefer tag_groups with column=1.
       * @example "not:all:"
       */
      tags_params?: "not:" | "all:" | "not:all:" | "only:";
      /** Default value comes from user profile settings. By default is "open_time" */
      trade_time?: string;
      /** @example "0,150000" */
      trades12h?: string;
      /** @example "0,10000" */
      trades15m?: string;
      /** @example "0,40000" */
      trades1h?: string;
      /**
       * Trades count per window
       * @example "0,1000"
       */
      trades1m?: string;
      /** @example "0,200000" */
      trades24h?: string;
      /** @example "0,60000" */
      trades2h?: string;
      /** @example "0,20000" */
      trades30m?: string;
      /** @example "0,80000" */
      trades4h?: string;
      /** @example "0,5000" */
      trades5m?: string;
      /** @example "0,100000" */
      trades6h?: string;
      /** @example "50," */
      tradesSpike15m6h?: string;
      /** @example "50," */
      tradesSpike1h24h?: string;
      /**
       * Trades spikes: signed % change of the short window's trade count vs its
       * average over the longer window (0 = average, 150 = +150 %, -100 = no
       * trades). "50," = at least +50 %.
       * @example "50,"
       */
      tradesSpike1m30m?: string;
      /** @example "50," */
      tradesSpike30m12h?: string;
      /** @example "50," */
      tradesSpike5m2h?: string;
      /** @example 1 */
      user_id?: number;
      /** @example "0,20000000" */
      volume12h?: string;
      /** @example "0,1000000" */
      volume15m?: string;
      /** @example "0,5000000" */
      volume1h?: string;
      /**
       * Volumes (USD or native units—match your backend), counts per window
       * @example "0,100000"
       */
      volume1m?: string;
      /** @example "0,30000000" */
      volume24h?: string;
      /** @example "0,8000000" */
      volume2h?: string;
      /** @example "0,2000000" */
      volume30m?: string;
      /** @example "0,12000000" */
      volume4h?: string;
      /** @example "0,500000" */
      volume5m?: string;
      /** @example "0,16000000" */
      volume6h?: string;
      /**
       * Turnover in USD - including all buy and sell orders value
       * @example "0.5,1.5"
       */
      volumeBetween?: string;
      volumeFrom?: number;
      /** @example "50," */
      volumeSpike15m6h?: string;
      /** @example "50," */
      volumeSpike1h24h?: string;
      /**
       * Volume spikes: signed % change of the short window's volume vs its
       * average over the longer window (0 = average, 150 = +150 %, -100 = no
       * volume). "50," = at least +50 %. volumeSpike1h24h is currently not
       * populated (every trade has 0).
       * @example "50,"
       */
      volumeSpike1m30m?: string;
      /** @example "50," */
      volumeSpike30m12h?: string;
      /** @example "50," */
      volumeSpike5m2h?: string;
      volumeTo?: number;
      /**
       * By default archive trades are not included. If you want to include them,
       * set this to true. Or set category id to 1 (Archive ID).
       */
      with_archive?: boolean;
    },
    params: RequestParams = {},
  ) =>
    this.request<void, ControllersUnauthorizedResponse | string | ControllersApiErrorResponse>({
      path: `/trades/export/${format}`,
      method: "GET",
      query: query,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Saves chart drawings that apply globally to a specific ticker. Send the `version` from the last load (POST /analyzer/{symbol}/chart-data) or save. If another save has moved the drawings since, nothing is written and the answer is 409 with the stored `data` and `version`. Without `version` the save overwrites. `api_key_id` is optional and ignored. TeamView: optional `producer_id` with `epoch` and `last_seq` acknowledges the saving tab's relayed drawing operations (409 `stale_producer_ack` when that tab already saved a newer pair); teammates then fetch the whole set once (the save is logged as a reset).
   *
   * @tags trades
   * @name GlobalSaveChartCreate
   * @summary Save Global Chart Drawings for Ticker
   * @request POST:/trades/global/{ticker}/save-chart
   * @secure
   */
  globalSaveChartCreate = (ticker: string, payload: DtoGlobalChartDataForm, params: RequestParams = {}) =>
    this.request<
      ControllersGlobalChartSaveResponse,
      | ControllersUnauthorizedResponse
      | ControllersGlobalChartConflictResponse
      | ControllersApiWarningResponse
      | string
      | ControllersApiErrorResponse
    >({
      path: `/trades/global/${ticker}/save-chart`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Saves only what changed in the caller's global drawings for a ticker since `base_version` (the version of the last load or save): `upserts` replace the drawing with the same `id` in place or join the end, `removed` ids leave. At most 200 changes in all, an id at most once across both; a drawing is the chart's stored object (name, id of at most 64 characters, points, styles, extendData). The drawings move to `base_version + 1` and every change is logged there, so teammates fetch only the changes (`GET /teamview/teams/{id}/drawings`); `team-drawing` reaches them after the save commits. A save with no changes only acknowledges: the version stays. `producer_id`, `epoch` and `last_seq` acknowledge the saving tab's relayed operations (`POST /teamview/drawing-ops`) up to `last_seq` in `epoch`; they never move back. 409 `chart_version_conflict`: another save moved the drawings; the answer carries the stored `data` and `version`, as the full save's. 409 `needs_full_save`: the stored drawings are in an old format (an array, or a drawing without an id); save them once in full (`POST /trades/global/{ticker}/save-chart`), then send changes again. 409 `stale_producer_ack`: this tab already saved a newer (`epoch`, `last_seq`); nothing is written. 400 `too_many_drawing_changes`: over 200 changes; save the drawings in full instead. 413 when the drawings would exceed 2 MiB. Requires the `teamview` beta. Not on white-label (404).
   *
   * @tags trades, internal
   * @name GlobalSaveChartChangesCreate
   * @summary Save changes to Global Chart Drawings (TeamView)
   * @request POST:/trades/global/{ticker}/save-chart-changes
   * @secure
   */
  globalSaveChartChangesCreate = (ticker: string, payload: DtoGlobalChartChangesForm, params: RequestParams = {}) =>
    this.request<
      ControllersGlobalChartSaveResponse,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | ControllersApiErrorResponse
      | ControllersGlobalChartConflictResponse
      | string
    >({
      path: `/trades/global/${ticker}/save-chart-changes`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Merges multiple trades into one. An error is returned if the trades do not have the same API key, symbol, and side.
   *
   * @tags trades
   * @name MergeCreate
   * @summary Merge Trades
   * @request POST:/trades/merge
   * @secure
   */
  mergeCreate = (payload: DtoTradesMergeForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessNoData,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/merge`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Retrieves a group of public trades using a short URL hash.
   *
   * @tags trades
   * @name PublicGroupDetail
   * @summary Get Public Trade Group by Short URL
   * @request GET:/trades/public-group/{code}
   */
  publicGroupDetail = (code: string, params: RequestParams = {}) =>
    this.request<
      ControllersPublicTradeGroupResponse,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/public-group/${code}`,
      method: "GET",
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Retrieves a public trade using its short URL hash.
   *
   * @tags trades
   * @name PublicDetail
   * @summary Get Public Trade by Short URL
   * @request GET:/trades/public/{code}
   */
  publicDetail = (code: string, params: RequestParams = {}) =>
    this.request<
      ControllersPublicTradeResponse,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/public/${code}`,
      method: "GET",
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Retrieves kline data for a public trade's chart using its short URL hash.
   *
   * @tags trades
   * @name PublicLoadCandlesDataCreate
   * @summary Get Public Klines for Chart
   * @request POST:/trades/public/{code}/loadCandlesData
   * @deprecated
   */
  publicLoadCandlesDataCreate = (code: string, payload: DtoTradeChartForm, params: RequestParams = {}) =>
    this.request<
      ServicesTradeChartResponse,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/public/${code}/loadCandlesData`,
      method: "POST",
      body: payload,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Generates a preview image for a trade. The preview is cached and will only be regenerated if the trade was updated more than 5 minutes ago.
   *
   * @tags trades
   * @name PublicPreviewDetail
   * @summary Get Trade Preview Image
   * @request GET:/trades/public/{code}/preview
   */
  publicPreviewDetail = (code: string, params: RequestParams = {}) =>
    this.request<
      void,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/public/${code}/preview`,
      method: "GET",
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Generates a shareable short link for a group of trades, respecting the user's public profile privacy settings. The same link will be returned for the same group of trades.
   *
   * @tags trades
   * @name ShortLinkGroupCreate
   * @summary Generate Short Link for Trade Group
   * @request POST:/trades/short-link-group
   * @secure
   */
  shortLinkGroupCreate = (payload: DtoTradeGroupShortLink, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessString,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/short-link-group`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Maps trade SSE event names (trade, trade-update, trades) to their typed payloads. Partial payload: a key absent was not sent — keep your value. `orders` is absent above 1000 orders; `orders_total` then carries the count. NOT a callable HTTP endpoint — calling it returns 501.
   *
   * @tags trades, internal
   * @name SseEventsList
   * @summary SSE trade event catalog (documentation only)
   * @request GET:/trades/sse-events
   */
  sseEventsList = (params: RequestParams = {}) =>
    this.request<ControllersApiSuccessServicesSSETradeEventCatalog, any>({
      path: `/trades/sse-events`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * @description Retrieves built-in and custom tag categories available for the user.
   *
   * @tags trades
   * @name TagCategoriesList
   * @summary Get tag categories
   * @request GET:/trades/tag-categories
   * @secure
   */
  tagCategoriesList = (params: RequestParams = {}) =>
    this.request<
      ControllersTagCategoriesResponse,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/tag-categories`,
      method: "GET",
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Updates order and data for multiple custom tag categories.
   *
   * @tags trades
   * @name TagCategoriesCreate
   * @summary Bulk update tag categories
   * @request POST:/trades/tag-categories
   * @secure
   */
  tagCategoriesCreate = (payload: DtoTagCategoryListForm, params: RequestParams = {}) =>
    this.request<
      ControllersTagCategoriesResponse,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/tag-categories`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Updates an existing custom tag category by id, or creates a new one when id is 0.
   *
   * @tags trades
   * @name TagCategoriesCreate2
   * @summary Create or update a tag category
   * @request POST:/trades/tag-categories/{id}
   * @originalName tagCategoriesCreate
   * @duplicate
   * @secure
   */
  tagCategoriesCreate2 = (id: number, payload: DtoTagCategoryForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesTagCategory,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/tag-categories/${id}`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Deletes a custom tag category by id. Built-in categories cannot be deleted.
   *
   * @tags trades
   * @name TagCategoriesDelete
   * @summary Delete a tag category
   * @request DELETE:/trades/tag-categories/{id}
   * @secure
   */
  tagCategoriesDelete = (id: number, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessNoData,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/tag-categories/${id}`,
      method: "DELETE",
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Retrieves all tags that the user has created and applied to at least one trade.
   *
   * @tags trades
   * @name TagsList
   * @summary Get All Tags
   * @request GET:/trades/tags
   * @secure
   */
  tagsList = (params: RequestParams = {}) =>
    this.request<
      ControllersTagsResponse,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/tags`,
      method: "GET",
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Updates the tags for a selection of trades. An update for each trade will be sent through the SSE channel.
   *
   * @tags trades
   * @name TagsCreate
   * @summary Update Tags for Multiple Trades
   * @request POST:/trades/tags
   * @secure
   */
  tagsCreate = (payload: DtoTradeUpdateTagsBulkForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessNoData,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/tags`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Moves a selection of existing tags into a target column. The operation is all-or-nothing.
   *
   * @tags trades
   * @name TagsColumnCreate
   * @summary Bulk update tag column
   * @request POST:/trades/tags/column
   * @secure
   */
  tagsColumnCreate = (payload: DtoTagsColumnBulkUpdateForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessNoData,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/tags/column`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Updates the display order of tags by providing an ordered list of their IDs.
   *
   * @tags trades
   * @name TagsSortCreate
   * @summary Sort Tags
   * @request POST:/trades/tags/sort
   * @secure
   */
  tagsSortCreate = (payload: DtoTagsSortForm, params: RequestParams = {}) =>
    this.request<ControllersApiSuccessResponse, ControllersUnauthorizedResponse | string | ControllersApiErrorResponse>(
      {
        path: `/trades/tags/sort`,
        method: "POST",
        body: payload,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      },
    );
  /**
   * @description Updates the properties of a tag.
   *
   * @tags trades
   * @name TagsCreate2
   * @summary Update Tag
   * @request POST:/trades/tags/{id}
   * @originalName tagsCreate
   * @duplicate
   * @secure
   */
  tagsCreate2 = (id: number, payload: DtoTagForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesTag,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/tags/${id}`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Deletes a tag and removes it from all associated trades. ⚠️ CAUTION: this action is irreversible. ⚠️
   *
   * @tags trades
   * @name TagsDelete
   * @summary Delete Tag
   * @request DELETE:/trades/tags/{id}
   * @secure
   */
  tagsDelete = (id: number, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessResponse,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/tags/${id}`,
      method: "DELETE",
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Updates the category association for a collection of trades.
   *
   * @tags trades
   * @name UpdateCategoryCreate
   * @summary Update trade category for multiple trades
   * @request POST:/trades/update-category
   * @secure
   */
  updateCategoryCreate = (payload: DtoTradesCategoryForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessArrayServicesCategory,
      ControllersUnauthorizedResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/update-category`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Mass-sets description / conclusion / video link on a selection of trades. Omit a field entirely to leave that column untouched. With `replace` false (default) description and conclusion are appended below the existing text and the video link is only written onto trades that don't have one yet; with `replace` true every provided field overwrites the stored value, so an empty string clears it. Trades that don't belong to the caller are silently ignored. An update for each changed trade is sent through the SSE channel.
   *
   * @tags trades
   * @name UpdateNotesCreate
   * @summary Update Notes for Multiple Trades
   * @request POST:/trades/update-notes
   * @secure
   */
  updateNotesCreate = (payload: DtoTradeUpdateDescBulkForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessControllersUpdateDescBulkData,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/update-notes`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Retrieves one light row per trade of the user that overlaps the window: opened before `to` and closed after `from`, or still open — and opened at most 30 days before `from` (a trade held open longer than that before the window is left out). Every non-frozen key of the user on every exchange is included, including deleted keys; no key gives an empty list. On a plan with a history limit the window starts no earlier than the plan's history cutoff (a closed trade must have closed after it); a window wholly before the cutoff gives an empty list. No orders are loaded. Each row carries the trade's stored screener values (`trade_extra`, the same object as on `GET /trades`), omitted when the trade has none; on the novice plan the premium values are 0, as on `GET /trades`. Ordered by open time. `to - from` is at most 3 years; at most 5000 rows (the ones whose open time is nearest the window centre), `truncated` is true when more exist. TraderView only: needs the `teamview` beta (admins pass), else 403 `beta_required`.
   *
   * @tags trades
   * @name WindowTradesList
   * @summary Get Trades Overlapping a Window (light)
   * @request GET:/trades/window-trades
   * @secure
   */
  windowTradesList = (
    query: {
      from: number;
      to: number;
    },
    params: RequestParams = {},
  ) =>
    this.request<
      ControllersWindowTradesResponse,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | string
      | ControllersApiErrorResponse
    >({
      path: `/trades/window-trades`,
      method: "GET",
      query: query,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Retrieves user-created drawings for a chart in an unparsed JSON format.
   *
   * @tags trades
   * @name ChartDataCreate
   * @summary Get Chart Drawings
   * @request POST:/trades/{id}/chart-data
   * @secure
   */
  chartDataCreate = (id: number, payload: DtoTradeDrawingForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessString,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/${id}/chart-data`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Closes a trade. This is applicable only to SPOT trades. If a trade has no sell orders, it will be moved to the archive category.
   *
   * @tags trades
   * @name CloseCreate
   * @summary Close Trade
   * @request POST:/trades/{id}/close
   * @secure
   */
  closeCreate = (id: number, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessNoData,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/${id}/close`,
      method: "POST",
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Retrieves kline data for a trade's chart with a selected interval. The response includes any user-created drawings on the chart.
   *
   * @tags trades
   * @name LoadCandlesDataCreate
   * @summary Get Klines for Chart
   * @request POST:/trades/{id}/loadCandlesData
   * @deprecated
   * @secure
   */
  loadCandlesDataCreate = (id: number, payload: DtoTradeChartForm, params: RequestParams = {}) =>
    this.request<
      ServicesTradeChartResponse,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/${id}/loadCandlesData`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Retrieves the list of orders associated with a specific trade.
   *
   * @tags trades
   * @name OrdersDetail
   * @summary Get Orders for a Trade
   * @request GET:/trades/{id}/orders
   * @secure
   */
  ordersDetail = (id: number, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessArrayServicesOrder,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/${id}/orders`,
      method: "GET",
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Saves the drawings for a specific trade's chart.
   *
   * @tags trades
   * @name SaveChartCreate
   * @summary Save Trade Chart Drawings
   * @request POST:/trades/{id}/save-chart
   * @secure
   */
  saveChartCreate = (id: number, payload: DtoTradeChartDataForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessNoData,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/${id}/save-chart`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Generates a shareable short link for a trade, respecting the user's public profile privacy settings. The same link will be returned for the same trade.
   *
   * @tags trades
   * @name ShortLinkCreate
   * @summary Generate Trade Short Link
   * @request POST:/trades/{id}/short-link
   * @secure
   */
  shortLinkCreate = (id: number, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessString,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/${id}/short-link`,
      method: "POST",
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Deletes a short link by its associated trade ID. No error is returned if the short link does not exist.
   *
   * @tags trades
   * @name ShortLinkDelete
   * @summary Delete Trade Short Link
   * @request DELETE:/trades/{id}/short-link
   * @secure
   */
  shortLinkDelete = (id: number, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessNoData,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/${id}/short-link`,
      method: "DELETE",
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Updates the tags for a trade. Providing an empty list will remove all tags. A tag with an ID of zero will be newly created and attached.
   *
   * @tags trades
   * @name TagsCreate3
   * @summary Update Trade Tags
   * @request POST:/trades/{id}/tags
   * @originalName tagsCreate
   * @duplicate
   * @secure
   */
  tagsCreate3 = (id: number, payload: DtoTradeUpdateTagsForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessArrayServicesTag,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/${id}/tags`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Updates a trade's description, conclusion, and video link.
   *
   * @tags trades
   * @name UpdateCreate
   * @summary Update Trade Description
   * @request POST:/trades/{id}/update
   * @secure
   */
  updateCreate = (id: number, payload: DtoTradeUpdateDescForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessNoData,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/trades/${id}/update`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
}

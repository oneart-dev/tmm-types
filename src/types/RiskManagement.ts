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
  ControllersApiSuccessArrayServicesRiskManagementBacktestResult,
  ControllersApiSuccessResponse,
  ControllersUnauthorizedResponse,
  DtoRiskManagementCreateForm,
  ServicesRiskManagementLogPagination,
  ServicesRiskManagementPagination,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class RiskManagement<SecurityDataType = unknown> extends HttpClient<SecurityDataType> {
  /**
   * @description Creates a new risk management rule.
   *
   * @tags risk-management
   * @name RiskManagementUpdate
   * @summary Create Risk Management Rule
   * @request PUT:/risk-management
   * @secure
   */
  riskManagementUpdate = (payload: DtoRiskManagementCreateForm, params: RequestParams = {}) =>
    this.request<ControllersApiSuccessResponse, ControllersUnauthorizedResponse | string | ControllersApiErrorResponse>(
      {
        path: `/risk-management`,
        method: "PUT",
        body: payload,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      },
    );
  /**
   * @description Retrieves a paginated list of all risk management rules.
   *
   * @tags risk-management
   * @name RiskManagementList
   * @summary List Risk Management Rules
   * @request GET:/risk-management/
   * @secure
   */
  riskManagementList = (
    query?: {
      /** Page */
      page?: number;
      /** Sort by field */
      sortBy?: string;
      /** Descending order */
      sortDesc?: boolean;
      /** Items per page */
      itemsPerPage?: number;
    },
    params: RequestParams = {},
  ) =>
    this.request<
      ServicesRiskManagementPagination,
      ControllersUnauthorizedResponse | string | ControllersApiErrorResponse
    >({
      path: `/risk-management/`,
      method: "GET",
      query: query,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Simulates the impact of specific risk management constraints on historical trade data to visualize potential equity curve improvements. ### Operational Logic: The simulation processes trades chronologically, applying three layers of protection: 1. **Volume Scaling:** Adjusts position sizes if the used leverage exceeded the set maximum. 2. **Trade Protection:** Simulates a virtual stop-loss. If a trade's maximum intraday drawdown (MAE) hit the loss limit, the trade is converted into a fixed loss at that limit, even if the trade eventually closed in profit. 3. **Daily Circuit Breaker:** Monitors cumulative daily performance. Once the daily loss limit is reached, the "terminal is closed," and subsequent trades for that day are voided. ### Simulation Modes: - **Optimistic (default):** Idealized execution. If a trade crosses the daily loss threshold, it is liquidated at the exact moment the limit is hit, capping the day precisely at the limit. - **Realistic:** Market reality execution. If a trade crosses the daily threshold, its full loss is recorded (representing slippage or high volatility), but no further trades are permitted for the remainder of the day.
   *
   * @tags risk-management
   * @name BacktestCreate
   * @summary Backtest Risk Management Rules
   * @request POST:/risk-management/backtest
   * @secure
   */
  backtestCreate = (
    payload: DtoRiskManagementCreateForm,
    query?: {
      /**
       * Backtest mode: optimistic or realistic
       * @default "optimistic"
       */
      mode?: "optimistic" | "realistic";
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
    this.request<
      ControllersApiSuccessArrayServicesRiskManagementBacktestResult,
      ControllersUnauthorizedResponse | ControllersApiErrorResponse
    >({
      path: `/risk-management/backtest`,
      method: "POST",
      query: query,
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Retrieves a paginated list of all risk management violations recorded by the system.
   *
   * @tags risk-management
   * @name GetRiskManagement
   * @summary List Risk Management Violations
   * @request GET:/risk-management/log
   * @secure
   */
  getRiskManagement = (
    query?: {
      api_key_id?: number;
      date?: string;
      /** @maxLength 50 */
      symbol?: string;
      trade_id?: number;
      /** @format int32 */
      type?: 1 | 2 | 3 | 4 | 5;
      /** Page */
      page?: number;
      /** Sort by field */
      sortBy?: string;
      /** Descending order */
      sortDesc?: boolean;
      /** Items per page */
      itemsPerPage?: number;
    },
    params: RequestParams = {},
  ) =>
    this.request<
      ServicesRiskManagementLogPagination,
      ControllersUnauthorizedResponse | string | ControllersApiErrorResponse
    >({
      path: `/risk-management/log`,
      method: "GET",
      query: query,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Updates an existing risk management rule.
   *
   * @tags risk-management
   * @name RiskManagementCreate
   * @summary Update Risk Management Rule
   * @request POST:/risk-management/{id}
   * @secure
   */
  riskManagementCreate = (id: number, payload: DtoRiskManagementCreateForm, params: RequestParams = {}) =>
    this.request<ControllersApiSuccessResponse, ControllersUnauthorizedResponse | string | ControllersApiErrorResponse>(
      {
        path: `/risk-management/${id}`,
        method: "POST",
        body: payload,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      },
    );
  /**
   * @description Deletes a risk management rule.
   *
   * @tags risk-management
   * @name RiskManagementDelete
   * @summary Delete Risk Management Rule
   * @request DELETE:/risk-management/{id}
   * @secure
   */
  riskManagementDelete = (id: number, params: RequestParams = {}) =>
    this.request<ControllersApiSuccessResponse, ControllersUnauthorizedResponse | string | ControllersApiErrorResponse>(
      {
        path: `/risk-management/${id}`,
        method: "DELETE",
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      },
    );
  /**
   * @description Enables or disables a risk management rule.
   *
   * @tags risk-management
   * @name ToggleCreate
   * @summary Toggle Risk Management Rule
   * @request POST:/risk-management/{id}/toggle
   * @secure
   */
  toggleCreate = (id: number, params: RequestParams = {}) =>
    this.request<ControllersApiSuccessResponse, ControllersUnauthorizedResponse | string | ControllersApiErrorResponse>(
      {
        path: `/risk-management/${id}/toggle`,
        method: "POST",
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      },
    );
}

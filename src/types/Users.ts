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
  ControllersApiSuccessArrayServicesLeaguePointCheckPublicItem,
  ControllersApiSuccessArrayServicesReferralWithdrawal,
  ControllersApiSuccessNoData,
  ControllersApiSuccessResponse,
  ControllersApiSuccessServicesPromoCodeApplyResult,
  ControllersApiSuccessServicesPromoCodePreview,
  ControllersApiSuccessServicesReferralDashboard,
  ControllersApiSuccessServicesReferralWithdrawal,
  ControllersApiSuccessServicesStripeRenewalCash,
  ControllersApiWarningResponse,
  ControllersBulkSignUpSuccessResponse,
  ControllersLoginSuccessResponse,
  ControllersPublicProfileResponse,
  ControllersPublicProfileStatsResponse,
  ControllersPublicProfileTradesResponse,
  ControllersReferralSummaryResponse,
  ControllersTopTradersSuccessResponse,
  ControllersUnauthorizedResponse,
  DtoPasswordResetCredentials,
  DtoPromoCodeApplyForm,
  DtoPromoCodePreviewForm,
  DtoPublicProfileUpdateForm,
  DtoReferralStripeRenewalForm,
  DtoReferralWithdrawalCreateForm,
  DtoUserLanguage,
  DtoUserReferralCode,
  DtoUserTheme,
  DtoUserUpdateForm,
  ServicesGuideProgress,
  ServicesPublicProfileLayoutChunk,
  ServicesValidationErrorResponse,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Users<SecurityDataType = unknown> extends HttpClient<SecurityDataType> {
  /**
   * @description Updates account details for the authenticated user. If the email address is changed, the account status reverts to 'unverified' until the new address is confirmed. Returns an updated access token on success.
   *
   * @tags users
   * @name UsersCreate
   * @summary Update profile settings
   * @request POST:/users
   * @secure
   */
  usersCreate = (payload: DtoUserUpdateForm, params: RequestParams = {}) =>
    this.request<ControllersLoginSuccessResponse, ServicesValidationErrorResponse | ControllersApiErrorResponse>({
      path: `/users`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description System-level endpoint to register multiple users and automatically create API keys for each.
   *
   * @tags users
   * @name BulkCreateCreate
   * @summary Bulk register users
   * @request POST:/users/bulk-create
   */
  bulkCreateCreate = (payload: string[], params: RequestParams = {}) =>
    this.request<ControllersBulkSignUpSuccessResponse, ServicesValidationErrorResponse>({
      path: `/users/bulk-create`,
      method: "POST",
      body: payload,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Enables or disables the integration with CVizor services. Requires an existing CVizor account linked to the user.
   *
   * @tags users
   * @name CvizorTogglerCreate
   * @summary Toggle CVizor synchronization
   * @request POST:/users/cvizor-toggler
   * @secure
   */
  cvizorTogglerCreate = (params: RequestParams = {}) =>
    this.request<ControllersApiSuccessResponse, ControllersApiErrorResponse>({
      path: `/users/cvizor-toggler`,
      method: "POST",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Updates the user's primary email address. This action is only permitted if the account is not yet verified. Use this to correct typos during registration.
   *
   * @tags users
   * @name EmailCreate
   * @summary Modify account email
   * @request POST:/users/email
   */
  emailCreate = (payload: DtoPasswordResetCredentials, params: RequestParams = {}) =>
    this.request<ControllersApiSuccessResponse, ServicesValidationErrorResponse | string | ControllersApiErrorResponse>(
      {
        path: `/users/email`,
        method: "POST",
        body: payload,
        type: ContentType.Json,
        format: "json",
        ...params,
      },
    );
  /**
   * @description Saves the user's progress within the platform's onboarding guides or tutorials.
   *
   * @tags users
   * @name GuideCreate
   * @summary Sync onboarding progress
   * @request POST:/users/guide
   * @secure
   */
  guideCreate = (payload: ServicesGuideProgress, params: RequestParams = {}) =>
    this.request<ControllersApiSuccessResponse, ServicesValidationErrorResponse>({
      path: `/users/guide`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Updates the account's language setting for localized notifications, emails, and UI elements.
   *
   * @tags users
   * @name LanguageCreate
   * @summary Set preferred language
   * @request POST:/users/language
   * @secure
   */
  languageCreate = (payload: DtoUserLanguage, params: RequestParams = {}) =>
    this.request<ControllersApiSuccessResponse, any>({
      path: `/users/language`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Fetches the settings and current state of the authenticated user's public profile.
   *
   * @tags users
   * @name MyPublicProfileList
   * @summary Get own public profile configuration
   * @request GET:/users/my-public-profile
   * @secure
   */
  myPublicProfileList = (params: RequestParams = {}) =>
    this.request<ControllersPublicProfileResponse, any>({
      path: `/users/my-public-profile`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description This endpoint streams data using "Transfer-Encoding: chunked", allowing asynchronous loading of the owner's public-profile widgets in real-time. GET /users/my-public-profile returns the profile record with `serverData: null` on every layout entry — the widget payloads are served here instead, so the settings page renders immediately even when a widget query is slow. Each chunk of data is a JSON object representing one layout entry's data or errors, keyed by `i` — the grid item id from the layout the client already holds. The chunks are separated by the custom delimiter "\x02\x03\x04END\x04\x03\x02". Clients should accumulate the streamed data until this delimiter is encountered. Once the delimiter is detected, the client can safely split the chunks, parse each JSON object, and assign the fields onto the matching layout entry. **Client-side logic**: - Listen for data chunks from the server. - Accumulate the response until the delimiter is detected. - Split the response using the delimiter and process each JSON chunk individually. - Match each chunk to a layout entry by `i`. - Handle potential parsing errors for incomplete or malformed JSON objects. **Note**: The widgets are loaded asynchronously, so the client should wait for all chunks to be received before assuming that all widget data is complete.
   *
   * @tags users
   * @name MyPublicProfileLoadList
   * @summary Load Own Public Profile Widgets Asynchronously
   * @request GET:/users/my-public-profile/load
   * @secure
   */
  myPublicProfileLoadList = (params: RequestParams = {}) =>
    this.request<
      ServicesPublicProfileLayoutChunk,
      ControllersUnauthorizedResponse | string | ControllersApiErrorResponse
    >({
      path: `/users/my-public-profile/load`,
      method: "GET",
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Applies a promotional code using the selected action and returns the resulting outcome.
   *
   * @tags auth
   * @name PromoCodesApplyCreate
   * @summary Apply promotional code with explicit action
   * @request POST:/users/promo-codes/apply
   */
  promoCodesApplyCreate = (payload: DtoPromoCodeApplyForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesPromoCodeApplyResult,
      ServicesValidationErrorResponse | ControllersApiErrorResponse
    >({
      path: `/users/promo-codes/apply`,
      method: "POST",
      body: payload,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Returns available promo-code actions and the resulting membership/credit outcome before applying the code.
   *
   * @tags auth
   * @name PromoCodesPreviewCreate
   * @summary Preview promotional code application
   * @request POST:/users/promo-codes/preview
   */
  promoCodesPreviewCreate = (payload: DtoPromoCodePreviewForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesPromoCodePreview,
      ServicesValidationErrorResponse | ControllersApiErrorResponse
    >({
      path: `/users/promo-codes/preview`,
      method: "POST",
      body: payload,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Updates settings for the public profile. Note: Active participation in the global 'Top Traders' rankings requires a verified, enabled public profile.
   *
   * @tags users
   * @name PublicProfileCreate
   * @summary Modify public profile configuration
   * @request POST:/users/public-profile/{id}
   * @secure
   */
  publicProfileCreate = (id: number, payload: DtoPublicProfileUpdateForm, params: RequestParams = {}) =>
    this.request<ControllersApiSuccessResponse, ServicesValidationErrorResponse>({
      path: `/users/public-profile/${id}`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Generates performance statistics for the current user's potential public profile. Works even if the profile is currently disabled. start_at_date previews an unsaved hide-before date for this response only. 404 when the user has no public profile yet (GET /users/my-public-profile creates it).
   *
   * @tags users
   * @name PublicStatsList
   * @summary Preview own public statistics
   * @request GET:/users/public/stats
   * @secure
   */
  publicStatsList = (
    query?: {
      /** Period: today, 1w (this week), 1m (this month), 30d, 90d, ytd (year to date), past1y (previous calendar year). Absent or any other value: all time. */
      durationType?: "today" | "1w" | "1m" | "30d" | "90d" | "ytd" | "past1y";
      /** Preview: hide-before date (YYYY-MM-DD, the owner's timezone) to use instead of the saved one; empty = no cutoff. Absent, malformed or in the future: the saved date. */
      start_at_date?: string;
    },
    params: RequestParams = {},
  ) =>
    this.request<ControllersPublicProfileStatsResponse, ControllersUnauthorizedResponse | ControllersApiErrorResponse>({
      path: `/users/public/stats`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Returns the authenticated user's own public trade list exactly as visitors of GET /users/public/{url}/trades would see it: same filters, masking and page size. Works whatever the profile status, so the owner can preview a disabled profile. show_trades, show_trades_interval, hide_trades_extra, show_pnl and start_at_date preview unsaved settings: each replaces the saved value for this response only. 404 when the user has no public profile yet (GET /users/my-public-profile creates it); 423 when the profile (or the show_trades sent) does not show trades.
   *
   * @tags users
   * @name PublicTradesList
   * @summary Preview own public trade list
   * @request GET:/users/public/trades
   * @secure
   */
  publicTradesList = (
    query?: {
      /**
       * Page number
       * @default 1
       */
      page?: number;
      /**
       * Limit per page
       * @min 1
       * @max 300
       * @default 20
       */
      itemsPerPage?: number;
      /**
       * Ticker search: trades whose symbol contains this text, case-insensitive. Characters outside letters, digits and - : _ / . are ignored; at most 32 are used. Empty: no filter.
       * @maxLength 256
       */
      symbol?: string;
      /** Statistics period, same values as the stats endpoint: today, 1w, 1m, 30d, 90d, ytd, past1y. Keeps the trades closed in the period (UTC) and, while the period reaches the present, the open ones. Narrows the list inside what the profile shows. Absent or any other value: no period filter. */
      durationType?: "today" | "1w" | "1m" | "30d" | "90d" | "ytd" | "past1y";
      /** Preview: trade list setting to use instead of the saved one. 0 hidden (423), 1 all, 2 closed only, 3 open only. Absent or any other value: the saved setting. */
      show_trades?: 0 | 1 | 2 | 3;
      /** Preview: visible period in days to use instead of the saved one; 0 = no limit. Absent or any other value: the saved setting. */
      show_trades_interval?: 0 | 1 | 7 | 30 | 90;
      /** Preview: 1 hides tags, notes, images, conclusions, the video link and the exit reason, 0 shows them, instead of the saved setting. Absent or any other value: the saved setting. */
      hide_trades_extra?: 0 | 1;
      /** Preview: 1 shows money figures, 0 masks them, instead of the saved setting. Absent or any other value: the saved setting. */
      show_pnl?: 0 | 1;
      /** Preview: hide-before date (YYYY-MM-DD, the owner's timezone) to use instead of the saved one; empty = no cutoff. Absent, malformed or in the future: the saved date. */
      start_at_date?: string;
    },
    params: RequestParams = {},
  ) =>
    this.request<
      ControllersPublicProfileTradesResponse,
      ControllersUnauthorizedResponse | ControllersApiErrorResponse | ControllersApiWarningResponse
    >({
      path: `/users/public/trades`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Retrieves a trader's public profile information using their unique URL alias.
   *
   * @tags users
   * @name PublicDetail
   * @summary Fetch public profile by URL
   * @request GET:/users/public/{url}
   */
  publicDetail = (url: string, params: RequestParams = {}) =>
    this.request<ControllersPublicProfileResponse, ControllersApiErrorResponse>({
      path: `/users/public/${url}`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * @description Retrieves detailed trading performance metrics for a public profile. Results can be filtered by specific durations.
   *
   * @tags users
   * @name PublicStatsDetail
   * @summary Fetch trading statistics for a public profile
   * @request GET:/users/public/{url}/stats
   */
  publicStatsDetail = (
    url: string,
    query?: {
      /** Period: today, 1w (this week), 1m (this month), 30d, 90d, ytd (year to date), past1y (previous calendar year). Absent or any other value: all time. */
      durationType?: "today" | "1w" | "1m" | "30d" | "90d" | "ytd" | "past1y";
    },
    params: RequestParams = {},
  ) =>
    this.request<ControllersPublicProfileStatsResponse, any>({
      path: `/users/public/${url}/stats`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
   * @description Retrieves a paginated list of shared trades for a specific public profile, optionally narrowed by a ticker search (symbol) and a statistics period (durationType).
   *
   * @tags users
   * @name PublicTradesDetail
   * @summary List trades for a public profile
   * @request GET:/users/public/{url}/trades
   */
  publicTradesDetail = (
    url: string,
    query?: {
      /**
       * Page number
       * @default 1
       */
      page?: number;
      /**
       * Limit per page
       * @min 1
       * @max 300
       * @default 20
       */
      itemsPerPage?: number;
      /**
       * Ticker search: trades whose symbol contains this text, case-insensitive. Characters outside letters, digits and - : _ / . are ignored; at most 32 are used. Empty: no filter.
       * @maxLength 256
       */
      symbol?: string;
      /** Statistics period, same values as the stats endpoint: today, 1w, 1m, 30d, 90d, ytd, past1y. Keeps the trades closed in the period (UTC) and, while the period reaches the present, the open ones. Narrows the list inside what the profile shows. Absent or any other value: no period filter. */
      durationType?: "today" | "1w" | "1m" | "30d" | "90d" | "ytd" | "past1y";
    },
    params: RequestParams = {},
  ) =>
    this.request<ControllersPublicProfileTradesResponse, any>({
      path: `/users/public/${url}/trades`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
   * @description Changes the user's unique referral code. This code must be globally unique and follows specific formatting rules.
   *
   * @tags users
   * @name ReferralCodeCreate
   * @summary Update personal referral alias
   * @request POST:/users/referral-code
   * @secure
   */
  referralCodeCreate = (payload: DtoUserReferralCode, params: RequestParams = {}) =>
    this.request<ControllersApiSuccessResponse, ServicesValidationErrorResponse>({
      path: `/users/referral-code`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Returns the current user's referral dashboard: balances, tier rate, referrals, withdrawals, and earnings.
   *
   * @tags referral
   * @name ReferralDashboardList
   * @summary Get cash-referral dashboard
   * @request GET:/users/referral/dashboard
   * @secure
   */
  referralDashboardList = (params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesReferralDashboard,
      ControllersUnauthorizedResponse | ControllersApiErrorResponse
    >({
      path: `/users/referral/dashboard`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Reports whether referral cash can go towards the current user's next Stripe renewal: when it is charged (next_payment_at), what it costs before the cash (next_amount), the most cash it can take (max_applicable — the balance capped so the card is charged either $0 or at least $0.50), and the open redemption, if any. `reason` says why `eligible` is false: no_subscription, subscription_not_active, subscription_ending, no_upcoming_invoice, no_balance, below_minimum, already_applied, checkout_pending. 423 when the referral program or cash conversion is off.
   *
   * @tags referral
   * @name ReferralStripeRenewalList
   * @summary Get the referral-cash renewal redemption
   * @request GET:/users/referral/stripe-renewal
   * @secure
   */
  referralStripeRenewalList = (params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesStripeRenewalCash,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | ControllersApiErrorResponse
    >({
      path: `/users/referral/stripe-renewal`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Reserves `amount` of referral cash (USD, at most 2 decimals, up to max_applicable) for the current user's next Stripe renewal. Nothing is charged or changed in Stripe yet: when Stripe drafts the renewal invoice the credit is placed on it, and it is spent when that invoice is paid. Until the invoice is drafted the redemption can be canceled with DELETE. One open redemption per user (409).
   *
   * @tags referral
   * @name ReferralStripeRenewalCreate
   * @summary Use referral cash for the next renewal
   * @request POST:/users/referral/stripe-renewal
   * @secure
   */
  referralStripeRenewalCreate = (payload: DtoReferralStripeRenewalForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesStripeRenewalCash,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | ControllersApiErrorResponse
    >({
      path: `/users/referral/stripe-renewal`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Withdraws the open renewal redemption and returns the cash to the referral balance. Once Stripe has drafted the renewal invoice the credit is removed from it first; once the invoice is finalized the cancel is refused (409). 404 when there is no open renewal redemption.
   *
   * @tags referral
   * @name ReferralStripeRenewalDelete
   * @summary Cancel the referral-cash renewal redemption
   * @request DELETE:/users/referral/stripe-renewal
   * @secure
   */
  referralStripeRenewalDelete = (params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessNoData,
      ControllersUnauthorizedResponse | ControllersApiErrorResponse | ControllersApiWarningResponse
    >({
      path: `/users/referral/stripe-renewal`,
      method: "DELETE",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Lists all referral withdrawal requests submitted by the current user.
   *
   * @tags referral
   * @name ReferralWithdrawalsList
   * @summary List own referral withdrawals
   * @request GET:/users/referral/withdrawals
   * @secure
   */
  referralWithdrawalsList = (params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessArrayServicesReferralWithdrawal,
      ControllersUnauthorizedResponse | ControllersApiErrorResponse
    >({
      path: `/users/referral/withdrawals`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Requests a manual crypto payout of the current user's available referral cash balance.
   *
   * @tags referral
   * @name ReferralWithdrawalsCreate
   * @summary Request a referral cash withdrawal
   * @request POST:/users/referral/withdrawals
   * @secure
   */
  referralWithdrawalsCreate = (payload: DtoReferralWithdrawalCreateForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesReferralWithdrawal,
      ControllersApiWarningResponse | ControllersUnauthorizedResponse | ControllersApiErrorResponse
    >({
      path: `/users/referral/withdrawals`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Persists the user's preference for Dark Mode (true) or Light Mode (false).
   *
   * @tags users
   * @name ThemeCreate
   * @summary Update UI theme preference
   * @request POST:/users/theme
   * @secure
   */
  themeCreate = (payload: DtoUserTheme, params: RequestParams = {}) =>
    this.request<ControllersApiSuccessResponse, any>({
      path: `/users/theme`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Returns the calling user's full weekly PRO-league points history — decision, point/league transition, and which criteria passed — most recent week first. Never exposes internal metrics or thresholds.
   *
   * @tags users
   * @name TopTradersPointsLogList
   * @summary Get the calling user's league points log
   * @request GET:/users/top-traders/points-log
   * @secure
   */
  topTradersPointsLogList = (params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessArrayServicesLeaguePointCheckPublicItem,
      ControllersUnauthorizedResponse | ControllersApiErrorResponse
    >({
      path: `/users/top-traders/points-log`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Returns a list of top-performing traders globally or within a specific league (e.g., Novice vs. Pro). Data is cached for 10 minutes.
   *
   * @tags users
   * @name TopTradersDetail
   * @summary Get top traders leaderboard
   * @request GET:/users/top-traders/{league}
   * @secure
   */
  topTradersDetail = (league: number, params: RequestParams = {}) =>
    this.request<ControllersTopTradersSuccessResponse, any>({
      path: `/users/top-traders/${league}`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Retrieves statistics regarding the user's referral network, including total referral count and aggregate earnings.
   *
   * @tags users
   * @name ReferralsSummaryDetail
   * @summary Get referral performance summary
   * @request GET:/users/{id}/referrals/summary
   * @secure
   */
  referralsSummaryDetail = (id: string, params: RequestParams = {}) =>
    this.request<ControllersReferralSummaryResponse, any>({
      path: `/users/${id}/referrals/summary`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
}

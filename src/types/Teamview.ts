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
  ControllersApiSuccessArrayServicesTeamviewAlert,
  ControllersApiSuccessArrayServicesTeamviewMemberDrawings,
  ControllersApiSuccessArrayServicesTeamviewTeam,
  ControllersApiSuccessArrayServicesTraderviewWatchList,
  ControllersApiSuccessNoData,
  ControllersApiSuccessServicesTeamviewAlert,
  ControllersApiSuccessServicesTeamviewAlertsUnseen,
  ControllersApiSuccessServicesTeamviewInvite,
  ControllersApiSuccessServicesTeamviewLimitsResponse,
  ControllersApiSuccessServicesTeamviewSSEEventCatalog,
  ControllersApiSuccessServicesTeamviewShareModeResult,
  ControllersApiSuccessServicesTeamviewTeam,
  ControllersApiSuccessServicesTeamviewTeamDetail,
  ControllersApiSuccessServicesTeamviewTradeDetail,
  ControllersApiSuccessServicesTeamviewTradeShare,
  ControllersApiSuccessServicesTeamviewTradesResponse,
  ControllersApiSuccessServicesTeamviewWatchLease,
  ControllersApiWarningResponse,
  ControllersUnauthorizedResponse,
  DtoTeamviewAlertForm,
  DtoTeamviewAlertsSeenForm,
  DtoTeamviewColorForm,
  DtoTeamviewCreateForm,
  DtoTeamviewDrawingOpsForm,
  DtoTeamviewInviteEmailForm,
  DtoTeamviewJoinForm,
  DtoTeamviewMemberStatusForm,
  DtoTeamviewShareModeForm,
  DtoTeamviewTradeNoteForm,
  DtoTeamviewTradeShareForm,
  DtoTeamviewWatchForm,
  ServicesValidationErrorResponse,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Teamview<SecurityDataType = unknown> extends HttpClient<SecurityDataType> {
  /**
   * @description Relays one batch of the caller's committed drawing operations (or drag previews) on a symbol to the teammates watching any of the caller's TeamView teams, as one `team-drawing-op` event per watched team, before and independently of any save; nothing is stored. `producer_id` is the drawing tab's id, `seq` grows with every batch of the producer, `epoch` changes when the producer starts over (then send `{kind: "reset"}`). Send committed batches one at a time. Only the user's own drawing tools are relayed: system overlays are dropped, and an overlay keeps only name, id, points, styles and (text tools) extendData. Never echoed to the caller's own streams. 20 requests per second. Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name DrawingOpsCreate
   * @summary Relay drawing operations to teammates
   * @request POST:/teamview/drawing-ops
   * @secure
   */
  drawingOpsCreate = (payload: DtoTeamviewDrawingOpsForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessNoData,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | ControllersApiErrorResponse
      | string
    >({
      path: `/teamview/drawing-ops`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description What an invite link shows before joining, including the caller's current membership (`my_status`). Needs no beta. 404 for an unknown code.
   *
   * @tags teamview, internal
   * @name InviteDetail
   * @summary Preview a TeamView invite
   * @request GET:/teamview/invite/{code}
   * @secure
   */
  inviteDetail = (code: string, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesTeamviewInvite,
      ControllersUnauthorizedResponse | ControllersApiErrorResponse | string
    >({
      path: `/teamview/invite/${code}`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Sends a join request (the caller becomes pending; a member who left asks again) and grants the caller the `teamview` beta. The optional body carries the share mode the caller picks for the team: `0` the trades they tick, `1` all closed trades, `2` all trades. No body, or no `share_mode`, is `0`. A new request (also after leaving or being removed and brought back) starts on that mode with a new share revision; asking again while pending with a `share_mode` updates it; an active member's mode stays (`PUT /teamview/teams/{id}/share-mode` changes it). Any other number → 400 `invalid_share_mode`. 403 `removed` when the owner removed the caller; 409 `team_full` when the team has as many Active members as its owner's plan allows. Needs no beta. Returns the invite view with the caller's new `my_status`.
   *
   * @tags teamview, internal
   * @name InviteJoinCreate
   * @summary Ask to join a TeamView team
   * @request POST:/teamview/invite/{code}/join
   * @secure
   */
  inviteJoinCreate = (code: string, payload: DtoTeamviewJoinForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesTeamviewInvite,
      ControllersApiWarningResponse | ControllersUnauthorizedResponse | ControllersApiErrorResponse | string
    >({
      path: `/teamview/invite/${code}/join`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Every plan's TeamView limits and the caller's own, from the same table the create and approve checks enforce. `plan` is the membership slug (`novice` is the Free plan). `seats`: Active members one team holds, the owner included. `teams` / `teams_limit`: TeamView teams one owner can own, `null` = no limit. `mine.teams_owned` counts the TeamView teams the caller owns; admin roles read as `pro`. Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name LimitsList
   * @summary TeamView plan limits
   * @request GET:/teamview/limits
   * @secure
   */
  limitsList = (params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesTeamviewLimitsResponse,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | ControllersApiErrorResponse | string
    >({
      path: `/teamview/limits`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Maps TeamView's SSE event names to their payloads. They arrive on the user's `/sse` stream for the teams the user's tabs watch (`PUT /teamview/watch`); every one carries `team_id` (a team id, or "me"), and a tab keeps only its own team's, except a notified `team-alert`, which reaches every Active member watching or not. `team-trade` kinds: opened (once, when the trade first appears open), closed (once, on the close), updated, deleted. `team-resync` means a committed event could not be delivered: refetch the team (for a team the tab does not watch: refetch that team's alerts and the team list; `team_id` "*": refetch everything for every team). NOT a callable HTTP endpoint — calling it returns 501.
   *
   * @tags teamview, internal
   * @name SseEventsList
   * @summary TeamView SSE event catalog (documentation only)
   * @request GET:/teamview/sse-events
   */
  sseEventsList = (params: RequestParams = {}) =>
    this.request<ControllersApiSuccessServicesTeamviewSSEEventCatalog, any>({
      path: `/teamview/sse-events`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * @description TeamView teams the caller owns or is an Active member of, oldest first. Pending requests are not listed. `pending_count` and `invite_code` are the owner's only (0 and "" for members). Requires the `teamview` beta (403 `beta_required`).
   *
   * @tags teamview, internal
   * @name TeamsList
   * @summary List my TeamView teams
   * @request GET:/teamview/teams
   * @secure
   */
  teamsList = (params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessArrayServicesTeamviewTeam,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | string | ControllersApiErrorResponse
    >({
      path: `/teamview/teams`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Creates a private team with a new invite code; the caller is its owner and first Active member. 409 `team_limit_reached` when the caller owns as many TeamView teams as their plan allows (Free 1, Novice+ 2, Trader 3, PRO no limit). Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name TeamsCreate
   * @summary Create a TeamView team
   * @request POST:/teamview/teams
   * @secure
   */
  teamsCreate = (payload: DtoTeamviewCreateForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesTeamviewTeam,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | string
      | ControllersApiErrorResponse
    >({
      path: `/teamview/teams`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description The team and its members. Active members for everybody; the owner also gets pending and declined (removed) members and each member's `masked_email`. A teammate's `open_trades` and `last_trade_at` count only the trades their sharing in the team shows the caller. Only the owner and Active members may read it (403 otherwise); an admin holding `teamview:view_any` reads any team as a hidden, read-only viewer and gets the member view with `viewer_ghost` true (false for everybody else). Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name TeamsDetail
   * @summary Get a TeamView team
   * @request GET:/teamview/teams/{id}
   * @secure
   */
  teamsDetail = (id: number, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesTeamviewTeamDetail,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | ControllersApiErrorResponse | string
    >({
      path: `/teamview/teams/${id}`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description One page of the team's alerts of the last 7 days, newest first (by id), 200 a page. `before_id` asks the page after the previous one: send the last id it held; a page shorter than 200 is the last. Only alerts whose author is an Active member now are listed. `seen` is true when the caller marked the alert seen (`POST /teamview/teams/{id}/alerts/seen`); the author's own alert is seen from the start. `user_name` is the author's display name (an email-shaped name shows the masked email), `user_color` their palette token in the team. The unseen count over the whole window is `GET /teamview/teams/{id}/alerts/unseen-count`. Active members only, the owner included (403 otherwise). Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name TeamsAlertsDetail
   * @summary List a TeamView team's alerts
   * @request GET:/teamview/teams/{id}/alerts
   * @secure
   */
  teamsAlertsDetail = (
    id: number,
    query?: {
      /** The last id of the previous page */
      before_id?: number;
    },
    params: RequestParams = {},
  ) =>
    this.request<
      ControllersApiSuccessArrayServicesTeamviewAlert,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | ControllersApiErrorResponse
      | string
    >({
      path: `/teamview/teams/${id}/alerts`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Any Active member, the owner included. `symbol` is a market symbol as the trades carry it (upper case; Hyperliquid's lower-case builder-dex prefix as in `xyz:SILVERUSDC`), else 400 `invalid_symbol`. `exchange_ids` are known exchange ids, deduplicated in order, else 400 `invalid_exchange_id`. `note` is optional, at most 280 characters once trimmed (400 `invalid_note`). `notify` true: every Active member gets the `team-alert` event (sound and pop-up), watching the team or not; false: only members watching the team get it and it joins the list. The event is published before this answers, with `seen` false; should the bus refuse it, it is retried in the background for about 5 s (readers refetch the list on reconnect and `team-resync`). The answer is the stored alert, seen by its author. At most 10 requests a minute per user, on their own counter. Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name TeamsAlertsCreate
   * @summary Alert a TeamView team to a coin
   * @request POST:/teamview/teams/{id}/alerts
   * @secure
   */
  teamsAlertsCreate = (id: number, payload: DtoTeamviewAlertForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesTeamviewAlert,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | ControllersApiErrorResponse
      | string
    >({
      path: `/teamview/teams/${id}/alerts`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Marks exactly the given alerts seen for the caller. Ids that are not alerts of this team, or are older than 7 days, are left out; marking again is harmless. Active members only, the owner included (403 otherwise). Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name TeamsAlertsSeenCreate
   * @summary Mark TeamView team alerts seen
   * @request POST:/teamview/teams/{id}/alerts/seen
   * @secure
   */
  teamsAlertsSeenCreate = (id: number, payload: DtoTeamviewAlertsSeenForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessNoData,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | ControllersApiErrorResponse
      | string
    >({
      path: `/teamview/teams/${id}/alerts/seen`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description How many alerts of the last 7 days the caller has not marked seen, over the whole window (the bell badge), counting the alerts `GET /teamview/teams/{id}/alerts` lists. Active members only, the owner included (403 otherwise). Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name TeamsAlertsUnseenCountDetail
   * @summary Count my unseen TeamView team alerts
   * @request GET:/teamview/teams/{id}/alerts/unseen-count
   * @secure
   */
  teamsAlertsUnseenCountDetail = (id: number, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesTeamviewAlertsUnseen,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | ControllersApiErrorResponse | string
    >({
      path: `/teamview/teams/${id}/alerts/unseen-count`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description The global drawings on `symbol` of every Active member of the team other than the caller, read-only. `since` lists the versions the caller already holds, `<user_id>:<version>` comma separated. Per member: `changes` (in order, each at its `version`; empty when nothing changed) when the caller's version is still in the change log and no full save followed it, else `full`, the whole set as a JSON string `{"overlays": [...]}`. A member `since` does not name is sent in full. `version` is the member's drawings version now; `persisted` is each of the member's live tabs' durable acknowledgement, read in the same snapshot. Teammates get the user's own drawing tools only (system overlays are dropped) with name, id, points, styles and, on text tools, extendData; a change that turns a drawing into something teammates may not see arrives as a `delete` of its id (deletes of ids the caller never had are to be ignored). Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name TeamsDrawingsDetail
   * @summary Teammates' drawings on a symbol
   * @request GET:/teamview/teams/{id}/drawings
   * @secure
   */
  teamsDrawingsDetail = (
    id: number,
    query: {
      /**
       * @maxLength 4096
       * @example "70499:56,70501:12"
       */
      since?: string;
      /**
       * @minLength 1
       * @maxLength 255
       * @example "BINANCE:BTCUSDT.P"
       */
      symbol: string;
    },
    params: RequestParams = {},
  ) =>
    this.request<
      ControllersApiSuccessArrayServicesTeamviewMemberDrawings,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | ControllersApiErrorResponse
      | string
    >({
      path: `/teamview/teams/${id}/drawings`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Owner only. Emails the team's invite link; the answer is the same whether or not the address has an account. At most 20 per owner per UTC day (429 `invite_limit_reached`). Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name TeamsInviteEmailCreate
   * @summary Email a TeamView invite
   * @request POST:/teamview/teams/{id}/invite-email
   * @secure
   */
  teamsInviteEmailCreate = (id: number, payload: DtoTeamviewInviteEmailForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessNoData,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | ControllersApiErrorResponse
    >({
      path: `/teamview/teams/${id}/invite-email`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description The caller leaves (or withdraws a pending request); they may ask to join again later. The owner cannot leave (403). Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name TeamsLeaveCreate
   * @summary Leave a TeamView team
   * @request POST:/teamview/teams/{id}/leave
   * @secure
   */
  teamsLeaveCreate = (id: number, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessNoData,
      ControllersUnauthorizedResponse | ControllersApiWarningResponse | ControllersApiErrorResponse | string
    >({
      path: `/teamview/teams/${id}/leave`,
      method: "POST",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Active members only. `color` is a palette token name; one another Active member has → 409 `color_taken` (a Pending member's does not block). Teammates get a `team-members` event. Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name TeamsMeColorUpdate
   * @summary Set my colour in a TeamView team
   * @request PUT:/teamview/teams/{id}/me/color
   * @secure
   */
  teamsMeColorUpdate = (id: number, payload: DtoTeamviewColorForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessNoData,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | ControllersApiErrorResponse
      | string
    >({
      path: `/teamview/teams/${id}/me/color`,
      method: "PUT",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description The owner sets any Active member's colour; a member only their own (403 otherwise, or when the member is not Active). `color` is a palette token name; one another Active member has → 409 `color_taken` (a Pending member's does not block). Teammates get a `team-members` event. Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name TeamsMembersColorUpdate
   * @summary Set a member's colour in a TeamView team
   * @request PUT:/teamview/teams/{id}/members/{user_id}/color
   * @secure
   */
  teamsMembersColorUpdate = (id: number, userId: number, payload: DtoTeamviewColorForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessNoData,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | ControllersApiErrorResponse
      | string
    >({
      path: `/teamview/teams/${id}/members/${userId}/color`,
      method: "PUT",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Owner only. `active` approves a request or brings a removed member back (409 `team_full` when no seat is left); `declined` declines a request or removes a member. A member who left cannot be changed (403). Setting the current status changes nothing. Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name TeamsMembersStatusCreate
   * @summary Approve, decline, remove or bring back a member
   * @request POST:/teamview/teams/{id}/members/{user_id}/status
   * @secure
   */
  teamsMembersStatusCreate = (
    id: number,
    userId: number,
    payload: DtoTeamviewMemberStatusForm,
    params: RequestParams = {},
  ) =>
    this.request<
      ControllersApiSuccessNoData,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | ControllersApiErrorResponse
      | string
    >({
      path: `/teamview/teams/${id}/members/${userId}/status`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Sets the caller's share mode in one team they are an Active member of: `0` the trades they tick, `1` all closed trades, `2` all trades. Every switch moves the caller's share revision in the team; it answers only once the team's members got `team-policy` and the caller's sessions got `team-share-mode`. Not an Active member → 403 `not_active_member`. 409 `share_mode_conflict` when the caller's sharing in the team changed meanwhile: refetch the teams and retry once. Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name TeamsShareModeUpdate
   * @summary Set which of my trades one team sees
   * @request PUT:/teamview/teams/{id}/share-mode
   * @secure
   */
  teamsShareModeUpdate = (id: number, payload: DtoTeamviewShareModeForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesTeamviewShareModeResult,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | string
      | ControllersApiErrorResponse
    >({
      path: `/teamview/teams/${id}/share-mode`,
      method: "PUT",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description One page of the trades of the team's Active members (`me`: the caller's own) that overlap [`from`, `to`) ms: opened before `to`, and closed after `from` or still open. A window starting inside the last 7 days keeps every open trade; an older window leaves out trades opened more than 30 days before `from`, as `GET /trades/window-trades` does. Each member's own plan window limits their rows (a Free member's trades closed more than 31 days ago are never shown), whatever the caller's plan. A teammate's rows are only those their sharing in the team shows (`Trades I tick`: ticked trades; `All closed`: closed trades; `All`: every trade), with their team `note`; they carry percent, prices and times only. `net_profit`, `shared` and `share_updated_rev` are on the caller's own rows. On the novice plan `leverage` is 0, as on `GET /trades`. At most 20,000 trades are selected, the ones whose open time is nearest the window centre (`truncated` is true when more matched), and sent 5,000 per page ordered by (open_time, user_id, id). `cursor` asks the next page: send it with the same `from`, `to` and `user_id`; it is absent on the last page and expires after an hour (400 `invalid_cursor`). `useq` is each member's live-event watermark read before the first page, the same on every page. `user_id` reads one Active member (404 otherwise); `members` then holds that member alone. `to - from` is at most 3 years. Requires the `teamview` beta. Every row carries `coin`, TeamView's key across exchanges (Hyperliquid `ETHUSDC`, Kraken futures `ETHUSD` and Binance `ETHUSDT` are all `ETH`; `ETHBTC` stays `ETHBTC`; `GET /exchanges/markets` rows carry the same), and `spot` (true on a spot venue). `coin` and `spot` are the chart's (`coin` at most 40 characters; `spot` required with it): every row of that coin and market type carries `fills`, the trade's fills by time (`time` ms, `price`, `side` BUY or SELL; never a size), its first and last 500 when it has more, `[]` when it has none. Rows of other coins or the other market type, and every row when `coin` is absent, have no `fills`. One page carries at most 50,000 fills: past that every trade keeps only its first and last n (the same n for all, the newest rows a few more) and is marked `fills_trimmed: true` (the trade detail has them all). `team-trade` frames carry the trade's whole `fills` the same way (none on a deleted trade; absent during a deploy when the sending node predates fills: keep yours). Reads come from the recent-trades cache, built once per member and kept live; while another request builds a member's cache the read waits for it, and past 10 s answers 503 `teamview_cache_building` (retry).
   *
   * @tags teamview, internal
   * @name TeamsTradesDetail
   * @summary List a TeamView team's trades over a window
   * @request GET:/teamview/teams/{id}/trades
   * @secure
   */
  teamsTradesDetail = (
    id: string,
    query: {
      /**
       * Coin is the chart's coin, as the trades and markets carry it (e.g.
       * ETH): the rows of that coin and market type carry their fills.
       * @maxLength 40
       * @example "ETH"
       */
      coin?: string;
      /** @maxLength 4096 */
      cursor?: string;
      from: number;
      /**
       * Spot is the chart's market type, required with coin: true for a spot
       * chart, false for a perp chart.
       * @example false
       */
      spot?: boolean;
      to: number;
      user_id?: number;
    },
    params: RequestParams = {},
  ) =>
    this.request<
      ControllersApiSuccessServicesTeamviewTradesResponse,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | ControllersApiErrorResponse
      | string
    >({
      path: `/teamview/teams/${id}/trades`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description One trade of an Active member of the team (`me`: one of the caller's), by the member's user id and the trade id, with its fills (time, price, side) and stored screener values (`trade_extra`, premium values 0 on the novice plan, omitted when none). A teammate's trade has no sizes or money: no `own`, no fill `qty`, no `net_profit`. The caller's own trade adds `own` (qty, volume, fees = commission, net profit) and each fill's `qty`. 404 when the member is not Active, or the trade is archived, deleted, older than the member's plan window or not shown to the caller by the member's sharing in the team. `share_rev` is the member's sharing revision the read used (0 for `me`). Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name TeamsTradesDetail2
   * @summary Get one trade of a TeamView member
   * @request GET:/teamview/teams/{id}/trades/{user_id}/{trade_id}
   * @originalName teamsTradesDetail
   * @duplicate
   * @secure
   */
  teamsTradesDetail2 = (id: string, userId: number, tradeId: number, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesTeamviewTradeDetail,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | ControllersApiErrorResponse
      | string
    >({
      path: `/teamview/teams/${id}/trades/${userId}/${tradeId}`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description The TraderView watchlist of every Active member of the team (`me`: the caller's own), owner first: `[{user_id, rev, watches}]`, members without watches included (`watches: []`, `rev` 0 when they never watched), so a list emptied while you were away still replaces the one you hold. Apply a list only over an older `rev` of that member; `team-watch` events carry the same shape. Reread on `team-watch-ready`, `team-resync` and `team-members`. Same access as the team trades read: the owner and Active members (403 otherwise); an admin holding `teamview:view_any` reads it as a hidden viewer. Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name TeamsWatchesDetail
   * @summary List a TeamView team's watched coins
   * @request GET:/teamview/teams/{id}/watches
   * @secure
   */
  teamsWatchesDetail = (id: string, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessArrayServicesTraderviewWatchList,
      ControllersApiErrorResponse | ControllersUnauthorizedResponse | ControllersApiWarningResponse | string
    >({
      path: `/teamview/teams/${id}/watches`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description The caller's own share state of one trade, as `PUT /teamview/trades/{trade_id}/share` answers it, whatever the journal's saved filters. A trade without a tick or note answers `shared` false, `note` "" and `updated_rev` 0. Not the caller's trade → 404 `trade_not_found`. Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name TradesShareDetail
   * @summary Read the team tick and note of one of my trades
   * @request GET:/teamview/trades/{trade_id}/share
   * @secure
   */
  tradesShareDetail = (tradeId: number, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesTeamviewTradeShare,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | string
      | ControllersApiErrorResponse
    >({
      path: `/teamview/trades/${tradeId}/share`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Sets the team tick of one of the caller's trades. A ticked trade shows in the caller's teams set to show ticked trades. An untick answers only once every such team was cut: their members get `team-policy` (with `trade_id` where the team showed the trade) and drop the trade. The caller's sessions get `trade-share`. Not the caller's trade → 404 `trade_not_found`. Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name TradesShareUpdate
   * @summary Tick or untick one of my trades for my teams
   * @request PUT:/teamview/trades/{trade_id}/share
   * @secure
   */
  tradesShareUpdate = (tradeId: number, payload: DtoTeamviewTradeShareForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesTeamviewTradeShare,
      | ServicesValidationErrorResponse
      | ControllersUnauthorizedResponse
      | ControllersApiWarningResponse
      | string
      | ControllersApiErrorResponse
    >({
      path: `/teamview/trades/${tradeId}/share`,
      method: "PUT",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Sets the team note of one of the caller's trades; the tick stays. Surrounding spaces are trimmed and an empty note clears it. More than 500 characters (code points) → 400 `note_too_long`. Teammates who see the trade see the note. The caller's sessions get `trade-share`. Not the caller's trade → 404 `trade_not_found`. Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name TradesTeamNoteUpdate
   * @summary Set the team note of one of my trades
   * @request PUT:/teamview/trades/{trade_id}/team-note
   * @secure
   */
  tradesTeamNoteUpdate = (tradeId: number, payload: DtoTeamviewTradeNoteForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesTeamviewTradeShare,
      ControllersApiWarningResponse | ControllersUnauthorizedResponse | string | ControllersApiErrorResponse
    >({
      path: `/teamview/trades/${tradeId}/team-note`,
      method: "PUT",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Registers which team one browser tab watches, so the team's live events (`team-*`, see `GET /teamview/sse-events`) reach the caller's SSE stream. Send it when the tab's team changes and every 60 s as a heartbeat: a watch expires 150 s after its last call. `team_id` is a team id (the caller must be an Active member: 403 otherwise, 404 for no such team), `"me"` (the caller's own trades, the solo view) or null (the tab watches nothing). The stream then sends `team-watch-ready {tab_id, team_id}` once the watch is live where the stream is served: read the first snapshot after it (or after 3 s without it). Requires the `teamview` beta.
   *
   * @tags teamview, internal
   * @name WatchUpdate
   * @summary Watch a TeamView team from a tab
   * @request PUT:/teamview/watch
   * @secure
   */
  watchUpdate = (payload: DtoTeamviewWatchForm, params: RequestParams = {}) =>
    this.request<
      ControllersApiSuccessServicesTeamviewWatchLease,
      ControllersApiWarningResponse | ControllersUnauthorizedResponse | ControllersApiErrorResponse | string
    >({
      path: `/teamview/watch`,
      method: "PUT",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
}

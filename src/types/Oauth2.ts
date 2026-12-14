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
  ControllersApiSuccessServicesApiUser,
  ControllersUnauthorizedResponse,
  DtoOauth2SwapForm,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Oauth2<SecurityDataType = unknown> extends HttpClient<SecurityDataType> {
  /**
   * @description Use the Stream for Server-Sent Events (SSE) to receive messages from the server. Authorization must be provided through the Authorization header with a Bearer token or the API-KEY Header. Use a polyfill to modify the standard browser implementation if necessary. ## Events: | Event ID             | Return Object      | Description                                                                         | Action Required                                  | | -------------------- | ------------------ | ----------------------------------------------------------------------------------- | ------------------------------------------------ | | `trade`              | Trade              | Triggered only when a new trade is opened; owner's own copy (TeamView beta) adds team_shared, team_share_rev, team_note. | None                                             | | `trades`             | Empty              | Signals to update the trades list. Common after an API key connection.              | Update trades list                               | | `profile`            | Empty              | Indicates a need to update user data.                                               | Update user data using `/auth/me`                | | `transaction`        | Empty              | Signals that the list of transactions and their payment statuses should be updated. | Update list of transactions and payment statuses | | `risk-management`    | RiskManagementLog  | Sent if a new risk management violation occurs.                                     | None                                             | | `trade-update`       | Trade              | Sent after trade data is updated, including new executions on the exchange.         | None                                             | | `notification`       | NotificationPublic | Indicates a new notification.                                                       | None                                             | | `apikey`             | ApiKey             | Sent when the API key's status changes, e.g., from disconnected to connected.       | None                                             | | `telegram-connected` | TelegramConnect    | Indicates a successful connection to Telegram.                                      | None                                             | | `discord-connected`  | DiscordConnect     | Indicates a successful connection to Discord.                                       | None                                             | | `ui-prefs`           | UIPrefsSSEPayload  | Preference keys just written by another device of the same user (`PUT /ui-prefs`). | Apply items whose `ts` is newer than the local copy; skip when `origin` is this device | | `trade-share`        | TradeShareSSEPayload `{trade_id, shared, note, updated_rev}` | TeamView: one of the user's trades was ticked, unticked or got its team note (any device). | Apply when `updated_rev` is higher than the one held for the trade | | `team-share-mode`    | TeamShareModeSSEPayload `{team_id, mode, share_rev}` | TeamView: the user switched their share mode in a team (any device). `mode`: `0` ticked trades, `1` closed trades, `2` all trades. | Apply when `share_rev` is higher than the team's `my_share_rev` | ## TeamView team events Sent only to a stream opened with `tvp=1` in its query, for the `teamview` beta. Every event carries `team_id` (a team id, or `"me"`). Payload types: swagger `services.TeamviewSSEEventCatalog` (documentation-only `GET /teamview/sse-events`). Rows below cover the events and fields of trade sharing. | Event ID      | Return Object | Description | Action Required | | ------------- | ------------- | ----------- | --------------- | | `team-trade`  | TeamTradeSSEPayload `{team_id, kind, useq, share_rev, open_delta, trade}` | One change of what the team sees of a member's trades. A teammate gets one per visible change and nothing for hidden activity. `kind`: `opened`, `updated`, `closed`, `deleted` (gone, or hidden now; a teammate's frame carries the trade's identity and `close_time` only), `shared` (visible now because the member ticked it). `useq`: a teammate's visible sequence in the team; the user's own sequence on their own frames. `share_rev`: the member's share revision the frame was built under (0 on own frames). `open_delta`: `-1`, `0` or `+1`, the change of the member's visible open trades (0 on own frames). | Drop a frame whose `share_rev` is below the one held for that member. Count open trades by `open_delta`, not by `kind`. `shared`: upsert and mark new, no sound | | `team-policy` | TeamPolicySSEPayload `{team_id, user_id, share_rev, trade_id?}` | A member's sharing in the team was cut (mode switch, untick, history rewrite) and has a new `share_rev`. `trade_id` (absent when none): a trade of theirs to drop at once. | Raise the held `share_rev`, drop `trade_id`, refetch the member and replace their rows, counts and marks | | `team-resync` | TeamResyncSSEPayload `{team_id}` | An event could not be queued or authorised. `team_id`: a team, `"me"`, or `"*"` (every team). | Refetch the team (`"*"`: every team) and treat every member as cut, as on `team-policy` |
   *
   * @tags sse
   * @name GetOauth2
   * @summary SSE Stream for OAuth2 Clients
   * @request GET:/oauth2/sse/{key}
   * @secure
   */
  getOauth2 = (key: string, params: RequestParams = {}) =>
    this.request<void, ControllersUnauthorizedResponse | string | ControllersApiErrorResponse>({
      path: `/oauth2/sse/${key}`,
      method: "GET",
      secure: true,
      ...params,
    });
  /**
   * @description Exchanges a 1-minute temporary OAuth2 token for a permanent User API Key. This request must be authenticated with the 3rd party's service API key.
   *
   * @tags users
   * @name TokenCreate
   * @summary Exchange authorization code for API key
   * @request POST:/oauth2/token
   * @secure
   */
  tokenCreate = (payload: DtoOauth2SwapForm, params: RequestParams = {}) =>
    this.request<ControllersApiSuccessServicesApiUser, ControllersUnauthorizedResponse>({
      path: `/oauth2/token`,
      method: "POST",
      body: payload,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
}

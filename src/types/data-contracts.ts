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

export interface ChatChatMessage {
  content?: string;
  name?: string;
  role?: ChatChatRole;
  tool_call_id?: string;
  tool_calls?: ChatToolCall[];
}

export enum ChatChatRole {
  RoleSystem = "system",
  RoleUser = "user",
  RoleAssistant = "assistant",
  RoleTool = "tool",
}

export interface ChatExportPayload {
  owner_user_id?: number;
  rounds?: ChatExportedRound[];
  thread_id?: number;
  thread_uid?: string;
}

export interface ChatExportedRound {
  messages?: ChatChatMessage[];
  model?: string;
  reasoning_effort?: string;
  round_index?: number;
  temperature?: number;
  tools?: ChatToolSpec[];
  turn_index?: number;
}

export interface ChatToolCall {
  arguments?: string;
  id?: string;
  name?: string;
}

export interface ChatToolSpec {
  description?: string;
  name?: string;
  parameters?: string;
}

export interface ControllersAnalyzerNotesResponse {
  data?: Record<string, ServicesAnalyzerNote[]>;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersAnalyzerWeekResponse {
  balanceGain?: string;
  balanceHistory?: string;
  balanceHistoryGroupBy?: string;
  cumulativeHistory?: string;
  cumulativeHistoryGroupBy?: string;
  data?: ServicesTradeSummary[];
  /** DayStats is sent only on week requests with withStats=true. */
  dayStats?: Record<string, ServicesAnalyzerStats>;
  /** Sent only with withStats=true: stat keys whose source this request skipped. */
  deferred?: string[];
  /** Sent only with withStats=true: stat key → lowest plan that unlocks it. */
  locked?: Record<string, ServicesMembership>;
  /** Sent only with withStats=true. */
  stats?: ServicesAnalyzerStats;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiErrorResponse {
  /** @example "Internal server error" */
  message?: string;
  /** @example "error" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayControllersOauthGrantView {
  data?: ControllersOauthGrantView[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayControllersPublicProfileSitemapEntry {
  data?: ControllersPublicProfileSitemapEntry[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesActivationRow {
  data?: ServicesActivationRow[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesApiKey {
  data?: ServicesApiKey[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesArtifact {
  data?: ServicesArtifact[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesArtifactVersionDTO {
  data?: ServicesArtifactVersionDTO[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesBaseConnection {
  data?: ServicesBaseConnection[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesCategory {
  data?: ServicesCategory[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesDashboard {
  data?: ServicesDashboard[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesFeedNotificationFeedItem {
  data?: ServicesFeedNotificationFeedItem[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesFile {
  data?: ServicesFile[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesFleetInstanceDTO {
  data?: ServicesFleetInstanceDTO[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesFleetNodeDTO {
  data?: ServicesFleetNodeDTO[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesLeaguePointCheck {
  data?: ServicesLeaguePointCheck[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesLeaguePointCheckPublicItem {
  data?: ServicesLeaguePointCheckPublicItem[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesMarket {
  data?: ServicesMarket[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesOrder {
  data?: ServicesOrder[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesPaymentGateway {
  data?: ServicesPaymentGateway[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesReferralWithdrawal {
  data?: ServicesReferralWithdrawal[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesRiskManagementBacktestResult {
  data?: ServicesRiskManagementBacktestResult[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesTag {
  data?: ServicesTag[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesTeamTopData {
  data?: ServicesTeamTopData[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesTeamviewAlert {
  data?: ServicesTeamviewAlert[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesTeamviewMemberDrawings {
  data?: ServicesTeamviewMemberDrawings[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesTeamviewTeam {
  data?: ServicesTeamviewTeam[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesTraderviewWatchList {
  data?: ServicesTraderviewWatchList[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayServicesTransaction {
  data?: ServicesTransaction[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessArrayString {
  data?: string[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessControllersApiUserNewsTokenData {
  data?: ControllersApiUserNewsTokenData;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessControllersArtifactManifestResponse {
  data?: ControllersArtifactManifestResponse;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessControllersEmailPreferencesData {
  data?: ControllersEmailPreferencesData;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessControllersExchangePublicListData {
  data?: ControllersExchangePublicListData;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessControllersFeedNotificationAdminCreateData {
  data?: ControllersFeedNotificationAdminCreateData;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessControllersFeedNotificationLikeData {
  data?: ControllersFeedNotificationLikeData;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessControllersHotCoinsDetailed {
  data?: ControllersHotCoinsDetailed;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessControllersOauthAuthorizeContext {
  data?: ControllersOauthAuthorizeContext;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessControllersOauthAuthorizeResult {
  data?: ControllersOauthAuthorizeResult;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessControllersRegisterEmailData {
  data?: ControllersRegisterEmailData;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessControllersRegisterStateData {
  data?: ControllersRegisterStateData;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessControllersUpdateDescBulkData {
  data?: ControllersUpdateDescBulkData;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessDtoChatMemory {
  data?: DtoChatMemory;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessInt64 {
  data?: number;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesApiKey {
  data?: ServicesApiKey;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesApiUser {
  data?: ServicesApiUser;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesChartCandleSources {
  data?: ServicesChartCandleSources;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesChartCandles {
  data?: ServicesChartCandles;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesChartPrecision {
  data?: ServicesChartPrecision;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesDashboard {
  data?: ServicesDashboard;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesExchangePublicItem {
  data?: ServicesExchangePublicItem;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesExchangeRequest {
  data?: ServicesExchangeRequest;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesExchangeRequestsAdminSummary {
  data?: ServicesExchangeRequestsAdminSummary;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesFeedNotificationAnalyticsCounts {
  data?: ServicesFeedNotificationAnalyticsCounts;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesFeedNotificationComment {
  data?: ServicesFeedNotificationComment;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesFilterCatalogPayload {
  data?: ServicesFilterCatalogPayload;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesFilterPreset {
  data?: ServicesFilterPreset;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesMarketSubscribeResult {
  data?: ServicesMarketSubscribeResult;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesNotificationTemplate {
  data?: ServicesNotificationTemplate;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesPromoCodeApplyResult {
  data?: ServicesPromoCodeApplyResult;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesPromoCodePreview {
  data?: ServicesPromoCodePreview;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesPublicAnnouncementDetail {
  data?: ServicesPublicAnnouncementDetail;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesPulseWeek {
  data?: ServicesPulseWeek;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesReferralDashboard {
  data?: ServicesReferralDashboard;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesReferralWithdrawal {
  data?: ServicesReferralWithdrawal;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesSSEChatProgressEventCatalog {
  data?: ServicesSSEChatProgressEventCatalog;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesSSEFeedNotificationEventCatalog {
  data?: ServicesSSEFeedNotificationEventCatalog;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesSSETradeEventCatalog {
  data?: ServicesSSETradeEventCatalog;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesStripeRenewalCash {
  data?: ServicesStripeRenewalCash;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesTag {
  data?: ServicesTag;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesTagCategory {
  data?: ServicesTagCategory;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesTeam {
  data?: ServicesTeam;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesTeamMember {
  data?: ServicesTeamMember;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesTeamWithStatsAndMember {
  data?: ServicesTeamWithStatsAndMember;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesTeamviewAlert {
  data?: ServicesTeamviewAlert;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesTeamviewAlertsUnseen {
  data?: ServicesTeamviewAlertsUnseen;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesTeamviewInvite {
  data?: ServicesTeamviewInvite;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesTeamviewLimitsResponse {
  data?: ServicesTeamviewLimitsResponse;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesTeamviewSSEEventCatalog {
  data?: ServicesTeamviewSSEEventCatalog;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesTeamviewShareModeResult {
  data?: ServicesTeamviewShareModeResult;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesTeamviewTeam {
  data?: ServicesTeamviewTeam;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesTeamviewTeamDetail {
  data?: ServicesTeamviewTeamDetail;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesTeamviewTradeDetail {
  data?: ServicesTeamviewTradeDetail;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesTeamviewTradeShare {
  data?: ServicesTeamviewTradeShare;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesTeamviewTradesResponse {
  data?: ServicesTeamviewTradesResponse;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesTeamviewWatchLease {
  data?: ServicesTeamviewWatchLease;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesTraderviewWatchList {
  data?: ServicesTraderviewWatchList;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesTransactionQuote {
  data?: ServicesTransactionQuote;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesUserPrefsPage {
  data?: ServicesUserPrefsPage;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesUserPrefsWriteResult {
  data?: ServicesUserPrefsWriteResult;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessServicesWidgetPreviewResponse {
  data?: ServicesWidgetPreviewResponse;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessString {
  data?: string;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessNoData {
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiSuccessResponse {
  data?: any;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiUserNewsTokenData {
  api_key?: string;
  id?: number;
  name?: string;
}

export interface ControllersApiUsersListResponse {
  data?: ServicesApiUser[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersApiWarningResponse {
  /**
   * Code is an optional machine-readable identifier (e.g. "demo_read_only",
   * "demo_unavailable") for clients to branch on without parsing Message.
   * @example "demo_read_only"
   */
  code?: string;
  /** @example "Custom error" */
  message?: string;
  /** @example "warning" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersArtifactManifestResponse {
  manifest_json?: string;
  signature?: string;
  signer_key?: string;
}

export interface ControllersBulkSignUpSuccessResponse {
  data?: ServicesBulkSignUpResponse[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersContactBadRequestResponse {
  errors?: ServicesValidationErrors;
  /** @example "Captcha verification failed. Please try again." */
  message?: string;
  /** @example "error" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersDemoSessionSuccessResponse {
  /**
   * Access token for internal authorization
   * @example "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImphcGFuc3RvcmVsaWZlQGdtYWlsLmNvbSIsInVzZXIiOnRydWUsImV4cCI6MTY1NDc4NzY0MCwiaWF0IjoxNjU0Nzg0MDQwLCJpc3MiOiJUTU0ifQ.Qc7yrSiEtqiN2NnF2krXulNot5X2OvC25eILYrssPtE"
   */
  access_token?: string;
  /**
   * Token valid until unix timestamp in seconds
   * @example 1654987850
   */
  expires_at?: number;
  /**
   * Status "success"
   * @example "success"
   */
  status?: string;
}

export interface ControllersDiscordListResponse {
  data?: ServicesDiscordConnect[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersEmailPreferencesData {
  /** @example false */
  all?: boolean;
  /** @example ["news"] */
  feeds?: string[];
  /** @example ["guides"] */
  optouts?: string[];
}

export interface ControllersExchange {
  enabled?: number;
  id?: ServicesExchangeID;
  name?: string;
}

export interface ControllersExchangePublicListData {
  items?: ServicesExchangePublicItem[];
}

export interface ControllersExchangesListResponse {
  data?: ControllersExchange[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersFeedNotificationAdminCreateData {
  id?: number;
  ids?: number[];
}

export interface ControllersFeedNotificationAdminDetailResponse {
  data?: ServicesFeedNotificationAdminDetail;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersFeedNotificationAdminUpdateResponse {
  data?: ServicesFeedNotificationAdminDetail;
  removed_votes?: number;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersFeedNotificationLikeData {
  liked?: boolean;
}

export interface ControllersFeedNotificationThreadDetail {
  comments?: ServicesFeedNotificationComment[];
  notification?: ServicesFeedNotification;
  translations?: ServicesFeedNotificationTranslation[];
  user?: ServicesSafeUser;
  user_in_audience?: boolean;
}

export interface ControllersFeedNotificationThreadDetailResponse {
  data?: ControllersFeedNotificationThreadDetail;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
  thread_state?: ServicesFeedNotificationThreadState;
}

export interface ControllersFeedNotificationThreadInboxResponse {
  data?: ServicesFeedNotificationThreadSummary[];
  search_truncated?: boolean;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersFeedNotificationTranslationsPatchResponse {
  data?: any;
  skipped?: string[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
  translations?: ServicesFeedNotificationTranslation[];
  written?: string[];
}

export interface ControllersFilesResponse {
  data?: ServicesFile[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersFilterPresetsListResponse {
  data?: ServicesFilterPreset[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersFleetSetTargetVersionForm {
  version?: string;
}

export interface ControllersGlobalChartConflictResponse {
  /**
   * Code is an optional machine-readable identifier (e.g. "demo_read_only",
   * "demo_unavailable") for clients to branch on without parsing Message.
   * @example "demo_read_only"
   */
  code?: string;
  /**
   * Data is the stored drawings JSON, as a string.
   * @example "[]"
   */
  data: string;
  /** @example "Custom error" */
  message?: string;
  /** @example "warning" */
  status?: ControllersResponseStatusMessage;
  /** @example 4 */
  version: number;
}

export interface ControllersGlobalChartDataResponse {
  /**
   * Data is the drawings JSON, as a string; empty when nothing is saved.
   * @example "[]"
   */
  data: string;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
  /** @example 3 */
  version: number;
}

export interface ControllersGlobalChartSaveResponse {
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
  /** @example 4 */
  version: number;
}

export interface ControllersHotCoins {
  "15M"?: string[];
  "1H"?: string[];
  "24H"?: string[];
  "5M"?: string[];
}

export interface ControllersHotCoinsDetailed {
  "15M"?: ServicesTopCoinDetail[];
  "1H"?: ServicesTopCoinDetail[];
  "24H"?: ServicesTopCoinDetail[];
  "5M"?: ServicesTopCoinDetail[];
}

export interface ControllersHotCoinsResponse {
  data?: ControllersHotCoins;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersLoadBoardResponse {
  dashboard?: ServicesDashboard;
  /**
   * EffectiveGroupBy is keyed by widget id, exactly like ServerData, and
   * carries only the widgets whose groupBy the SERVER derived for this
   * render (see services.AdaptiveGroupByResolver). A present key IS the
   * auto flag, so there is no second map. It sits next to `serverData`,
   * deliberately outside each widget's `filters`: a client that persisted
   * what it displayed would otherwise make the derived value permanent.
   */
  effectiveGroupBy?: Record<string, string>;
  errors?: Record<string, string>;
  filter_catalog_snapshot?: ServicesFilterCatalogSnapshot;
  /**
   * Meta is keyed by widget id like ServerData and carries only the
   * widgets that report meta (today: screener_split coverage).
   */
  meta?: Record<string, ServicesWidgetMeta>;
  public_profile?: ServicesPublicProfile;
  serverData?: Record<string, string>;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersLoadLayoutResponse {
  data?: ServicesDashboard;
  public_profile?: ServicesPublicProfile;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersLoginSuccessResponse {
  /**
   * Access token for internal authorization
   * @example "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImphcGFuc3RvcmVsaWZlQGdtYWlsLmNvbSIsInVzZXIiOnRydWUsImV4cCI6MTY1NDc4NzY0MCwiaWF0IjoxNjU0Nzg0MDQwLCJpc3MiOiJUTU0ifQ.Qc7yrSiEtqiN2NnF2krXulNot5X2OvC25eILYrssPtE"
   */
  access_token?: string;
  /**
   * Token valid until unix timestamp in seconds
   * @example 1654987850
   */
  expires_at?: number;
  /**
   * Status "success"
   * @example "success"
   */
  status?: string;
}

export interface ControllersMarketStartData {
  candles?: ServicesExchangeID[];
  connection_id?: string;
  limits?: ServicesMarketLimits;
  prices?: ServicesExchangeID[];
}

export interface ControllersMarketSubscribeForm {
  candles?: ServicesMarketPair[];
  connection_id: string;
  prices?: ServicesMarketPair[];
}

export interface ControllersMeSuccessResponse {
  data?: ServicesUserWithRelations;
  /** @example "success" */
  status?: string;
}

export interface ControllersMentorGroupResponse {
  data?: ServicesMentorGroup;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersMentorGroupsActiveResponse {
  data?: ServicesMentorGroup[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersMentorListResponse {
  data?: ServicesMentorGroup[];
  join_requests?: ServicesStudent[];
  joined?: ServicesMentorGroup[];
  publicGroups?: ServicesMentorGroup[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersMentorResponse {
  data?: ServicesMentorGroup;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersOauthAuthorizeContext {
  /**
   * AlreadyGranted is true when a live grant already covers every listed
   * scope, letting the UI render "reconnect" instead of "authorize".
   */
  already_granted?: boolean;
  /**
   * ClientHost is the host of the client_id URL — the verified identity.
   * EMPTY for a self-registered client: its client_id is an opaque `dcr_…`
   * string, not a host, and rendering it in the position the screen reserves
   * for a verified identity would be a lie.
   */
  client_host?: string;
  client_id?: string;
  client_name?: string;
  client_uri?: string;
  /**
   * ClientVerified says whether ANYTHING about this client was checked by us.
   * True for cimd (control of the client_id URL was proven) and for
   * preregistered (we created the row). FALSE for a client that registered
   * itself through RFC 7591, where the name, logo and client_uri are strings
   * it chose thirty seconds ago — the screen must say so rather than present
   * "Cursor" with the same weight as a verified identity.
   */
  client_verified?: boolean;
  /**
   * IsLoopback warns that the callback goes to a process on the user's own
   * machine. Any local process can bind a port and claim a legitimate
   * client_id, so a loopback callback cannot be attributed to a specific
   * application — CIMD cannot prevent that, only disclosure can.
   */
  is_loopback?: boolean;
  logo_uri?: string;
  policy_uri?: string;
  /** RedirectHost is where the browser will actually land. */
  redirect_host?: string;
  /** RedirectURI is the validated URI the code will be delivered to. */
  redirect_uri?: string;
  /** Resource is the RFC 8707 resource indicator the token will be bound to. */
  resource?: string;
  /**
   * Scopes is the resolved set to display, already narrowed to what this
   * server supports.
   */
  scopes?: string[];
  tos_uri?: string;
}

export interface ControllersOauthAuthorizeRequest {
  /** Approved is false when the user pressed Deny. */
  approved?: boolean;
  client_id: string;
  code_challenge?: string;
  code_challenge_method?: string;
  nonce?: string;
  redirect_uri: string;
  resource?: string;
  response_type?: string;
  /** Scope is the client's original space-delimited request string. */
  scope?: string;
  /**
   * Scopes is the subset the user actually ticked. When present it wins over
   * Scope — the user may only ever narrow, never widen, the request.
   */
  scopes?: string[];
  state?: string;
}

export interface ControllersOauthAuthorizeResult {
  redirect_to?: string;
}

export interface ControllersOauthClientRegistrationResponse {
  client_id?: string;
  /** ClientIDIssuedAt is unix seconds, per RFC 7591 §3.2.1. */
  client_id_issued_at?: number;
  client_name?: string;
  client_uri?: string;
  grant_types?: string[];
  logo_uri?: string;
  policy_uri?: string;
  redirect_uris?: string[];
  response_types?: string[];
  software_id?: string;
  software_version?: string;
  token_endpoint_auth_method?: string;
  tos_uri?: string;
}

export interface ControllersOauthGrantView {
  client_host?: string;
  client_id?: string;
  client_name?: string;
  client_verified?: boolean;
  created_at?: string;
  id?: number;
  last_used_at?: string;
  logo_uri?: string;
  scopes?: string[];
}

export interface ControllersOauthProtocolError {
  /** @example "invalid_grant" */
  error?: string;
  error_description?: string;
  error_uri?: string;
}

export interface ControllersOauthTokenResponse {
  access_token?: string;
  /** @example 3600 */
  expires_in?: number;
  refresh_token?: string;
  scope?: string;
  /** @example "Bearer" */
  token_type?: string;
}

export interface ControllersOrdersListResponse {
  data?: ServicesOrder[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
  trades?: ServicesTrade[];
  /**
   * Truncated is true when the trade list was cut at
   * services.DayOrdersMaxTrades (services.ChartWindowMaxTrades for
   * chart-window); the caller should narrow the range.
   */
  truncated?: boolean;
}

export interface ControllersPnlEntry {
  counter?: number;
  dateValue?: string;
  value?: string;
}

export interface ControllersPublicAnnouncementsListResponse {
  data?: any;
  items?: ServicesPublicAnnouncementListItem[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
  total?: number;
}

export interface ControllersPublicProfileResponse {
  data?: ServicesPublicProfile;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersPublicProfileSitemapEntry {
  lastmod?: string;
  url?: string;
}

export interface ControllersPublicProfileStatsResponse {
  data?: ServicesPublicProfileStats;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersPublicProfileTradesResponse {
  /**
   * @min 1
   * @example 1
   */
  current_page?: number;
  data?: ServicesTrade[];
  defaultSort?: boolean;
  last_page?: number;
  per_page?: number;
  per_page_limit?: number;
  sortBy?: string;
  sortDesc?: boolean;
  sort_fields?: string[];
  /**
   * TagCategories are the trade owner's tag categories (builtin + custom,
   * note-scope excluded) that are actually referenced by a tag on at least
   * one trade of the returned page. Always a non-nil slice.
   */
  tag_categories?: ServicesTagCategory[];
  total?: number;
  total_sum?: ServicesTradeSummary;
}

export interface ControllersPublicTradeGroupResponse {
  cumulative_pnl?: Record<string, ControllersPnlEntry>;
  data?: ServicesTrade[];
  from?: number;
  public_profile?: ServicesPublicProfile;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
  /**
   * TagCategories are the trade owner's tag categories (builtin + custom,
   * note-scope excluded) that are actually referenced by a tag on at least
   * one of the returned trades. Always a non-nil slice.
   */
  tag_categories?: ServicesTagCategory[];
  to?: number;
  win_rate?: ControllersPnlEntry;
}

export interface ControllersPublicTradeResponse {
  data?: ServicesTrade;
  drawings?: string;
  public_profile?: ServicesPublicProfile;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
  /**
   * TagCategories are the trade owner's tag categories (builtin + custom,
   * note-scope excluded) that are actually referenced by a tag on the
   * returned trade. Always a non-nil slice.
   */
  tag_categories?: ServicesTagCategory[];
}

export interface ControllersReferralSummaryResponse {
  data?: ServicesUserReferralSummary;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersRefreshSuccessResponse {
  /**
   * Access token for internal authorization
   * @example "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImphcGFuc3RvcmVsaWZlQGdtYWlsLmNvbSIsInVzZXIiOnRydWUsImV4cCI6MTY1NDc4NzY0MCwiaWF0IjoxNjU0Nzg0MDQwLCJpc3MiOiJUTU0ifQ.Qc7yrSiEtqiN2NnF2krXulNot5X2OvC25eILYrssPtE"
   */
  access_token?: string;
  /**
   * Token valid until unix timestamp in seconds
   * @example 1654987850
   */
  expires_at?: number;
  /**
   * Status "success"
   * @example "success"
   */
  status?: string;
}

export interface ControllersRegisterEmailData {
  /** @example "6f1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d" */
  ticket?: string;
  /** @example 123 */
  user_id?: number;
}

export interface ControllersRegisterStateData {
  /**
   * Email the link was mailed to. Empty when State is "invalid". The
   * finish-signup page shows it so the visitor can confirm the address, and
   * renders it as the form's username field — a password manager will not
   * offer to save a new password it cannot pair with an identifier.
   * @example "trader@example.com"
   */
  email?: string;
  /** @example "pending" */
  state?: "pending" | "active" | "invalid";
}

export enum ControllersResponseStatusMessage {
  ResponseStatusSuccess = "success",
  ResponseStatusError = "error",
  ResponseStatusWarning = "warning",
}

export interface ControllersServerStatsResponse {
  data?: ServicesPublicStats;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersSseConnectResponse {
  data?: string;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersTagCategoriesResponse {
  data?: ServicesTagCategory[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersTagsResponse {
  data?: ServicesTag[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersTelegramListResponse {
  data?: ServicesTelegramConnect[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersTickersLeanListResponse {
  data?: string[];
  info?: Record<string, Record<string, ServicesTickerFiltersLean>>;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersTickersListResponse {
  data?: string[];
  info?: Record<string, ServicesTickersInfo>;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersTopTradersSuccessResponse {
  daily_top?: ServicesTop[];
  data?: any;
  last_daily_winners?: ServicesTopWinner[];
  last_monthly_winners?: ServicesTopWinner[];
  monthly_top?: ServicesTop[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersTransactionCreateResponse {
  data?: any;
  redirect_url?: string;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersTranscribeResponse {
  /** @example "2026-05-01T00:00:00Z" */
  cycle_end?: string;
  /** @example 45 */
  duration_billed_seconds?: number;
  /** @example 60 */
  duration_recorded_seconds?: number;
  /** @example 73 */
  minutes_remaining_this_cycle?: number;
  /** @example 47 */
  minutes_used_this_cycle?: number;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
  /** @example "hello world" */
  text?: string;
}

export interface ControllersTranscribeTierLimit {
  /** @example 120 */
  limit_minutes?: number;
  /** @example "gpt-4o-mini-transcribe" */
  model?: string;
  /** @example "novice_plus" */
  tier?: "novice" | "novice_plus" | "trader" | "pro";
}

export interface ControllersTranscribeUsageResponse {
  /** @example "2026-05-01T00:00:00Z" */
  cycle_end?: string;
  /** @example "2026-04-01T00:00:00Z" */
  cycle_start?: string;
  /** @example 120 */
  limit_minutes?: number;
  /** @example 73 */
  remaining_minutes?: number;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
  tier_limits?: ControllersTranscribeTierLimit[];
  /** @example "gpt-4o-mini-transcribe" */
  tier_model?: string;
  /** @example 47 */
  used_minutes?: number;
}

export interface ControllersUIDataResponse {
  data?: ServicesUIData;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersUnauthorizedResponse {
  /** @example "Unauthorized access" */
  message?: string;
  /** @example "error" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersUpdateDescBulkData {
  /**
   * Updated is the number of trades whose stored values actually changed.
   * Trades that were skipped (video link already set while replace is off)
   * or already carried the exact value are not counted.
   * @example 12
   */
  updated?: number;
}

export interface ControllersWeekListResponse {
  data?: ServicesTradeCountByWeek[];
  notes?: ServicesUserNote[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersWidgetUpdateResponse {
  data?: ServicesWidget;
  /**
   * See WidgetPreviewResponse — same contract, same reason for living
   * outside `data.filters`.
   */
  effectiveGroupBy?: string;
  errors?: string;
  groupByAuto?: boolean;
  /**
   * Meta is per-render metadata outside the rows (today: coverage for
   * screener_split). Omitted when the widget reports none.
   */
  meta?: ServicesWidgetMeta;
  serverData?: string;
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
}

export interface ControllersWindowTradesResponse {
  data: ServicesWindowTrade[];
  /** @example "success" */
  status?: ControllersResponseStatusMessage;
  /**
   * Truncated is true when more than services.WindowTradesMaxRows trades
   * matched; the rows nearest the window centre are kept. Always sent.
   */
  truncated: boolean;
}

export interface DtoAPIKeyUpdateColorForm {
  /**
   * @maxLength 11
   * @example "34 197 94"
   */
  color?: string;
}

export interface DtoAnalyzerNoteForm {
  /** @example "Description of the day/week/month" */
  desc?: string;
  id?: number;
  /** @example "2019-01-01" */
  note_at: string;
  /**
   * @min 0
   * @max 5
   * @example 1
   */
  rating?: number;
  /**
   * Possible values: 2 - day, 3 - week, 4 - month
   * @example 1
   */
  type: 2 | 3 | 4;
}

export interface DtoApiKeyCreateForm {
  balances?: DtoBalanceRecord[];
  /**
   * @min 0
   * @max 1
   * @example 1
   */
  enabled?: number;
  exchange_id:
    | 1
    | 2
    | 4
    | 5
    | 6
    | 7
    | 8
    | 9
    | 10
    | 40
    | 41
    | 11
    | 21
    | 12
    | 22
    | 13
    | 14
    | 15
    | 23
    | 24
    | 25
    | 32
    | 33
    | 42
    | 43
    | 44
    | 45
    | 46
    | 50
    | 51
    | 52
    | 53
    | 54
    | 55
    | 56
    | 57
    | 59
    | 60
    | 61;
  /**
   * @minLength 1
   * @maxLength 255
   */
  extra_info?: string;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "ewf223fwfewf42f2f2ffwef2f"
   */
  key_private?: string;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "ewf223fwfewf42f2f2ffwef2f"
   */
  key_public?: string;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "Main account"
   */
  name: string;
}

export interface DtoApiKeyUpdateForm {
  /**
   * @minLength 1
   * @maxLength 255
   */
  extra_info?: string;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "ewf223fwfewf42f2f2ffwef2f"
   */
  key_private?: string;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "ewf223fwfewf42f2f2ffwef2f"
   */
  key_public?: string;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "Main account"
   */
  name: string;
}

export interface DtoApiKeyUpdateNameForm {
  /**
   * @minLength 1
   * @maxLength 255
   * @example "Main account"
   */
  name: string;
}

export interface DtoApiUserUpdateForm {
  /** @example ["196.138.10.10"] */
  ip?: string[];
  /**
   * @minLength 2
   * @maxLength 255
   * @example "My API key"
   */
  name: string;
  /** @example true */
  read_only?: boolean;
  /** @format int64 */
  userID?: number;
}

export interface DtoAttributionForm {
  /** @maxLength 255 */
  gbraid?: string;
  /** @maxLength 255 */
  gclid?: string;
  /** @maxLength 500 */
  landing_page?: string;
  /** @maxLength 500 */
  referrer?: string;
  /** @maxLength 255 */
  utm_campaign?: string;
  /** @maxLength 255 */
  utm_medium?: string;
  /** @maxLength 255 */
  utm_source?: string;
  /** @maxLength 255 */
  wbraid?: string;
}

export interface DtoBalanceRecord {
  /** @example 93.59532867 */
  balance_usd: number;
  /** @example 1716547554782 */
  updated_at: number;
}

export interface DtoBatchApiKeyCreateForm {
  balances?: DtoBalanceRecord[];
  /** @uniqueItems true */
  exchange_id: number[];
  /**
   * @minLength 1
   * @maxLength 255
   */
  extra_info?: string;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "ewf223fwfewf42f2f2ffwef2f"
   */
  key_private?: string;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "ewf223fwfewf42f2f2ffwef2f"
   */
  key_public?: string;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "Main account"
   */
  name: string;
}

export interface DtoCategoryForm {
  id?: number;
  /** @example "Special category" */
  name: string;
  /**
   * @min 0
   * @max 998
   * @example 3
   */
  order?: number;
}

export interface DtoCategoryListForm {
  categories: DtoCategoryForm[];
}

export interface DtoChatAnswerBlock {
  alias?: string;
  data?: object;
  /**
   * Filters is the raw filter object the model passed to compute_widget
   * for this card. Frontend uses it to render the applied scope (date
   * range, symbols, side, ...) above the chart so paired cards with the
   * same alias are visually distinguishable. Omitted when no filters
   * were applied. Always omitted for non-widget blocks.
   */
  filters?: object;
  /** @example "text" */
  kind?: "text" | "widget" | "trade";
  /** Widget fields — present only when kind=="widget". */
  source?: string;
  text?: string;
  title?: string;
  /** Trade fields — present only when kind=="trade". */
  trade_id?: number;
  type?: string;
}

export interface DtoChatCreateThreadRequest {
  /** @example 0 */
  analyzed_user_id?: number;
  api_key_ids?: number[];
}

export interface DtoChatCreateThreadResponse {
  allowed_api_key_ids?: number[];
  /** @example 42 */
  analyzed_user_id?: number;
  /** @example "2026-05-07T12:34:56Z" */
  created_at?: string;
  /** @example 42 */
  owner_user_id?: number;
  /** @example 1234 */
  profile_build_ms?: number;
  /** @example 56789 */
  profile_bytes?: number;
  /** @example "success" */
  status?: "success";
  /** @example "th_abc123" */
  uid?: string;
}

export interface DtoChatDeleteResponse {
  /** @example "success" */
  status?: "success";
}

export interface DtoChatErrorResponse {
  /** @example "forbidden" */
  code?: string;
  /** @example "forbidden" */
  message?: string;
  /** @example "error" */
  status?: "error";
}

export interface DtoChatGetThreadResponse {
  header?: DtoChatThreadHeaderResponse;
  messages?: DtoChatMessageDTO[];
  /** @example "success" */
  status?: "success";
  turns?: DtoChatTurnDTO[];
}

export interface DtoChatListThreadsResponse {
  items?: DtoChatThreadHeaderResponse[];
  next_cursor?: string;
  /** @example "success" */
  status?: "success";
}

export interface DtoChatMemory {
  content?: string;
  rewrites?: number;
  size_bytes?: number;
  updated_at?: string;
}

export interface DtoChatMessageDTO {
  content?: string;
  /**
   * CreatedAt is when the message was stored (RFC3339 UTC).
   * @example "2026-11-11T14:20:05Z"
   */
  created_at?: string;
  /** @example "user" */
  role?: "system" | "user" | "assistant" | "tool";
}

export interface DtoChatNotAvailableResponse {
  /** @example "chat_not_available" */
  code?: "chat_not_available";
  /** @example "chat available on Trader and Pro plans only" */
  message?: string;
  /** @example "error" */
  status?: "error";
}

export interface DtoChatPageContext {
  /**
   * DashboardID is the ID of the dashboard the user is currently viewing.
   * Required when Page=="summary"; ignored otherwise.
   * @example 42
   */
  dashboard_id?: number;
  /**
   * Page identifies which page the assistant was opened from.
   * Enum: "summary". Other values are silently ignored.
   * @example "summary"
   */
  page?: "summary";
}

export interface DtoChatProfileRebuildResponse {
  /** @example 1234 */
  profile_build_ms?: number;
  /** @example 56789 */
  profile_bytes?: number;
  /** @example "success" */
  status?: "success";
}

export interface DtoChatQuotaExhaustedResponse {
  /** @example "chat_quota_exhausted" */
  code?: "chat_quota_exhausted";
  /** @example "2026-06-01T00:00:00Z" */
  cycle_end?: string;
  /** @example "monthly chat budget exhausted" */
  message?: string;
  /** @example "error" */
  status?: "error";
}

export interface DtoChatSendMessageRequest {
  /**
   * Effort selects how hard the coach works on this question. One of
   * "medium" (default), "high", "xhigh". Higher levels call more tools,
   * reason longer, and consume proportionally more of the monthly quota.
   * @example "medium"
   */
  effort?: "medium" | "high" | "xhigh";
  /**
   * PageContext is optional. When present and page=="summary", the backend
   * enriches the system prompt with the current dashboard, its widgets, and
   * the user's plan/limits. The client must NOT send limit or plan numbers —
   * those are computed server-side.
   */
  page_context?: DtoChatPageContext;
  /** @example "summarize my last 10 trades" */
  question: string;
}

export interface DtoChatSendMessageResponse {
  /** @example "success" */
  status?: "success";
  /** @example "th_abc123" */
  thread_uid?: string;
  /** @example 3 */
  turn_index?: number;
  /** @example "running" */
  turn_status?: string;
}

export interface DtoChatThreadHeaderResponse {
  allowed_api_key_ids?: number[];
  /** @example 42 */
  analyzed_user_id?: number;
  /** @example "2026-05-07T12:34:56Z" */
  created_at?: string;
  /** @example 42 */
  owner_user_id?: number;
  /**
   * Title is the short label shown in the threads sidebar. Auto-derived
   * from the first user message; null until that derivation has run.
   * Always present in the response so the frontend can rely on the shape.
   * @example "weekly review"
   */
  title?: string;
  totals?: DtoChatThreadTotals;
  /** @example "th_abc123" */
  uid?: string;
  /** @example "2026-05-07T12:34:56Z" */
  updated_at?: string;
}

export interface DtoChatThreadTotals {
  /** @example 15000 */
  cost_usd_micro?: number;
  /** @example 3200 */
  input_tokens?: number;
  /** @example 980 */
  output_tokens?: number;
  /** @example 4 */
  turn_count?: number;
}

export interface DtoChatTurnDTO {
  answer_blocks?: DtoChatAnswerBlock[];
  /**
   * CompletedAt is when the answer was finished (RFC3339 UTC): created_at
   * plus the turn's wall time. Absent while the turn is running.
   * @example "2026-11-11T14:20:41Z"
   */
  completed_at?: string;
  /**
   * CreatedAt is when the question was asked (RFC3339 UTC).
   * @example "2026-11-11T14:20:05Z"
   */
  created_at?: string;
  final_answer?: string;
  /** @example "done" */
  status?: "running" | "done" | "failed";
  totals?: DtoChatTurnTotals;
  /** @example 0 */
  turn_index?: number;
  /** @example "summarize my last 10 trades" */
  user_question?: string;
}

export interface DtoChatTurnTotals {
  /** @example 3210 */
  cost_usd_micro?: number;
  /** @example 812 */
  input_tokens?: number;
  /** @example 1820 */
  llm_ms?: number;
  /** @example 245 */
  output_tokens?: number;
  /** @example 410 */
  tool_ms?: number;
  /** @example 2340 */
  wall_ms?: number;
}

export interface DtoChatUsageResponse {
  /** @example "2026-06-01T00:00:00Z" */
  cycle_end?: string;
  /** @example false */
  exhausted?: boolean;
  /**
   * Lifetime: the plan's allowance is one free question over the
   * account's lifetime (Novice, active trial), not a monthly budget;
   * cycle_end is no reset date then.
   * @example false
   */
  lifetime?: boolean;
  /** @example "success" */
  status?: "success";
  /**
   * @min 0
   * @max 100
   * @example 42
   */
  usage_percent?: number;
}

export interface DtoContactForm {
  /**
   * CaptchaToken is the Cloudflare Turnstile response token. No
   * `binding:"required"` on purpose: whether it's actually required is a
   * server-side config decision (Turnstile.SecretKey set or not), not a
   * request-shape rule — an empty token must still reach the controller so
   * CaptchaService can report the right error when the feature is enabled.
   */
  captcha_token?: string;
  /** @maxLength 254 */
  email: string;
  /**
   * @minLength 20
   * @maxLength 4000
   */
  message: string;
  /** @maxLength 100 */
  name: string;
  topic?: "general" | "billing" | "partnership" | "press" | "complaint" | "other";
  website?: string;
}

export interface DtoDashboardCreateForm {
  /**
   * @minLength 1
   * @maxLength 255
   * @example "Main board"
   */
  name: string;
}

export interface DtoDashboardExportForm {
  /** @example "layout description" */
  description?: string;
  /** @example true */
  keep_filters: boolean;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "Main board"
   */
  name: string;
}

export interface DtoDashboardSort {
  id: number;
  order: number;
}

export interface DtoDashboardUpdateForm {
  filters?: string;
  layouts?: string;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "Main board"
   */
  name: string;
}

export interface DtoDashboardsSortForm {
  dashboards: DtoDashboardSort[];
}

export interface DtoEmailPreferencesForm {
  /** @example ["guides"] */
  optouts: string[];
}

export interface DtoExchangeRequestCreateForm {
  /** @example "crypto" */
  segment?: "crypto" | "stocks" | "forex" | "futures" | "other";
  /** @example "grid" */
  source?: "grid" | "rescue";
  /**
   * @maxLength 120
   * @example "Deribit"
   */
  text: string;
}

export interface DtoFeedNotificationCommentCreateForm {
  /** @maxItems 5 */
  image_file_ids?: number[];
  reply_to_user_id?: number;
  /** @maxLength 4000 */
  text?: string;
}

export interface DtoFeedNotificationCommentUpdateForm {
  /** @maxItems 5 */
  image_file_ids?: number[];
  /** @maxLength 4000 */
  text?: string;
}

export interface DtoFeedNotificationConversationStatusForm {
  /** @example "open" */
  status: "open" | "pending_user" | "in_progress" | "resolved";
}

export interface DtoFeedNotificationCreateForm {
  audience_memberships?: string[];
  /**
   * EventKind is an optional tag used to bucket system-emitted
   * notifications (e.g. "subscription_expiring", "trade_completed").
   * Free-form string, max 64 chars to match the column. Admins authoring
   * in the UI usually leave it blank.
   * @maxLength 64
   */
  event_kind?: string;
  expires_at?: number;
  /**
   * InitialTicketStatus only applies when Kind=ticket. Lets support
   * override the default `pending_user` initial state when opening a
   * work-tracking ticket where the user isn't expected to act yet (set
   * to `in_progress`). `open` and `resolved` are NOT valid initial
   * states — open means "admin must react" but admin just created the
   * row; resolved must be reached via subsequent PATCH.
   */
  initial_ticket_status?: "pending_user" | "in_progress";
  /**
   * Kind toggles the create/update validation profile.
   *   notification (default): full form — link, poll, audience, multi-lang
   *   ticket: simplified — title/text/images only, single 'und' translation,
   *                        type=personal, status defaults to pending_user
   *                        unless InitialTicketStatus overrides, gets
   *                        ticket_uid assigned server-side.
   */
  kind?: "notification" | "ticket";
  poll_enabled?: boolean;
  poll_lock_at?: number;
  poll_multi_select?: boolean;
  poll_options?: DtoFeedNotificationPollOptionForm[];
  /**
   * SendEmail requests a transactional email to the target user when this
   * personal notification is published. Meaningful only for type=personal,
   * kind=notification; forced false for global rows in AdminCreate (mirrors
   * the audience-nulling done for personal). Fires at AdminPublish time
   * (published = visible), not at draft creation.
   */
  send_email?: boolean;
  translations: Record<string, DtoFeedNotificationTranslationForm>;
  type: "global" | "personal";
  user_id?: number;
  /**
   * UserIDs is the batch form of UserID: one notification row addressed to
   * every listed user, instead of N rows carrying N copies of the same
   * translations. Valid only for type=personal, kind=notification. Exactly
   * one of user_id / user_ids may be set — sending both is rejected rather
   * than silently merged.
   *
   * A segment campaign therefore costs one create + one publish call and
   * reports as ONE row in /admin/notifications/{id}/analytics, because the
   * engagement tables are already keyed (notification_id, user_id).
   *
   * NOTE: `user_ids` on TicketQuickCreateForm means something different —
   * there it fans out N independent ticket rows, because a ticket is a 1:1
   * support conversation. Here it addresses a single shared row.
   *
   * Capped at 5000 to bound the recipient insert and the publish-time SSE
   * fan-out; larger segments should be split into several campaigns.
   * @maxItems 5000
   */
  user_ids?: number[];
}

export interface DtoFeedNotificationPollOptionForm {
  is_other?: boolean;
  position?: number;
  /** lang -> label */
  translations: Record<string, string>;
}

export interface DtoFeedNotificationTranslationForm {
  /** must reference a file uploaded under this notification */
  image_file_id?: number;
  /** @maxLength 255 */
  link_title?: string;
  /**
   * LinkURL is locale-specific so EN/RU can point at different landing
   * pages. Same validator as the old notification-level field — accepts
   * "/relative" or "https://absolute" URLs, plus "http://" ONLY for local
   * dev hosts (localhost, 127.0.0.1, [::1], *.test, *.local, *.localhost)
   * so dev-stack URLs can be pasted while testing. See
   * ValidateFeedNotificationLinkURL.
   */
  link_url?: string;
  text: string;
  /**
   * @minLength 1
   * @maxLength 255
   */
  title: string;
}

export interface DtoFeedNotificationTranslationsPatchForm {
  /**
   * Broadcast false (default) means no SSE is emitted even for a published
   * row — a translation backfill shouldn't make every connected client
   * re-render the card.
   */
  broadcast?: boolean;
  /**
   * Overwrite false (default) means a lang that already has a row is
   * SKIPPED, not clobbered — the response reports it under `skipped`.
   * True replaces the existing row's content.
   */
  overwrite?: boolean;
  /**
   * PollOptionTranslations maps optionID -> lang -> label. Labels ONLY —
   * this never creates or removes an option. Option ids that don't belong
   * to this notification are rejected outright.
   */
  poll_option_translations?: Record<string, Record<string, string>>;
  /**
   * Translations maps lang -> content. Reuses the existing per-locale form
   * so validation is identical to create/update.
   */
  translations: Record<string, DtoFeedNotificationTranslationForm>;
}

export interface DtoFeedNotificationUpdateForm {
  audience_memberships?: string[];
  /**
   * EventKind is an optional tag used to bucket system-emitted
   * notifications (e.g. "subscription_expiring", "trade_completed").
   * Free-form string, max 64 chars to match the column. Admins authoring
   * in the UI usually leave it blank.
   * @maxLength 64
   */
  event_kind?: string;
  expires_at?: number;
  /**
   * InitialTicketStatus only applies when Kind=ticket. Lets support
   * override the default `pending_user` initial state when opening a
   * work-tracking ticket where the user isn't expected to act yet (set
   * to `in_progress`). `open` and `resolved` are NOT valid initial
   * states — open means "admin must react" but admin just created the
   * row; resolved must be reached via subsequent PATCH.
   */
  initial_ticket_status?: "pending_user" | "in_progress";
  /**
   * Kind toggles the create/update validation profile.
   *   notification (default): full form — link, poll, audience, multi-lang
   *   ticket: simplified — title/text/images only, single 'und' translation,
   *                        type=personal, status defaults to pending_user
   *                        unless InitialTicketStatus overrides, gets
   *                        ticket_uid assigned server-side.
   */
  kind?: "notification" | "ticket";
  poll_enabled?: boolean;
  poll_lock_at?: number;
  poll_multi_select?: boolean;
  poll_options?: DtoFeedNotificationPollOptionForm[];
  /**
   * SendEmail requests a transactional email to the target user when this
   * personal notification is published. Meaningful only for type=personal,
   * kind=notification; forced false for global rows in AdminCreate (mirrors
   * the audience-nulling done for personal). Fires at AdminPublish time
   * (published = visible), not at draft creation.
   */
  send_email?: boolean;
  translations: Record<string, DtoFeedNotificationTranslationForm>;
  type: "global" | "personal";
  user_id?: number;
  /**
   * UserIDs is the batch form of UserID: one notification row addressed to
   * every listed user, instead of N rows carrying N copies of the same
   * translations. Valid only for type=personal, kind=notification. Exactly
   * one of user_id / user_ids may be set — sending both is rejected rather
   * than silently merged.
   *
   * A segment campaign therefore costs one create + one publish call and
   * reports as ONE row in /admin/notifications/{id}/analytics, because the
   * engagement tables are already keyed (notification_id, user_id).
   *
   * NOTE: `user_ids` on TicketQuickCreateForm means something different —
   * there it fans out N independent ticket rows, because a ticket is a 1:1
   * support conversation. Here it addresses a single shared row.
   *
   * Capped at 5000 to bound the recipient insert and the publish-time SSE
   * fan-out; larger segments should be split into several campaigns.
   * @maxItems 5000
   */
  user_ids?: number[];
}

export interface DtoFeedNotificationVoteForm {
  /** @minItems 1 */
  option_ids: number[];
  /**
   * @minLength 1
   * @maxLength 500
   */
  other_text?: string;
}

export interface DtoFilterPresetCreateForm {
  /**
   * @minLength 1
   * @maxLength 255
   * @example "My filter preset"
   */
  name: string;
  /** @example "{}" */
  preset: string;
}

export interface DtoGlobalChartChangesForm {
  /** @example 3 */
  base_version: number;
  /**
   * @min 0
   * @example 3
   */
  epoch: number;
  /**
   * @min 0
   * @example 41
   */
  last_seq: number;
  /**
   * @minLength 1
   * @maxLength 64
   * @example "6f1c2a"
   */
  producer_id: string;
  /** @example ["drawing_1700"] */
  removed?: string[];
  /**
   * Upserts are drawing objects as the chart stores them (name, id of at
   * most 64 characters, points, styles, extendData).
   */
  upserts?: object[];
}

export interface DtoGlobalChartDataForm {
  /**
   * ApiKeyID is ignored: global drawings are keyed by user + symbol. Kept so
   * older clients that still send it are accepted.
   * @example 1
   */
  api_key_id?: number;
  /** @example "[]" */
  data?: string;
  /**
   * @min 0
   * @example 3
   */
  epoch?: number;
  /**
   * @min 0
   * @example 41
   */
  last_seq?: number;
  /**
   * ProducerID, Epoch and LastSeq (TeamView, optional): the saving tab
   * acknowledges its relayed drawing operations up to LastSeq in Epoch.
   * Epoch and LastSeq are required with ProducerID. Ignored on white-label.
   * @minLength 1
   * @maxLength 64
   * @example "6f1c2a"
   */
  producer_id?: string;
  /**
   * Version is the drawings version this save is based on, as returned by
   * the last load or save. A stale one is refused with 409. Omit it to
   * overwrite whatever is stored.
   * @example 3
   */
  version?: number;
}

export interface DtoLoginCredentials {
  /** @example "test@example.com" */
  email: string;
  /**
   * @minLength 8
   * @maxLength 200
   * @example "12345678"
   */
  password: string;
}

export interface DtoMentorGroupForm {
  /** @example "2019-01-01" */
  date_end?: string;
  /** @example "2019-01-01" */
  date_start?: string;
  /** @example "1" */
  email?: string;
  /**
   * @minLength 5
   * @maxLength 255
   * @example "123456"
   */
  invite_code?: string;
  /** @example "en" */
  language: "en" | "ru" | "ua" | "es" | "pt" | "tr" | "id" | "zh";
  /**
   * @min 1
   * @example 10
   */
  limit?: number;
  /**
   * @minLength 4
   * @maxLength 255
   * @example "Best group"
   */
  name: string;
  /** @example "private description" */
  private_text?: string;
  /** @example 1 */
  public_group?: 0 | 1;
  /** @example "public description" */
  public_text?: string;
  sub_user_id?: number;
}

export interface DtoMentorGroupJoinRequestForm {
  /**
   * @maxLength 255
   * @example "@telegramNickName"
   */
  contact_details?: string;
  /**
   * @minLength 5
   * @maxLength 255
   * @example "123456"
   */
  invite_code?: string;
  /**
   * @minLength 2
   * @maxLength 100
   * @example "Nick"
   */
  name: string;
}

export interface DtoMentorNoteUpdateForm {
  /** @example "mentor text note to the trade available to user" */
  text?: string;
}

export interface DtoNewPasswordCredentials {
  /** @example "test@example.com" */
  email: string;
  /**
   * @minLength 8
   * @maxLength 200
   * @example "12345678"
   */
  password: string;
  token: string;
}

export interface DtoNoteCategoryForm {
  /** @maxLength 255 */
  name?: string;
  order?: number;
  parent_id?: number;
  roles?: string[];
}

export interface DtoNoteCategoryReorderForm {
  /** @minItems 1 */
  items: DtoNoteCategoryReorderItem[];
}

export interface DtoNoteCategoryReorderItem {
  id: number;
  order?: number;
  parent_id?: number;
}

export interface DtoNotificationTemplateCreateForm {
  /**
   * 0 - default, 1 - hide TMM link
   * @example 1
   */
  hide_tmm?: 0 | 1;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "My template"
   */
  name: string;
  /**
   * @minLength 5
   * @maxLength 1000
   * @example "Template text"
   */
  template: string;
}

export interface DtoNotificationTemplateUpdateForm {
  /**
   * 0 - default, 1 - hide TMM link
   * @example 1
   */
  hide_tmm?: 0 | 1;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "My template"
   */
  name: string;
  /**
   * @minLength 5
   * @maxLength 1000
   * @example "Template text"
   */
  template: string;
}

export interface DtoOauth2SwapForm {
  /** @example "1234567890" */
  code: string;
  /** @example "1234567890" */
  key: string;
}

export interface DtoPasswordResetCredentials {
  /** @example "japanstorelife@gmail.com" */
  email: string;
}

export interface DtoPromoCodeApplyForm {
  /** @example "extend" */
  action: "extend" | "upgrade";
  /**
   * @minLength 1
   * @maxLength 255
   * @example "abcdef123456"
   */
  code: string;
}

export interface DtoPromoCodePreviewForm {
  /**
   * @minLength 1
   * @maxLength 255
   * @example "abcdef123456"
   */
  code: string;
}

export interface DtoPublicProfileLayout {
  h?: number;
  i?: number;
  model?: DtoWidgetCreateForm;
  w?: number;
  x?: number;
  y?: number;
}

export interface DtoPublicProfileUpdateForm {
  /**
   * @minItems 1
   * @example [2]
   */
  api_keys: number[];
  /** @example "profile description" */
  desc?: string;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "username"
   */
  discord?: string;
  /**
   * @minLength 2
   * @maxLength 255
   * @example "username"
   */
  facebook?: string;
  /**
   * @min 0
   * @max 1
   * @example 1
   */
  hide_trades_extra?: number;
  /**
   * @minLength 2
   * @maxLength 255
   * @example "username"
   */
  instagram?: string;
  layout?: DtoPublicProfileLayout[];
  /**
   * @min 0
   * @max 1
   * @example 1
   */
  show_pnl?: number;
  /**
   * @min 0
   * @max 1
   * @example 1
   */
  show_roi?: number;
  /**
   * @min 0
   * @max 3
   * @example 1
   */
  show_trades?: number;
  /** @example 1 */
  show_trades_interval?: 0 | 1 | 7 | 30 | 90;
  /** @example "2019-01-01" */
  start_at_date?: string;
  /**
   * @min 1
   * @max 2
   * @example 1
   */
  status: number;
  /**
   * @minLength 2
   * @maxLength 255
   * @example "username"
   */
  telegram?: string;
  /**
   * @min 0
   * @max 1
   * @example 1
   */
  top_trader?: number;
  /**
   * @min 1
   * @example 100
   */
  top_trader_api_key_id?: number;
  /**
   * @minLength 2
   * @maxLength 255
   * @example "username"
   */
  twitch?: string;
  /**
   * @minLength 2
   * @maxLength 255
   * @example "username"
   */
  twitter?: string;
  /**
   * @minLength 4
   * @maxLength 255
   * @example "username"
   */
  url: string;
  /**
   * @minLength 2
   * @maxLength 255
   * @example "username"
   */
  vk?: string;
  /**
   * @minLength 2
   * @maxLength 255
   * @example "username"
   */
  website?: string;
  /**
   * @minLength 2
   * @maxLength 255
   * @example "username"
   */
  youtube?: string;
}

export interface DtoReferralStripeRenewalForm {
  /**
   * @maxLength 32
   * @example "12.50"
   */
  amount: string;
}

export interface DtoReferralWithdrawalActionForm {
  /**
   * @minLength 3
   * @maxLength 500
   * @example "The payout address does not match the selected network."
   */
  note: string;
}

export interface DtoReferralWithdrawalCreateForm {
  /**
   * @maxLength 255
   * @example "TXabc123..."
   */
  address: string;
  /**
   * @maxLength 32
   * @example "25.5"
   */
  amount: string;
  /** @example "TRC20" */
  network: "TRC20" | "BEP20";
}

export interface DtoReferralWithdrawalMarkPaidForm {
  /**
   * @maxLength 500
   * @example "paid manually"
   */
  note?: string;
  /**
   * @maxLength 128
   * @example "0xabc123..."
   */
  tx_hash: string;
}

export interface DtoRegisterCompleteForm {
  email_token?: string;
  /**
   * @minLength 2
   * @maxLength 100
   * @example "Nick"
   */
  name: string;
  /**
   * @minLength 8
   * @maxLength 200
   */
  password: string;
  ticket?: string;
  user_id: number;
}

export interface DtoRegisterEmailForm {
  attribution?: DtoAttributionForm;
  /** @example "test@example.com" */
  email: string;
  /** @example "en" */
  language: "en" | "ru" | "ua" | "es" | "pt" | "tr" | "id" | "zh";
  promo?: string;
  ref?: string;
  /** @example "UTC" */
  timezone: string;
}

export interface DtoRiskManagementCreateForm {
  /**
   * Empty means global settings for all API keys combined. Only 1 global settings allowed.
   * @example 1
   */
  api_key_id?: number;
  /** @example "1.8" */
  max_leverage?: string;
  /** @example "2.84" */
  per_day?: string;
  /** @example "837.32" */
  per_day_usd?: string;
  /** @example "12.05" */
  per_trade?: string;
  /** @example "120.55" */
  per_trade_usd?: string;
}

export interface DtoSignUpCredentials {
  attribution?: DtoAttributionForm;
  /** @example "test@example.com" */
  email: string;
  /** @example "en" */
  language: "en" | "ru" | "ua" | "es" | "pt" | "tr" | "id" | "zh";
  /**
   * @minLength 2
   * @maxLength 100
   * @example "Nick"
   */
  name: string;
  /**
   * @minLength 8
   * @maxLength 200
   * @example "12345678"
   */
  password: string;
  promo?: string;
  ref?: string;
  /** @example "UTC" */
  timezone: string;
}

export interface DtoSymbolChartForm {
  /** @example 1 */
  api_key_id?: number;
  /** @example "2019-01-01" */
  date?: string;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "1m"
   */
  interval: string;
  user_id?: number;
}

export interface DtoTagCategoryForm {
  id?: number;
  /**
   * @maxLength 64
   * @example "risk_setup"
   */
  key?: string;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "Risk setup"
   */
  name: string;
  /**
   * @min 0
   * @max 998
   * @example 3
   */
  order?: number;
  /** @example 1 */
  scope?: 1 | 2;
}

export interface DtoTagCategoryListForm {
  categories: DtoTagCategoryForm[];
}

export interface DtoTagFilterGroup {
  /**
   * @min 1
   * @max 127
   */
  column: number;
  /** @minItems 1 */
  ids: number[];
  params?: "not:" | "all:" | "not:all:" | "only:";
}

export interface DtoTagForm {
  /**
   * @minLength 5
   * @maxLength 11
   * @example "#ffffff"
   */
  color_bg?: string;
  /**
   * @min 1
   * @max 127
   * @example 1
   */
  column?: number;
  id?: number;
  /** @example 1 */
  is_group?: 0 | 1;
  /** @example "catching knife" */
  name?: string;
  /**
   * @min 0
   * @example 1
   */
  score?: number;
  tags_id?: number[];
}

export interface DtoTagsColumnBulkUpdateForm {
  /**
   * @min 1
   * @max 127
   * @example 1
   */
  column: number;
  /** @minItems 1 */
  ids: number[];
}

export interface DtoTagsSort {
  id: number;
  /** @min 0 */
  order?: number;
  /** @min 0 */
  score?: number;
}

export interface DtoTagsSortForm {
  tags: DtoTagsSort[];
}

export interface DtoTeamCreateForm {
  /**
   * timestamp in milliseconds
   * @min 0
   * @example 1546300800000
   */
  custom_from?: number;
  /**
   * timestamp in milliseconds
   * @min 0
   * @example 1546300800000
   */
  custom_to?: number;
  /** @example "My team description" */
  description?: string;
  /**
   * 1 - not required, 2 - required
   * @minLength 5
   * @maxLength 255
   * @example "123456"
   */
  invite_code?: string;
  /**
   * @minLength 2
   * @maxLength 255
   * @example "My team"
   */
  name: string;
  /**
   * 1 - not required, 2 - required
   * @example 1
   */
  required_show_pnl?: 1 | 2;
  /**
   * 1 - public, 2 - private
   * @example 1
   */
  status: 1 | 2;
}

export interface DtoTeamMemberCreateForm {
  /** @example "123456" */
  invite_code?: string;
  /**
   * 2 - show pnl, 1 - hide pnl
   * @example 1
   */
  show_pnl: 1 | 2;
}

export interface DtoTeamMemberUpdateForm {
  /** @example "123456" */
  invite_code?: string;
  /**
   * 2 - show pnl, 1 - hide pnl
   * @example 1
   */
  show_pnl: 1 | 2;
  /**
   * 1 - pending, 2 - active, 3 - declined, 4 - revoked
   * @example 2
   */
  status?: 2 | 3 | 4;
}

export interface DtoTeamUpdateForm {
  /**
   * timestamp in milliseconds
   * @min 0
   * @example 1546300800000
   */
  custom_from?: number;
  /**
   * timestamp in milliseconds
   * @min 0
   * @example 1546300800000
   */
  custom_to?: number;
  /** @example "My team description" */
  description?: string;
  /**
   * 1 - not required, 2 - required
   * @minLength 5
   * @maxLength 255
   * @example "123456"
   */
  invite_code?: string;
  /**
   * @minLength 2
   * @maxLength 255
   * @example "My team"
   */
  name: string;
  /**
   * 1 - public, 2 - private
   * @example 1
   */
  status: 1 | 2;
}

export interface DtoTeamviewAlertForm {
  /**
   * @maxItems 64
   * @minItems 1
   * @example [1,2]
   */
  exchange_ids: number[];
  /**
   * @maxLength 280
   * @example "Breakout above the range"
   */
  note?: string;
  /** @example true */
  notify: boolean;
  /**
   * @minLength 1
   * @maxLength 64
   * @example "BTCUSDT"
   */
  symbol: string;
}

export interface DtoTeamviewAlertsSeenForm {
  /**
   * @maxItems 500
   * @minItems 1
   * @example [9,10]
   */
  alert_ids: number[];
}

export interface DtoTeamviewColorForm {
  /** @example "sky" */
  color:
    | "amber"
    | "sky"
    | "violet"
    | "pink"
    | "teal"
    | "orange"
    | "blue"
    | "sand"
    | "indigo"
    | "slate"
    | "olive"
    | "lilac"
    | "salmon"
    | "petrol"
    | "clay"
    | "mauve"
    | "orchid"
    | "mustard"
    | "rust"
    | "khaki"
    | "cerulean"
    | "blush"
    | "periwinkle"
    | "magenta"
    | "tan"
    | "lavender"
    | "apricot"
    | "lemon"
    | "rose"
    | "coral";
}

export interface DtoTeamviewCreateForm {
  /**
   * ImageFileIDs is the team image picked before the team existed: one
   * file id from POST /files/upload/temp/Team.
   * @maxItems 1
   * @example [42]
   */
  image_file_ids?: number[];
  /**
   * @minLength 2
   * @maxLength 255
   * @example "Alpha Desk"
   */
  name: string;
  /**
   * ShareMode is which of the owner's own trades the team sees, as on
   * join: 0 Trades I tick (also when not sent), 1 all closed trades, 2 all
   * trades. Anything else answers 400 invalid_share_mode.
   * @min 0
   * @max 2
   * @example 0
   */
  share_mode?: number;
}

export interface DtoTeamviewDrawingOpForm {
  /** @maxLength 64 */
  id?: string;
  kind: "upsert" | "delete" | "preview" | "reset";
  overlay?: object;
}

export interface DtoTeamviewDrawingOpsForm {
  /**
   * @min 0
   * @example 3
   */
  epoch: number;
  /**
   * @maxItems 200
   * @minItems 1
   */
  ops: DtoTeamviewDrawingOpForm[];
  /**
   * @minLength 1
   * @maxLength 64
   * @example "6f1c2a"
   */
  producer_id: string;
  /**
   * @min 0
   * @example 41
   */
  seq: number;
  /**
   * @minLength 1
   * @maxLength 64
   * @example "BTCUSDT"
   */
  symbol: string;
}

export interface DtoTeamviewInviteEmailForm {
  /**
   * @maxLength 255
   * @example "friend@example.com"
   */
  email: string;
}

export interface DtoTeamviewJoinForm {
  /**
   * @min 0
   * @max 2
   * @example 0
   */
  share_mode?: number;
}

export interface DtoTeamviewMemberStatusForm {
  /** @example "active" */
  status: "active" | "declined";
}

export interface DtoTeamviewShareModeForm {
  /**
   * @min 0
   * @max 2
   * @example 0
   */
  mode: number;
}

export interface DtoTeamviewTradeNoteForm {
  /** @example "Waited for the retest before entering." */
  note?: string;
}

export interface DtoTeamviewTradeShareForm {
  /** @example true */
  shared: boolean;
}

export interface DtoTeamviewWatchForm {
  /**
   * @minLength 1
   * @maxLength 64
   * @example "6f1c2a"
   */
  tab_id: string;
  /** @example 12 */
  team_id?: number;
}

export type DtoTelegramConnectForm = object;

export interface DtoTicketQuickCreateForm {
  image_file_ids?: number[];
  initial_status?: "pending_user" | "in_progress";
  /** @minLength 1 */
  text: string;
  /**
   * @minLength 1
   * @maxLength 255
   */
  title: string;
  /** @maxItems 500 */
  user_ids?: number[];
}

export interface DtoTradeChartDataForm {
  /** @example "[]" */
  data?: string;
}

export interface DtoTradeChartForm {
  /**
   * @minLength 1
   * @maxLength 255
   * @example "1m"
   */
  interval: string;
  user_id?: number;
}

export interface DtoTradeDrawingForm {
  user_id?: number;
}

export interface DtoTradeFilters {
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
  tag_groups?: DtoTagFilterGroup[];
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
}

export interface DtoTradeGroupShortLink {
  /**
   * @maxItems 150
   * @minItems 1
   */
  id: number[];
}

export interface DtoTradeUpdateDescBulkForm {
  /** @example "Conclusion of the trade" */
  conclusion?: string;
  /** @example "Description of the trade" */
  description?: string;
  /**
   * @maxItems 1000
   * @minItems 1
   */
  id: number[];
  /** @example false */
  replace?: boolean;
  /**
   * @maxLength 255
   * @example "https://www.youtube.com/watch?v=0000000000"
   */
  video_link?: string;
}

export interface DtoTradeUpdateDescForm {
  /** @example "Conclusion of the trade" */
  conclusion?: string;
  /** @example "Description of the trade" */
  description?: string;
  /** @example "https://www.youtube.com/watch?v=0000000000" */
  video_link?: string;
}

export interface DtoTradeUpdateTagsBulkForm {
  /**
   * @min 1
   * @max 127
   * @example 1
   */
  column?: number;
  tags: DtoTagForm[];
  trade_id: number[];
}

export interface DtoTradeUpdateTagsForm {
  /**
   * @min 1
   * @max 127
   * @example 1
   */
  column?: number;
  tags?: DtoTagForm[];
}

export interface DtoTraderviewWatchForm {
  /** @example 50 */
  exchange_id: number;
  /**
   * @minLength 1
   * @maxLength 40
   * @example "ETHUSDC"
   */
  symbol: string;
}

export interface DtoTradesCategoryForm {
  /**
   * @min 0
   * @example 1
   */
  category_id?: number;
  /** @minItems 1 */
  id: number[];
}

export interface DtoTradesMergeForm {
  /** @minItems 2 */
  id: number[];
}

export interface DtoTransactionCreateForm {
  /** @example false */
  apply_referral_cash?: boolean;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "b_usdt_trc20"
   */
  gateway: string;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "pro"
   */
  level: string;
  /**
   * @min 1
   * @max 24
   * @example 12
   */
  months: number;
}

export interface DtoUIData {
  /** @example "{}" */
  data: string;
  /**
   * Keys to remove from the stored blob. Applied after Data is merged in.
   * @example ["oldWidgetPref"]
   */
  deleted_keys?: string[];
  /**
   * Opt-in escape hatch: when true the stored blob is replaced entirely with Data
   * (old behavior) instead of being merged.
   * @example false
   */
  replace?: boolean;
}

export interface DtoUserLanguage {
  /** @example "en" */
  language: "en" | "ru" | "ua" | "es" | "pt" | "tr" | "id" | "zh";
}

export interface DtoUserNoteCreateForm {
  body_html?: string;
  body_json?: string;
  category_id: number;
  date_from?: string;
  date_to?: string;
  tag_ids?: number[];
  /** @maxLength 255 */
  title?: string;
}

export interface DtoUserNoteReorderForm {
  /** @minItems 1 */
  items: DtoUserNoteReorderItem[];
}

export interface DtoUserNoteReorderItem {
  category_id: number;
  id: number;
  order?: number;
}

export interface DtoUserNoteUpdateForm {
  body_html?: string;
  body_json?: string;
  category_id?: number;
  date_from?: string;
  date_to?: string;
  tag_ids?: number[];
  title?: string;
}

export interface DtoUserPrefItemForm {
  /**
   * @minLength 1
   * @maxLength 191
   * @example "theme.mode"
   */
  k: string;
  /** @example "dark" */
  v?: string;
}

export interface DtoUserPrefsForm {
  /**
   * @maxItems 100
   * @minItems 1
   */
  items: DtoUserPrefItemForm[];
  /**
   * @maxLength 64
   * @example "6f1c…"
   */
  origin?: string;
}

export interface DtoUserReferralCode {
  /**
   * @minLength 3
   * @maxLength 250
   * @example "_best_referral_code_ever"
   */
  referral_code: string;
}

export interface DtoUserTheme {
  /** @example true */
  dark: boolean;
}

export interface DtoUserUpdateForm {
  /** @example 1 */
  default_group_field?: 1 | 2;
  /** @example "1h" */
  default_time_frame?: "1s" | "5s" | "1m" | "3m" | "5m" | "15m" | "30m" | "1h" | "4h" | "12h" | "1d";
  /** @example "test@example.com" */
  email: string;
  /** @example "en" */
  language: "en" | "ru" | "ua" | "es" | "pt" | "tr" | "id" | "zh";
  /**
   * @minLength 3
   * @maxLength 100
   * @example "Nick"
   */
  name: string;
  /** @example "monday" */
  start_of_week?: "sunday" | "monday";
  /** @example "UTC" */
  timezone: string;
}

export interface DtoWidgetCreateForm {
  filters?: DtoWidgetFilters;
  /** @example "income_usdt" */
  source: string;
  /**
   * @maxLength 255
   * @example "Profit factor"
   */
  title?: string;
  /** @example "chart" */
  type: string;
  /** @example "line" */
  type2?: string;
  type3?: string;
}

export interface DtoWidgetFilters {
  /**
   * [UI] Color in hex format (alpha is optional)
   * @example "#D81B60FF"
   */
  color?: string;
  /** [UI] to hide trades count on the chart */
  disabledCounter?: boolean;
  filter?: DtoTradeFilters;
  /** [UI] Add moving average to the chart if possible */
  ma?: number;
  /** [UI] now used only indirectly by calendar widget */
  mini?: boolean;
  /** Makes server return relative values. Safe to share with public. */
  private?: boolean;
  /** [UI] Sort by value or key */
  simpleSortBy?: "value_ask" | "value_desc" | "key_asc" | "key_desc";
}

export interface DtoWidgetUpdateForm {
  filters?: DtoWidgetFilters;
  /**
   * @maxLength 255
   * @example "Profit factor"
   */
  title?: string;
  /** @example "line" */
  type2?: string;
}

export interface OauthClientRegistrationRequest {
  client_name?: string;
  client_uri?: string;
  grant_types?: string[];
  logo_uri?: string;
  policy_uri?: string;
  redirect_uris?: string[];
  response_types?: string[];
  software_id?: string;
  software_version?: string;
  token_endpoint_auth_method?: string;
  tos_uri?: string;
}

export interface ServicesActivationRow {
  activated_30d?: number;
  activated_7d?: number;
  rate_30d?: number;
  rate_7d?: number;
  signups?: number;
  source?: string;
  week?: string;
}

export interface ServicesAnalyzerNote {
  created_at?: string;
  desc?: string;
  id?: number;
  /** @example "2019-01-01" */
  note_at?: string;
  rating?: number;
  type?: ServicesNoteType;
  updated_at?: string;
  user_id?: number;
}

export interface ServicesAnalyzerStats {
  active_days?: number;
  avg_commission?: string;
  avg_daily_pnl?: string;
  avg_dip_before_peak_pct?: string;
  avg_hold_loss_ms?: number;
  /**
   * Time. Every hold-time figure is over the same trades: closed, with a
   * duration.
   */
  avg_hold_ms?: number;
  avg_hold_win_ms?: number;
  /** Leverage, novice_plus+. */
  avg_leverage?: string;
  avg_loss?: string;
  avg_mae_loss_pct?: string;
  /**
   * Trade metrics, trader+: averages and extremes over the trades that
   * carry the metric (dip before peak: metrics v2 trades only).
   */
  avg_mae_pct?: string;
  avg_mae_pct_balance?: string;
  avg_mae_win_pct?: string;
  avg_mfe_pct?: string;
  avg_position_usd?: string;
  avg_trade_pct?: string;
  avg_volume?: string;
  avg_win?: string;
  balance_change?: string;
  balance_drawdown_pct?: string;
  balance_end?: string;
  /** Days, from the cumulative series: week and month only (null on day). */
  best_day?: string;
  best_trade?: string;
  best_trade_pct?: string;
  /** Costs */
  commission?: string;
  deposit_start?: string;
  expectancy?: string;
  first_trade_at?: number;
  funding?: string;
  green_days?: number;
  gross_loss?: string;
  gross_profit?: string;
  last_trade_at?: number;
  /** Sides */
  long_count?: number;
  long_pnl?: string;
  long_share?: string;
  long_win_rate?: string;
  /** Realized drawdown of the cumulative series ($, ≤ 0), novice_plus+. */
  max_drawdown?: string;
  max_hold_ms?: number;
  max_leverage?: string;
  max_mae_pct?: string;
  max_mae_pct_balance?: string;
  max_mfe_pct?: string;
  max_position_usd?: string;
  min_hold_ms?: number;
  net_profit?: string;
  payoff_ratio?: string;
  profit_factor?: string;
  realized_pnl?: string;
  recovery_factor?: string;
  /**
   * Balance series, novice_plus+. Follow the API key filter only (not the
   * ticker or tag filters); deferred on a request that skips the balance.
   * deposit_start is the close of the first balance bucket (balances are
   * tracked hourly), not the balance at the period's first instant.
   * return_on_deposit_pct is the period's net P&L ÷ deposit_start × 100. It needs the summary and the
   * balance in one request, so it is deferred on both halves of the
   * split page load; the client then takes
   * main.stats.net_profit ÷ balance.stats.deposit_start × 100.
   */
  return_on_deposit_pct?: string;
  short_count?: number;
  short_pnl?: string;
  short_win_rate?: string;
  sum_trade_pct?: string;
  /** Symbols: day and month only (null on week, whose rows are per day). */
  symbols_traded?: number;
  top_symbol?: string;
  top_symbol_pnl?: string;
  /** Results */
  trade_count?: number;
  trades_per_day?: string;
  /** Size */
  volume?: string;
  win_count?: number;
  win_rate?: string;
  worst_day?: string;
  worst_trade?: string;
  worst_trade_pct?: string;
}

export interface ServicesApiKey {
  /**
   * AccountMode is the exchange account mode: unified = Binance futures
   * Portfolio Margin or a Bitget unified account, standard otherwise.
   * Read-only.
   */
  account_mode?: ServicesApiKeyAccountMode;
  /**
   * Color is the owner's display color, "R G B" decimals 0-255 (same format
   * as tag color_bg), or "" when none was picked. Set it with
   * POST /api-key/{id}/color.
   * @example "34 197 94"
   */
  color?: string;
  created_at?: string;
  /**
   * Enabled
   * 0 - disconnected
   * 1 - connected
   */
  enabled?: ServicesApiKeyEnabledStatus;
  exchange_id?: ServicesExchangeID;
  flag1?: number;
  flag2?: number;
  flag3?: number;
  id?: number;
  key_public?: string;
  name?: string;
  partner?: ServicesPartnerID;
  updated_at?: string;
  user_id?: number;
  /**
   * Websocket status
   * 0 - disconnected
   * 1 - connected
   * 2 - connecting
   * 3 - error
   */
  websocket_status?: ServicesApiKeyWebsocketStatus;
  websocket_updated_at?: number;
}

export enum ServicesApiKeyAccountMode {
  ApiKeyAccountModeStandard = "standard",
  ApiKeyAccountModeUnified = "unified",
}

/** @format int32 */
export enum ServicesApiKeyEnabledStatus {
  API_KEY_WS_ENABLED = 1,
  API_KEY_WS_DISABLED = 0,
  API_KEY_WS_FROZEN = 2,
  API_KEY_WS_BLOCKED_HIGH_LOAD = 3,
  API_KEY_WS_EXPIRED = 4,
}

export enum ServicesApiKeyErrorCode {
  ApiKeyErrorCodeInvalidKey = "invalid_key",
  ApiKeyErrorCodeInvalidPermissions = "invalid_permissions",
  ApiKeyErrorCodeInvalidPassphrase = "invalid_passphrase",
  ApiKeyErrorCodeNotReadOnly = "key_not_read_only",
  ApiKeyErrorCodeExpired = "key_expired",
  ApiKeyErrorCodeAccountModeChanged = "account_mode_changed",
  ApiKeyErrorCodeIPRestricted = "ip_restricted",
  ApiKeyErrorCodeRateLimited = "rate_limited",
  ApiKeyErrorCodeExchangeUnreachable = "exchange_unreachable",
  ApiKeyErrorCodeUnknown = "unknown",
}

/** @format int32 */
export enum ServicesApiKeyWebsocketStatus {
  API_KEY_WS_DISCONNECTED = 0,
  API_KEY_WS_CONNECTED = 1,
  API_KEY_WS_CONNECTING = 2,
  API_KEY_WS_ERROR = 3,
  API_KEY_WS_RECONNECTING = 4,
}

export interface ServicesApiKeysListPagination {
  /**
   * @min 1
   * @example 1
   */
  current_page?: number;
  data?: ServicesApiKey[];
  defaultSort?: boolean;
  last_page?: number;
  per_page?: number;
  per_page_limit?: number;
  sortBy?: string;
  sortDesc?: boolean;
  sort_fields?: string[];
  total?: number;
  /**
   * TotalAll counts every non-deleted key of the listed user, frozen and
   * expired included, whatever the filters. `total` is the filtered count;
   * the API keys page shows both ("Showing 1 of 8 keys") so a remembered
   * filter can never make keys look lost.
   */
  total_all?: number;
}

export interface ServicesApiUser {
  api_key?: string;
  api_key_safe?: string;
  created_at?: string;
  id?: number;
  ip?: string[];
  name?: string;
  read_only?: ServicesApiUserRead;
  type?: ServicesApiUserType;
  updated_at?: string;
  user?: ServicesUnSafeUser;
  user_id?: number;
}

/** @format int32 */
export enum ServicesApiUserRead {
  API_USER_READ_WRITE = 1,
  API_USER_READ_ONLY = 2,
}

/** @format int32 */
export enum ServicesApiUserType {
  API_USER_TYPE_USER_CREATED = 1,
  API_USER_TYPE_OAUTH_CREATED = 2,
  API_USER_TYPE_MCP = 3,
  API_USER_TYPE_NEWS = 4,
}

export interface ServicesArtifact {
  arch?: string;
  built_at?: number;
  filename?: string;
  id?: number;
  manifest?: string;
  sha256?: string;
  signature?: string;
  signer_key?: string;
  size_bytes?: number;
  version?: string;
}

export interface ServicesArtifactVersionDTO {
  arch?: string;
  version?: string;
}

export interface ServicesBaseConnection {
  api_keys?: number[];
  close_template_id?: number;
  close_trade_notify?: boolean;
  close_trade_preview?: boolean;
  created_at?: string;
  execute_template_id?: number;
  execute_trade_notify?: boolean;
  execute_trade_preview?: boolean;
  hash?: string;
  id?: number;
  language?: ServicesLocale;
  name?: string;
  new_trade_notify?: boolean;
  new_trade_preview?: boolean;
  /** Templates (Using pointers to handle NULLs from DB) */
  open_template_id?: number;
  privacy_mode?: boolean;
  provider?: ServicesBaseConnectionProvider;
  risk_notification?: boolean;
  /**
   * Connection status
   * 1 - new
   * 2 - connected
   */
  status?: ServicesConnectionStatus;
  updated_at?: string;
  user_id?: number;
}

export enum ServicesBaseConnectionProvider {
  TelegramConnection = "telegram",
  DiscordConnection = "discord",
}

export interface ServicesBulkSignUpResponse {
  api_key?: string;
  created_at?: string;
  dashboard_id?: number;
  email?: string;
  error?: ServicesBulkSignUpResponseError;
  user_id?: number;
}

export enum ServicesBulkSignUpResponseError {
  BulkSignUpResponseEmptyEmailList = "empty email list",
  BulkSignUpResponseErrorEmailAlreadyExists = "email already exists",
  BulkSignUpSavingError = "saving error",
  BulkSignUpCreateDashboardError = "create dashboard error",
  BulkSignUpCreateApiKeyError = "create api key error",
}

export enum ServicesCVizorStatus {
  CVizorStatusDisabled = 0,
  CVizorStatusEnabledTrends = 1,
  CVizorStatusEnabledPRO = 2,
}

export interface ServicesCategory {
  id?: number;
  name?: string;
  order?: number;
  user_id?: number;
}

export interface ServicesChartCandleSources {
  venues?: ServicesChartCandleVenue[];
}

export interface ServicesChartCandleVenue {
  exchange_id?: ServicesExchangeID;
  intervals?: string[];
}

export interface ServicesChartCandles {
  /**
   * Bars are `[open_time_ms, open, high, low, close, volume, quote_volume]`,
   * ascending. open_time is the epoch-aligned UTC bucket start.
   */
  bars?: number[][];
  /**
   * Coarse lists the open_time (ms) of the bars that hold a coarse 1m
   * patch: heal had no exact 1s source for that minute (Bybit) and wrote
   * the exchange's 1m bar as one row at :00. Set only below 1m, where such
   * a minute is one bar at :00 instead of its seconds; at 1m and up the
   * patch is exact and nothing is flagged. Omitted when empty.
   */
  coarse?: number[];
  /**
   * CoverageFrom (ms) is the oldest bucket start the store can answer for
   * this symbol: the table's TTL edge, or the symbol's first row when it is
   * younger. Older ranges belong to the exchange path.
   */
  coverage_from?: number;
  /**
   * ReachedStart is true when this page touched CoverageFrom: nothing older
   * exists in the store. An empty page with ReachedStart false is a quiet
   * window inside coverage (no trades), not the end of data.
   */
  reached_start?: boolean;
}

export interface ServicesChartPrecision {
  /**
   * Precision is the price decimal count: the tick size's decimals, or the
   * exchange's DecimalsMax when it reports no tick size.
   */
  precision: number;
  /**
   * TickSize is the price step as a decimal string ("0.01"); "0" when the
   * exchange reports none.
   */
  tick_size: string;
}

export interface ServicesChatToolResultSSEPayload {
  dashboard_id?: number;
  seq?: number;
  /** always "tool_result" */
  stage?: string;
  thread_uid?: string;
  tool?: string;
  turn_index?: number;
  widget_id?: number;
}

/** @format int32 */
export enum ServicesConnectionStatus {
  TelegramConnectStatusNew = 1,
  TelegramConnectStatusConnected = 2,
}

export interface ServicesDashboard {
  description?: string;
  filters?: ServicesWidgetFilters;
  id?: number;
  installs?: number;
  layouts?: string;
  name?: string;
  order?: number;
  over_limit?: boolean;
  short_url?: string;
  status?: ServicesDashboardStatus;
  user_id?: number;
  widgets?: ServicesWidget[];
}

export enum ServicesDashboardStatus {
  DashboardStatusDefault = 0,
  DashboardStatusExport = 1,
}

/** @format int32 */
export enum ServicesDefaultGroupField {
  DefaultGroupFieldOpenTime = 1,
  DefaultGroupFieldCloseTime = 2,
}

export interface ServicesDiscordConnect {
  api_keys?: number[];
  channel_id?: number;
  close_template_id?: number;
  close_trade_notify?: boolean;
  close_trade_preview?: boolean;
  created_at?: string;
  execute_template_id?: number;
  execute_trade_notify?: boolean;
  execute_trade_preview?: boolean;
  guild_id?: number;
  hash?: string;
  id?: number;
  language?: ServicesLocale;
  name?: string;
  new_trade_notify?: boolean;
  new_trade_preview?: boolean;
  /** Templates (Using pointers to handle NULLs from DB) */
  open_template_id?: number;
  owner_id?: number;
  privacy_mode?: boolean;
  provider?: ServicesBaseConnectionProvider;
  risk_notification?: boolean;
  /**
   * Connection status
   * 1 - new
   * 2 - connected
   */
  status?: ServicesConnectionStatus;
  updated_at?: string;
  user_id?: number;
  username?: string;
}

export enum ServicesExchangeID {
  EXCHANGE_BINANCE_FUTURES = 1,
  EXCHANGE_BYBIT_LINEAR = 2,
  EXCHANGE_FTX = 3,
  EXCHANGE_BINANCE_SPOT = 4,
  EXCHANGE_BYBIT_INVERSE = 5,
  EXCHANGE_BYBIT_SPOT = 6,
  EXCHANGE_BITGET_FUTURES = 7,
  EXCHANGE_BITGET_SPOT = 41,
  EXCHANGE_OKX_PERP_SWAPS = 8,
  EXCHANGE_OKX_SPOT = 9,
  EXCHANGE_BINGX_FUTURES = 10,
  EXCHANGE_GATEIO_SPOT = 40,
  EXCHANGE_GATEIO_FUTURES = 46,
  EXCHANGE_WLC_FUTURES = 11,
  EXCHANGE_WLC_SPOT = 21,
  EXCHANGE_WLC_BYBIT_SPOT = 23,
  EXCHANGE_WLC_BYBIT_LINEAR = 24,
  EXCHANGE_WLC_BYBIT_INVERSE = 25,
  EXCHANGE_TIGER_FUTURES = 12,
  EXCHANGE_TIGER_SPOT = 22,
  EXCHANGE_TIGER_BYBIT_SPOT = 13,
  EXCHANGE_TIGER_BYBIT_LINEAR = 14,
  EXCHANGE_TIGER_BYBIT_INVERSE = 15,
  EXCHANGE_TIGER_OKX_FUTURES = 32,
  EXCHANGE_TIGER_OKX_SPOT = 33,
  EXCHANGE_TIGER_BINANCE_FUTURES = 42,
  EXCHANGE_TIGER_BINANCE_SPOT = 43,
  EXCHANGE_TIGERX_OKX_FUTURES = 44,
  EXCHANGE_TIGERX_OKX_SPOT = 45,
  EXCHANGE_HYPERLIQUID_FUTURES = 50,
  EXCHANGE_MEXC_SPOT = 51,
  EXCHANGE_MEXC_FUTURES = 52,
  EXCHANGE_ASTER_FUTURES = 53,
  EXCHANGE_KUCOIN_SPOT = 54,
  EXCHANGE_KUCOIN_FUTURES = 55,
  EXCHANGE_BYBIT_DEMO_LINEAR = 56,
  EXCHANGE_BYBIT_DEMO_SPOT = 57,
  EXCHANGE_DEMO = 58,
  EXCHANGE_KRAKEN_SPOT = 59,
  EXCHANGE_KRAKEN_FUTURES = 60,
  EXCHANGE_BINGX_SPOT = 61,
}

export interface ServicesExchangePublicItem {
  /**
   * AutoSyncMethod is how users connect this venue to TMM.
   * "api-key"       — user supplies an API key + secret.
   * "wallet-address"— user supplies a public wallet address only (Hyperliquid).
   */
  autoSyncMethod?: string;
  /**
   * FundingAware indicates whether TMM reconciles funding payments for
   * this venue's perpetual markets.
   */
  fundingAware?: boolean;
  /**
   * HistoryLimit describes the first-sync trade-history backfill window.
   * See HistoryLimit / HistoryLimitKind. Replaces the old flat
   * historyLimitDays int, which could not represent Hyperliquid's
   * order-count-based limit.
   */
  history_limit?: ServicesHistoryLimit;
  /** Markets describes which account/market types TMM supports for this venue. */
  markets?: ServicesExchangePublicMarkets;
  /** Name is the human-readable display name shown in the UI. */
  name?: string;
  /**
   * Slug is the URL-safe identifier used as the :slug route parameter.
   * E.g. "binance", "bybit", "hyperliquid".
   */
  slug?: string;
  /**
   * Status is always "live" for exchanges returned by this endpoint.
   * Reserved for future use (e.g. "maintenance", "deprecated").
   */
  status?: string;
}

export interface ServicesExchangePublicMarkets {
  futures?: boolean;
  /** Inverse = COIN-M / inverse-perpetual contracts (e.g. Bybit Inverse). */
  inverse?: boolean;
  spot?: boolean;
}

export interface ServicesExchangeRequest {
  created_at?: string;
  id?: number;
  segment?: ServicesExchangeRequestSegment;
  source?: ServicesExchangeRequestSource;
  text?: string;
  updated_at?: string;
  user_id?: number;
}

export interface ServicesExchangeRequestRecent {
  created_at?: string;
  email?: string;
  id?: number;
  segment?: ServicesExchangeRequestSegment;
  source?: ServicesExchangeRequestSource;
  text?: string;
  user_id?: number;
}

export enum ServicesExchangeRequestSegment {
  ExchangeRequestSegmentCrypto = "crypto",
  ExchangeRequestSegmentStocks = "stocks",
  ExchangeRequestSegmentForex = "forex",
  ExchangeRequestSegmentFutures = "futures",
  ExchangeRequestSegmentOther = "other",
}

export enum ServicesExchangeRequestSource {
  ExchangeRequestSourceGrid = "grid",
  ExchangeRequestSourceRescue = "rescue",
}

export interface ServicesExchangeRequestTop {
  count?: number;
  text_normalized?: string;
}

export interface ServicesExchangeRequestsAdminSummary {
  recent?: ServicesExchangeRequestRecent[];
  top?: ServicesExchangeRequestTop[];
}

/** @format int32 */
export enum ServicesExitType {
  ExitTypeStop = 1,
  ExitTypeTakeProfit = 2,
  ExitTypeLimit = 3,
  ExitTypeMarket = 4,
  ExitTypeLiquidation = 5,
  ExitTypeOther = 6,
}

export interface ServicesFeedNotification {
  /**
   * AudienceMemberships is the list of tiers this notification targets.
   * Empty / nil means "all tiers" (global notifications) or "n/a" (personal).
   * Stored in the DB as a CSV string but exposed as []string on the wire so
   * admin form / list / detail can iterate without splitting.
   */
  audience_memberships?: string[];
  created_at?: string;
  created_by_user_id?: number;
  event_kind?: string;
  expires_at?: string;
  id?: number;
  /**
   * Kind distinguishes a regular notification ("notification") from a
   * ticket ("ticket"). Tickets reuse the same row/threads/SSE plumbing as
   * personal notifications but have a stripped-down create form, a
   * different status lifecycle (open/pending/resolved), and a short opaque
   * TicketUID for user-facing reference.
   */
  kind?: ServicesFeedNotificationKind;
  poll_enabled?: boolean;
  poll_lock_at?: string;
  poll_multi_select?: boolean;
  published_at?: string;
  /**
   * SendEmail flags a personal notification for a transactional email to the
   * target user. Meaningful only for type=personal; global rows keep it false.
   */
  send_email?: boolean;
  slug?: string;
  /**
   * SortKey drives the user-feed ordering. Notifications hold it at
   * published_at (frozen after publish — admin edits don't re-bubble).
   * Tickets bump it on every visible comment + every status change, so
   * activity floats them to the top while the surrounding notifications
   * stay where they were chronologically.
   */
  sort_key?: string;
  ticket_uid?: string;
  type?: ServicesFeedNotificationType;
  updated_at?: string;
  user_id?: number;
}

export interface ServicesFeedNotificationAdminDetail {
  images?: ServicesFile[];
  notification?: ServicesFeedNotification;
  poll_option_translations?: ServicesFeedNotificationPollOptionTranslation[];
  poll_options?: ServicesFeedNotificationPollOption[];
  /**
   * PublicationStatus is derived from Notification.PublishedAt:
   * "draft" when nil, "published" otherwise. Surfaces the publish state
   * to the admin UI without re-introducing a status column on the parent
   * row — conversation lifecycle lives on feed_notification_user.
   */
  publication_status?: string;
  /**
   * RecipientUserIDs is the effective addressee list of a personal
   * notification, normalized across BOTH storage shapes: a single-recipient
   * row reports its one user_id here, a batch row reports its recipient
   * table. Empty for global notifications.
   *
   * The admin edit form reads this and posts it straight back as `user_ids`,
   * so it round-trips without ever having to know which shape is on disk.
   */
  recipient_user_ids?: number[];
  translations?: ServicesFeedNotificationTranslation[];
  votes_count?: number;
}

export interface ServicesFeedNotificationAdminListItem {
  /**
   * AudienceMemberships is the list of tiers this notification targets.
   * Empty / nil means "all tiers" (global notifications) or "n/a" (personal).
   * Stored in the DB as a CSV string but exposed as []string on the wire so
   * admin form / list / detail can iterate without splitting.
   */
  audience_memberships?: string[];
  author?: ServicesSafeUser;
  created_at?: string;
  created_by_user_id?: number;
  event_kind?: string;
  expires_at?: string;
  id?: number;
  /**
   * Kind distinguishes a regular notification ("notification") from a
   * ticket ("ticket"). Tickets reuse the same row/threads/SSE plumbing as
   * personal notifications but have a stripped-down create form, a
   * different status lifecycle (open/pending/resolved), and a short opaque
   * TicketUID for user-facing reference.
   */
  kind?: ServicesFeedNotificationKind;
  languages?: string[];
  poll_enabled?: boolean;
  poll_lock_at?: string;
  poll_multi_select?: boolean;
  published_at?: string;
  /**
   * SendEmail flags a personal notification for a transactional email to the
   * target user. Meaningful only for type=personal; global rows keep it false.
   */
  send_email?: boolean;
  slug?: string;
  /**
   * SortKey drives the user-feed ordering. Notifications hold it at
   * published_at (frozen after publish — admin edits don't re-bubble).
   * Tickets bump it on every visible comment + every status change, so
   * activity floats them to the top while the surrounding notifications
   * stay where they were chronologically.
   */
  sort_key?: string;
  ticket_uid?: string;
  title?: string;
  type?: ServicesFeedNotificationType;
  updated_at?: string;
  user_id?: number;
}

export interface ServicesFeedNotificationAnalyticsCounts {
  comments_count?: number;
  delivered_estimate?: number;
  liked_count?: number;
  seen_count?: number;
  tally?: ServicesFeedNotificationVoteTally[];
  votes_count?: number;
}

export interface ServicesFeedNotificationComment {
  attachments?: ServicesFile[];
  author?: ServicesSafeUser;
  /**
   * AuthorUserID is the persisted author id. JSON tag is "author_id" to
   * align with FeedNotificationFeedComment — frontends now read the same
   * key off both the GET-feed shape AND the SSE comment payload, no more
   * `c.author_user_id ?? c.author?.id` fallback chains.
   */
  author_id?: number;
  author_is_admin?: boolean;
  created_at?: string;
  id?: number;
  notification_id?: number;
  scope_user_id?: number;
  text?: string;
  updated_at?: string;
  visible_at?: string;
}

export interface ServicesFeedNotificationCommentSSEPayload {
  comment?: ServicesFeedNotificationComment;
  last_message_at?: number;
  /** "user" | "admin" */
  last_message_from?: string;
  notification_id?: number;
  scope_user_id?: number;
  thread_state?: ServicesFeedNotificationThreadState;
}

export interface ServicesFeedNotificationFeedComment {
  attachments?: ServicesFile[];
  author?: ServicesSafeUser;
  author_id?: number;
  author_is_admin?: boolean;
  created_at?: string;
  id?: number;
  text?: string;
  updated_at?: string;
}

export interface ServicesFeedNotificationFeedItem {
  /**
   * Targeting — frontend uses this on `updated` SSE to decide if the user
   * still matches the audience (drop the card if not).
   */
  audience_memberships?: string[];
  caught_up?: boolean;
  comments?: ServicesFeedNotificationFeedComment[];
  /**
   * ConversationStatus + CaughtUp materialize the caller's per-thread
   * lifecycle from feed_notification_user. Both are pointers + omitempty
   * so a feed item without an open conversation simply omits them
   * (NULL status on FNU, or no FNU row at all → no envelope on the wire).
   */
  conversation_status?: ServicesFeedNotificationStatus;
  created_at?: string;
  event_kind?: string;
  expires_at?: string;
  /** Identity & lifecycle. */
  id?: number;
  /**
   * Ticket-specific identity. Kind + TicketUID are present on every item
   * (Kind defaults to "notification" via the model) so the frontend can
   * branch without an extra fetch — render a regular notification card vs
   * a ticket bubble with the UID. Conversation lifecycle status now flows
   * via ConversationStatus (populated from feed_notification_user when the
   * caller has a thread open).
   */
  kind?: string;
  my_liked?: boolean;
  /** Per-user state (zero/empty in broadcast SSE). */
  my_vote?: number[];
  my_vote_other_text?: string;
  /** Poll with per-language option labels. */
  poll?: ServicesFeedNotificationFeedPoll;
  published_at?: string;
  seen?: boolean;
  /**
   * SortKey is the backend's sort order on the wire — frontend can use it
   * for "last activity" timestamps but doesn't have to (rows arrive
   * pre-ordered). Notifications pin it at published_at; tickets bump it
   * on each visible comment + status change so they float to the top.
   */
  sort_key?: string;
  ticket_uid?: string;
  /**
   * Multi-language content. Frontend picks the right entry by user.language
   * — each translation now carries its own link_url + link_title + image so
   * the locale gets a fully self-contained action surface (different
   * landing pages per locale, different cover art per locale).
   */
  translations?: ServicesFeedNotificationTranslation[];
  type?: string;
  user_id?: number;
}

export interface ServicesFeedNotificationFeedPoll {
  lock_at?: string;
  multi_select?: boolean;
  options?: ServicesFeedNotificationFeedPollOption[];
}

export interface ServicesFeedNotificationFeedPollOption {
  id?: number;
  is_other?: boolean;
  position?: number;
  translations?: ServicesFeedNotificationPollOptionTranslation[];
}

export enum ServicesFeedNotificationKind {
  FeedNotificationKindNotification = "notification",
  FeedNotificationKindTicket = "ticket",
}

export interface ServicesFeedNotificationPollOption {
  id?: number;
  is_other?: boolean;
  notification_id?: number;
  position?: number;
}

export interface ServicesFeedNotificationPollOptionTranslation {
  label?: string;
  lang?: string;
  option_id?: number;
}

export interface ServicesFeedNotificationRawVote {
  option_id?: number;
  other_text?: string;
  user?: ServicesSafeUser;
  user_id?: number;
  voted_at?: number;
}

export interface ServicesFeedNotificationRemovedSSEPayload {
  id?: number;
}

export enum ServicesFeedNotificationStatus {
  FeedNotificationStatusDraft = "draft",
  FeedNotificationStatusPublished = "published",
  FeedNotificationStatusOpen = "open",
  FeedNotificationStatusPendingUser = "pending_user",
  FeedNotificationStatusInProgress = "in_progress",
  FeedNotificationStatusResolved = "resolved",
}

export interface ServicesFeedNotificationStatusChangedSSEPayload {
  notification_id?: number;
  scope_user_id?: number;
  status?: string;
  thread_state?: ServicesFeedNotificationThreadState;
  ticket_uid?: string;
}

export interface ServicesFeedNotificationThreadLastMessage {
  has_attachments?: boolean;
  text?: string;
}

export interface ServicesFeedNotificationThreadNotificationRef {
  id?: number;
  kind?: string;
  ticket_uid?: string;
  title?: string;
  type?: string;
}

export interface ServicesFeedNotificationThreadSeenChangedSSEPayload {
  notification_id?: number;
  scope_user_id?: number;
  /** "user" | "admin" */
  side?: string;
  thread_state?: ServicesFeedNotificationThreadState;
}

export interface ServicesFeedNotificationThreadState {
  admin_caught_up?: boolean;
  admin_last_read_at?: string;
  last_activity_at?: string;
  status?: ServicesFeedNotificationStatus;
  status_changed_at?: string;
  user_caught_up?: boolean;
  user_last_read_at?: string;
}

export interface ServicesFeedNotificationThreadSummary {
  admin_caught_up?: boolean;
  admin_last_read_at?: string;
  last_activity_at?: string;
  last_message?: ServicesFeedNotificationThreadLastMessage;
  last_message_from?: string;
  message_count?: number;
  notification?: ServicesFeedNotificationThreadNotificationRef;
  notification_id?: number;
  scope_user_id?: number;
  status?: ServicesFeedNotificationStatus;
  status_changed_at?: string;
  user?: ServicesSafeUser;
  user_caught_up?: boolean;
  user_last_read_at?: string;
}

export interface ServicesFeedNotificationTranslation {
  image?: ServicesFile;
  image_file_id?: number;
  lang?: string;
  link_title?: string;
  /**
   * LinkURL: locale-specific destination for the notification's action
   * button. Lives at the translation level (NOT the notification level) so
   * EN and RU can point at different landing pages. Empty when no button.
   */
  link_url?: string;
  notification_id?: number;
  text?: string;
  title?: string;
}

export enum ServicesFeedNotificationType {
  FeedNotificationTypeGlobal = "global",
  FeedNotificationTypePersonal = "personal",
}

export interface ServicesFeedNotificationVoteTally {
  count?: number;
  option_id?: number;
}

export interface ServicesFile {
  expires_at?: string;
  file_path?: string;
  id?: number;
  type?: ServicesFileOwnerType;
  user_id?: number;
}

export enum ServicesFileOwnerType {
  FileOwnerTypeTrade = "Trade",
  FileOwnerTypeTradePreview = "TradePreview",
  FileOwnerTypeTradePreviewPrivate = "TradePreviewPrivate",
  FileOwnerTypeTeam = "Team",
  FileOwnerTypeTeamBG = "TeamBG",
  FileOwnerTypeUser = "User",
  FileOwnerTypePublicProfile = "PublicProfile",
  FileOwnerTypeUserNote = "UserNote",
  FileOwnerTypeNotification = "Notification",
  FileOwnerTypeNotificationComment = "NotificationComment",
}

export interface ServicesFilterCatalogContext {
  accessMode?: string;
  catalogAccessPolicy?: string;
  subjectUserId?: number;
  viewerUserId?: number;
}

export interface ServicesFilterCatalogPayload {
  catalogs?: ServicesFilterCatalogs;
  context?: ServicesFilterCatalogContext;
  subjects?: ServicesFilterCatalogSubject[];
  updated_at?: number;
}

export interface ServicesFilterCatalogSnapshot {
  catalogs?: ServicesFilterCatalogs;
  context?: ServicesFilterCatalogContext;
  updated_at?: number;
}

export interface ServicesFilterCatalogSubject {
  groupId?: number;
  groupName?: string;
  name?: string;
  userId?: number;
}

export interface ServicesFilterCatalogs {
  apiKeys?: ServicesApiKey[];
  categories?: ServicesCategory[];
  tagCategories?: ServicesTagCategory[];
  tags?: ServicesTag[];
}

export interface ServicesFilterPreset {
  id?: number;
  name?: string;
  preset?: string;
  user_id?: number;
}

export interface ServicesFleetActivityDTO {
  created_at?: string;
  id?: number;
  /** raw JSON string — frontend parses */
  properties?: string;
  /** maps to Description */
  type?: string;
}

export interface ServicesFleetInstanceDTO {
  exchange_id?: number;
  exchange_name?: string;
  heartbeat_alive?: boolean;
  id?: number;
  key_count?: number;
  max_keys_per_instance?: number;
  min_instances?: number;
  node_ip?: string;
  owned?: boolean;
  status?: string;
  swapping?: string;
  target_version?: string;
  uid?: string;
  version?: string;
}

export interface ServicesFleetNodeDTO {
  agent_version?: string;
  arch?: string;
  avail_mem_mb?: number;
  daemon_count?: number;
  ip?: string;
  last_heartbeat_at?: string;
  status?: string;
  total_mem_mb?: number;
}

export interface ServicesGuideProgress {
  /**
   * @min 0
   * @max 1
   */
  guide_closed?: number;
  /**
   * @min 1
   * @max 255
   */
  guide_step: number;
}

export interface ServicesHistoryLimit {
  kind?: ServicesHistoryLimitKind;
  /** Value is omitted when Kind is "full". */
  value?: number;
}

export enum ServicesHistoryLimitKind {
  HistoryLimitKindFull = "full",
  HistoryLimitKindDays = "days",
  HistoryLimitKindOrders = "orders",
}

/** @format int32 */
export enum ServicesInitialStopSource {
  StopSourceAttached = 1,
  StopSourceOrderHistory = 2,
  StopSourceSnapshot = 3,
  StopSourceStreamLatch = 4,
  StopSourceManual = 5,
  StopSourceGenerated = 6,
  StopSourceNoneSet = 7,
  StopSourceUnobtainable = 8,
}

export interface ServicesKline {
  close?: number;
  high?: number;
  low?: number;
  open?: number;
  timestamp?: number;
  volume?: number;
}

export interface ServicesLeagueCheck {
  /** "hard" | "gate" */
  class?: string;
  key?: string;
  passed?: boolean;
  threshold?: string;
  value?: string;
}

/** @format int32 */
export enum ServicesLeagueDecision {
  LeagueDecisionGain = 1,
  LeagueDecisionMaintain = 2,
  LeagueDecisionLose = 3,
  LeagueDecisionHoliday = 4,
}

export interface ServicesLeaguePointCheck {
  api_key_id?: number;
  /** nil for holiday/no-trades */
  checks?: ServicesLeagueCheck[];
  created_at?: string;
  decision?: ServicesLeagueDecision;
  id?: number;
  league_after?: ServicesTopLeague;
  league_before?: ServicesTopLeague;
  /** nil when no trades */
  metrics?: ServicesLeagueWeekMetrics;
  points_after?: number;
  points_before?: number;
  public_profile_id?: number;
  rules_version?: number;
  user_id?: number;
  week_end?: string;
  /** YYYY-MM-DD */
  week_start?: string;
}

export interface ServicesLeaguePointCheckPublicCriterion {
  key?: string;
  passed?: boolean;
}

export interface ServicesLeaguePointCheckPublicItem {
  /** [] not null */
  criteria?: ServicesLeaguePointCheckPublicCriterion[];
  decision?: ServicesLeagueDecision;
  league_after?: ServicesTopLeague;
  league_before?: ServicesTopLeague;
  points_after?: number;
  points_before?: number;
  week_end?: string;
  week_start?: string;
}

export interface ServicesLeaguePointsUpdatedSSEPayload {
  decision?: ServicesLeagueDecision;
  demoted?: boolean;
  league?: ServicesTopLeague;
  league_progress?: number;
  points_after?: number;
  points_before?: number;
  promoted?: boolean;
  week_start?: string;
}

export interface ServicesLeagueWeekMetrics {
  avg_leverage?: string;
  /** most negative single trade */
  biggest_loss?: string;
  biggest_win?: string;
  /** negative or zero */
  gross_loss?: string;
  gross_win?: string;
  /** median of per-trade volume/max(1,leverage) */
  median_stake?: string;
  net_profit?: string;
  trades?: number;
  /** sum of notional */
  volume?: string;
}

export interface ServicesLoadBoardResponseChunk {
  /**
   * See WidgetPreviewResponse — same contract, same reason for living
   * outside `filters`.
   */
  effectiveGroupBy?: string;
  errors?: string;
  groupByAuto?: boolean;
  /**
   * Meta is per-render metadata outside the rows (today: coverage for
   * screener_split). Omitted when the widget reports none.
   */
  meta?: ServicesWidgetMeta;
  serverData?: string;
  widget?: ServicesWidget;
  widget_id?: number;
}

export enum ServicesLoadLevel {
  LoadLevelNone = "empty",
  LoadLevelLow = "low",
  LoadLevelMed = "med",
  LoadLevelHigh = "high",
  LoadLevelCritical = "critical",
}

export enum ServicesLocale {
  LocaleRu = "ru",
  LocaleEn = "en",
  LocaleUa = "ua",
  LocaleEs = "es",
  LocalePt = "pt",
  LocaleTr = "tr",
  LocaleId = "id",
  LocaleZh = "zh",
}

export interface ServicesMarket {
  base: string;
  /**
   * Coin is the market's coin, TeamView's key across exchanges (the
   * trades' coin): the upper-case base for a USD-like quote (ETHUSDT,
   * ETHUSD and ETHUSDC are all ETH), the whole symbol otherwise.
   */
  coin: string;
  /**
   * DecimalsMax is the price decimal count, derived from TickSize when the
   * exchange does not report it (Kraken).
   */
  decimals_max: number;
  exchange_id: ServicesExchangeID;
  /** InstrumentID is the exchange-native id, omitted when it is the symbol. */
  instrument_id?: string;
  /** Kind is "spot" or "perp". */
  kind: "spot" | "perp";
  quote: string;
  /** Symbol is the tmm symbol, the key of the exchange's TickersInfo. */
  symbol: string;
  /** TickSize is the price step as a decimal string ("0.01"). */
  tick_size: string;
}

export interface ServicesMarketLimits {
  candles?: number;
  prices?: number;
}

export interface ServicesMarketPair {
  e?: ServicesExchangeID;
  s?: string;
}

export interface ServicesMarketSubscribeResult {
  candles?: ServicesMarketPair[];
  dropped?: ServicesMarketPair[];
  prices?: ServicesMarketPair[];
  rejected?: ServicesMarketPair[];
  uncovered?: ServicesMarketPair[];
}

export enum ServicesMembership {
  LEVEL_NOVICE = "novice",
  LEVEL_NOVICE_PLUS = "novice_plus",
  LEVEL_TRADER = "trader",
  LEVEL_PRO = "pro",
  OWNER = "owner",
  ADMIN = "administrator",
  SUPPORT = "support",
  DEFAULT_MEMBERSHIP = "novice",
}

export interface ServicesMentorGroup {
  created_at?: string;
  id?: number;
  invite_code?: string;
  language?: string;
  limit?: number;
  name?: string;
  private_text?: string;
  public_group?: number;
  public_text?: string;
  status?: number;
  students?: ServicesStudent[];
  sub_user?: ServicesSafeUser;
  sub_user_id?: number;
  time_end?: number;
  time_start?: number;
  updated_at?: string;
  user?: ServicesSafeUser;
  user_id?: number;
}

export interface ServicesMentorNote {
  created_at?: string;
  id?: number;
  mentor?: ServicesSafeUser;
  seen?: number;
  sub_user_id?: number;
  text?: string;
  trade?: ServicesTrade;
  trade_id?: number;
  updated_at?: string;
  user?: ServicesSafeUser;
  user_id?: number;
}

export interface ServicesNoteCategory {
  created_at?: string;
  id?: number;
  name?: string;
  order?: number;
  parent_id?: number;
  roles?: string[];
  updated_at?: string;
  user_id?: number;
}

/** @format int32 */
export enum ServicesNoteType {
  NoteTypeMonth = 4,
  NoteTypeWeek = 3,
  NoteTypeDay = 2,
}

export interface ServicesNotificationTemplate {
  created_at?: string;
  hide_tmm?: ServicesNotificationTemplateHideTMM;
  id?: number;
  name?: string;
  template?: string;
  updated_at?: string;
  user_id?: number;
}

export enum ServicesNotificationTemplateHideTMM {
  NotificationTemplateHideTMMDefault = 0,
  NotificationTemplateHideTMMEnabled = 1,
}

export interface ServicesOrder {
  api_key_id?: number;
  avg_price?: string;
  buyer?: number;
  close_position?: number;
  commission?: string;
  commission_asset?: string;
  exchange_ref_id?: number;
  executed_qty?: string;
  id?: number;
  maker?: number;
  order_id?: number;
  orig_qty?: string;
  orig_type?: ServicesOrigType;
  price?: string;
  qty?: string;
  realized_pnl?: string;
  reduce_only?: number;
  side?: ServicesOrderSide;
  status?: string;
  stop_price?: string;
  symbol?: string;
  time?: number;
  trade_avg_price_entry?: string;
  trade_avg_price_exit?: string;
  trade_id?: number;
  trade_net_profit?: string;
  trade_percent?: string;
  type?: ServicesOrderType;
  update_time?: string;
  user_id?: number;
}

export enum ServicesOrderSide {
  OrderBuy = "BUY",
  OrderSell = "SELL",
  OrderFunding = "FUNDING",
  OrderLiquidation = "LIQUIDATION",
}

export enum ServicesOrderType {
  OrderTypeLimit = "LIMIT",
  OrderTypeMarket = "MARKET",
  OrderTypeFunding = "FUNDING",
  OrderTypeLiquidation = "LIQUIDATION",
  OrderTypeConvert = "CONVERT",
}

export enum ServicesOrigType {
  OrderOrigTypeReverse = "REVERSE",
  OrderOrigTypeLiquidation = "LIQUIDATION",
}

export interface ServicesPaginationResponseArrayServicesFeedNotificationAdminListItem {
  /**
   * @min 1
   * @example 1
   */
  current_page?: number;
  data?: ServicesFeedNotificationAdminListItem[];
  defaultSort?: boolean;
  last_page?: number;
  per_page?: number;
  per_page_limit?: number;
  sortBy?: string;
  sortDesc?: boolean;
  sort_fields?: string[];
  /** @example "success" */
  status?: string;
  total?: number;
}

export interface ServicesPaginationResponseArrayServicesFeedNotificationRawVote {
  /**
   * @min 1
   * @example 1
   */
  current_page?: number;
  data?: ServicesFeedNotificationRawVote[];
  defaultSort?: boolean;
  last_page?: number;
  per_page?: number;
  per_page_limit?: number;
  sortBy?: string;
  sortDesc?: boolean;
  sort_fields?: string[];
  /** @example "success" */
  status?: string;
  total?: number;
}

export interface ServicesPaginationResponseArrayServicesFleetActivityDTO {
  /**
   * @min 1
   * @example 1
   */
  current_page?: number;
  data?: ServicesFleetActivityDTO[];
  defaultSort?: boolean;
  last_page?: number;
  per_page?: number;
  per_page_limit?: number;
  sortBy?: string;
  sortDesc?: boolean;
  sort_fields?: string[];
  /** @example "success" */
  status?: string;
  total?: number;
}

export interface ServicesPaginationResponseArrayServicesNotificationTemplate {
  /**
   * @min 1
   * @example 1
   */
  current_page?: number;
  data?: ServicesNotificationTemplate[];
  defaultSort?: boolean;
  last_page?: number;
  per_page?: number;
  per_page_limit?: number;
  sortBy?: string;
  sortDesc?: boolean;
  sort_fields?: string[];
  /** @example "success" */
  status?: string;
  total?: number;
}

export interface ServicesPaginationResponseArrayServicesTeamMember {
  /**
   * @min 1
   * @example 1
   */
  current_page?: number;
  data?: ServicesTeamMember[];
  defaultSort?: boolean;
  last_page?: number;
  per_page?: number;
  per_page_limit?: number;
  sortBy?: string;
  sortDesc?: boolean;
  sort_fields?: string[];
  /** @example "success" */
  status?: string;
  total?: number;
}

export interface ServicesPaginationResponseArrayServicesTransaction {
  /**
   * @min 1
   * @example 1
   */
  current_page?: number;
  data?: ServicesTransaction[];
  defaultSort?: boolean;
  last_page?: number;
  per_page?: number;
  per_page_limit?: number;
  sortBy?: string;
  sortDesc?: boolean;
  sort_fields?: string[];
  /** @example "success" */
  status?: string;
  total?: number;
}

/** @format int32 */
export enum ServicesPartnerID {
  PARTNER_ID_NONE = -1,
  PARTNER_ID_WLC = 1,
  PARTNER_ID_TIGER = 2,
}

export interface ServicesPaymentGateway {
  /**
   * BlockedLevels lists the levels this gateway refuses as a plan change
   * (upgrade) for this user right now. Gateway-specific only: downgrades are
   * rejected on every gateway and are not listed. Currently empty on every
   * gateway; kept for gateway-specific rules.
   */
  blocked_levels: ServicesMembership[];
  /**
   * Coin is the ticker the user pays in. Empty for card gateways.
   * @example "USDC"
   */
  coin?: string;
  /**
   * Enabled reports whether the gateway can be used right now.
   * @example true
   */
  enabled?: boolean;
  /**
   * ID is the gateway identifier to pass as `gateway` when creating a
   * transaction, e.g. "usdc_erc20" or "stripe".
   * @example "usdc_erc20"
   */
  id?: string;
  /**
   * Kind is "crypto" or "card".
   * @example "crypto"
   */
  kind?: string;
  /**
   * MinAmount is the minimum accepted payment, decimal as a string. "0"
   * means no floor.
   * @example "0"
   */
  min_amount?: string;
  /**
   * Network is the network slug. Empty for card gateways.
   * @example "erc20"
   */
  network?: string;
  /**
   * NetworkLabel is the human-readable network. Empty for card gateways.
   * @example "Ethereum (ERC-20)"
   */
  network_label?: string;
}

export enum ServicesPromoCodeAction {
  PromoCodeActionExtend = "extend",
  PromoCodeActionUpgrade = "upgrade",
}

export interface ServicesPromoCodeApplyResult {
  applied_at?: number;
  code?: string;
  outcome?: ServicesPromoCodeOutcome;
}

export interface ServicesPromoCodeOutcome {
  action?: ServicesPromoCodeAction;
  added_seconds?: number;
  promo_amount?: string;
  result_level?: ServicesMembership;
  total_credit_amount?: string;
  unused_current_amount?: string;
  valid_until?: number;
}

export interface ServicesPromoCodePreview {
  available_actions?: ServicesPromoCodeAction[];
  code?: string;
  current_level?: ServicesMembership;
  current_valid_until?: number;
  extend?: ServicesPromoCodeOutcome;
  promo_amount?: string;
  promo_level?: ServicesMembership;
  promo_months?: number;
  requires_decision?: boolean;
  stripe_subscription?: boolean;
  upgrade?: ServicesPromoCodeOutcome;
}

export interface ServicesPublicAnnouncementDetail {
  body?: string;
  image_url?: string;
  lang?: string;
  lang_available?: string[];
  link_title?: string;
  link_url?: string;
  published_at?: string;
  slug?: string;
  title?: string;
  updated_at?: string;
}

export interface ServicesPublicAnnouncementListItem {
  excerpt?: string;
  image_url?: string;
  lang_available?: string[];
  link_title?: string;
  link_url?: string;
  published_at?: string;
  slug?: string;
  title?: string;
  updated_at?: string;
}

export interface ServicesPublicFilterTag {
  column?: number;
  id?: number;
  name?: string;
}

export interface ServicesPublicFilterTagCategory {
  id?: number;
  key?: string;
  name?: string;
}

export interface ServicesPublicFilterVocabulary {
  tag_categories?: ServicesPublicFilterTagCategory[];
  tags?: ServicesPublicFilterTag[];
}

export interface ServicesPublicProfile {
  api_keys?: number[];
  bg?: ServicesFile;
  created_at?: string;
  desc?: string;
  discord?: string;
  facebook?: string;
  /**
   * Hide trades extra
   * 0 - Disabled
   * 1 - Enabled
   */
  hide_trades_extra?: number;
  id?: number;
  /**
   * Indexable is the SEO index-hygiene gate (Spec 03): status ON and the
   * profile owner's account is still active. See SEOIndexable. Never
   * expose the underlying users.last_api_call_at timestamp itself in any
   * public response — only this derived bool.
   */
  indexable?: boolean;
  instagram?: string;
  /**
   * IsDemo is a computed, config-driven flag (Task 19): true when UserID
   * is listed in demo.user_ids (env.IsDemoUser). Never a stored column —
   * drives the frontend demo marker + pre-disabled edit affordances.
   */
  is_demo?: boolean;
  layout?: ServicesPublicProfileLayout[];
  /**
   * League:
   * 7 - Default
   * 8 - PRO
   */
  league?: ServicesTopLeague;
  league_progress?: number;
  show_pnl?: number;
  show_roi?: number;
  /**
   * Show Trades:
   * 0 - Disabled
   * 1 - All
   * 2 - Only Closed
   * 3 - Only Opened
   */
  show_trades?: ServicesPublicProfileShowTrades;
  show_trades_interval?: number;
  start_at?: number;
  /**
   * Status:
   * 1 - Enabled
   * 2 - Disabled
   * 3 - Restricted
   */
  status?: ServicesPublicProfileStatus;
  telegram?: string;
  top_trader_api_key_id?: number;
  /**
   * TopTraderAppliedAt is the leaderboard participation cutoff in unix ms —
   * the moment TopTraderApiKeyID was nominated. Scoring ignores trades that
   * closed before it. 0 means never nominated.
   */
  top_trader_applied_at?: number;
  tops?: ServicesTop[];
  twitch?: string;
  twitter?: string;
  updated_at?: string;
  url?: string;
  user?: ServicesSafeUser;
  user_id?: number;
  vk?: string;
  website?: string;
  wins?: ServicesTopWinner[];
  youtube?: string;
}

export interface ServicesPublicProfileLayout {
  /**
   * See services.WidgetPreviewResponse — same contract. Public profile
   * widgets are rendered by the same chart components, so they need the
   * same time-axis hint. On the public stats path a private hour (or
   * capped minute) series reports "step" (EffectiveGroupByStep): its
   * buckets — top level, or inside each asset for balance by asset — are
   * completed hours keyed 000001..N, oldest first, with no timestamp left
   * in any field. Day and coarser buckets keep their dates.
   */
  effectiveGroupBy?: string;
  errors?: string[];
  groupByAuto?: boolean;
  h?: number;
  i?: number;
  /**
   * Meta is per-render metadata outside the rows, the same `meta` the
   * dashboard widget responses carry (today: screener_split coverage).
   * Render-time only: the update form has no such field, so it is never
   * stored. Omitted when the widget reports none.
   */
  meta?: ServicesWidgetMeta;
  model?: ServicesWidget;
  serverData?: string;
  w?: number;
  x?: number;
  y?: number;
}

export interface ServicesPublicProfileLayoutChunk {
  effectiveGroupBy?: string;
  errors?: string[];
  groupByAuto?: boolean;
  i?: number;
  meta?: ServicesWidgetMeta;
  serverData?: string;
}

/** @format int32 */
export enum ServicesPublicProfileShowTrades {
  PublicProfileShowTradesDisabled = 0,
  PublicProfileShowTradesAll = 1,
  PublicProfileShowTradesOnlyClosed = 2,
  PublicProfileShowTradesOnlyOpened = 3,
}

export interface ServicesPublicProfileStats {
  average_duration?: number;
  count_api_keys?: number;
  /**
   * FilterVocabulary labels the numeric tag-category / tag ids that the
   * stored layout's widget filters reference, so a viewer-facing filter
   * chip can read "Setup: Breakout" instead of "12: 88". Populated ONLY
   * with referenced ids — never the owner's whole taxonomy — and omitted
   * entirely when the layout references none.
   */
  filter_vocabulary?: ServicesPublicFilterVocabulary;
  from?: string;
  hidden_data?: boolean;
  last_update_at?: number;
  layout?: ServicesPublicProfileLayout[];
  long_short_ratio?: number;
  profit_factor?: number;
  /**
   * TradeCount is the number of closed trades the period's header figures
   * are computed over. Zero means the period holds no trades: the frontend
   * reads it instead of guessing from a widget's series.
   */
  trade_count?: number;
}

/** @format int32 */
export enum ServicesPublicProfileStatus {
  PublicProfileStatusON = 1,
  PublicProfileStatusOFF = 2,
  PublicProfileStatusBAN = 3,
}

export interface ServicesPublicStats {
  api_keys_connecting?: Record<string, ServicesLoadLevel>;
  api_keys_connecting_queue?: Record<string, ServicesLoadLevel>;
  trade_processing?: Record<string, ServicesLoadLevel>;
  trade_processing_queue?: Record<string, ServicesLoadLevel>;
  ws_queue?: ServicesLoadLevel;
}

export interface ServicesPulseBenchmark {
  /** 0 = outside the ranked set */
  rank?: number;
  /** "BTCUSDT" */
  symbol?: string;
  trader_share_pct?: number;
}

export interface ServicesPulseBoard {
  /** BTCUSDT reference; nil if screened out */
  benchmark?: ServicesPulseBenchmark;
  /** #1 share < 45 AND #1/#3 < 1.30 */
  diffuse?: boolean;
  /** names in top-10-by-traders not in the previous week's; -1 if no previous week stored */
  new_entrants?: number;
  top_by_traders?: ServicesPulseCoin[];
  top_by_trades?: ServicesPulseCoin[];
}

export interface ServicesPulseBucket {
  /** scalp|fast|intraday|swing */
  bucket?: string;
  /** 0..100 */
  trade_share_pct?: number;
  /** 0..100, share of trades closed net-of-fees above zero */
  win_rate_pct?: number;
}

export interface ServicesPulseCoin {
  rank?: number;
  /** full pair, e.g. "AKEUSDT" */
  symbol?: string;
  /** 0..100, share of the week's trades */
  trade_share_pct?: number;
  /** 0..100, share of the week's active traders */
  trader_share_pct?: number;
}

export interface ServicesPulseWeek {
  board?: ServicesPulseBoard;
  /** RFC3339 */
  generated_at?: string;
  /** always 4, in scalp,fast,intraday,swing order */
  holding?: ServicesPulseBucket[];
  sentiment?: {
    /** 0..100, RAW per-trade long share only */
    long_pct?: number;
  };
  totals?: {
    distinct_symbols?: number;
    trades?: number;
  };
  /** exclusive */
  week_end?: string;
  /** "2026-07-13" (Monday, UTC) */
  week_start?: string;
}

export interface ServicesReferralDashboard {
  /** Active30dReferrals counts referrals with active_30d true (paying or not). */
  active_30d_referrals?: number;
  available_balance?: string;
  commission_tiers?: ServicesReferralTierInfo[];
  current_tier_index?: number;
  /**
   * CurrentTierRate is the rate the referrer's next earning is priced at:
   * the partner rate when PartnerRate is true, the ladder rung otherwise.
   */
  current_tier_rate?: number;
  /**
   * EarnedThisMonth is non-reversed commission created in the current UTC
   * calendar month.
   */
  earned_this_month?: string;
  /** EarningReferrals counts referrals whose earning_status is `earning`. */
  earning_referrals?: number;
  earnings?: ServicesReferralEarning[];
  /**
   * EarningsByMonth is the last 12 UTC months including the current one,
   * oldest first, non-reversed commission by created_at, zero-filled.
   */
  earnings_by_month?: ServicesReferralMonthAmount[];
  lifetime_earned?: string;
  /**
   * MinWithdrawal is the resolved minimum payout amount (USDT) the withdrawal
   * form enforces and displays. Config-driven, defaults to 50.
   */
  min_withdrawal?: number;
  /**
   * NextTierThreshold is the paying-referral count of the next rung, -1 on
   * the top rung or for a partner.
   */
  next_tier_threshold?: number;
  /**
   * PartnerRate is true when the referrer has a per-user commission
   * override. A partner has no next tier: NextTierThreshold is -1.
   */
  partner_rate?: boolean;
  paying_referrals?: number;
  pending_balance?: string;
  /**
   * ProjectedByMonth is ProjectedTotal by expected payment month: the
   * current UTC month and the 11 after it, zero-filled.
   */
  projected_by_month?: ServicesReferralMonthAmount[];
  /**
   * ProjectedTotal is the expected future commission, inside each window,
   * from referrals that are `earning` AND active in the last 30 days,
   * assuming they keep renewing at list price.
   */
  projected_total?: string;
  referrals?: ServicesReferralRefereeInfo[];
  spent_total?: string;
  withdrawals?: ServicesReferralWithdrawal[];
  /**
   * WithdrawalsInReviewTotal is money committed to payouts that are requested
   * (or legacy-approved) but not yet paid. AvailableBalance already subtracts
   * it, so it has to be visible for the dashboard to add up.
   */
  withdrawals_in_review_total?: string;
  withdrawn_total?: string;
}

export interface ServicesReferralEarning {
  available_at?: string;
  coin?: string;
  commission_amount?: string;
  commission_rate?: string;
  created_at?: string;
  gross_amount?: string;
  id?: number;
  referee_user_id?: number;
  referrer_user_id?: number;
  reversal_reason?: ServicesReferralReversalReason;
  status?: ServicesReferralEarningStatus;
  transaction_id?: number;
  updated_at?: string;
}

export enum ServicesReferralEarningStatus {
  ReferralEarningPending = "pending",
  ReferralEarningAvailable = "available",
  ReferralEarningReversed = "reversed",
}

export interface ServicesReferralMonthAmount {
  /** @example "12.5" */
  amount?: string;
  /** @example "2026-10" */
  month?: string;
}

export enum ServicesReferralRefereeEarningStatus {
  ReferralRefereeNotPaying = "not_paying",
  ReferralRefereeEarning = "earning",
  ReferralRefereeLapsed = "lapsed",
  ReferralRefereeEnded = "ended",
}

export interface ServicesReferralRefereeInfo {
  /**
   * Active30d: the referee made an API call in the last 30 days. Boolean
   * only — the last-activity timestamp is never exposed.
   */
  active_30d?: boolean;
  /** CycleMonths is the months of that payment (1/6/12…); null when never paid. */
  cycle_months?: number | null;
  earned?: string;
  /**
   * EarningStatus: not_paying (never paid), earning (window open, paid
   * membership active), lapsed (window open, membership expired), ended
   * (window closed).
   */
  earning_status?: ServicesReferralRefereeEarningStatus;
  joined_at?: string;
  paid?: boolean;
  /**
   * Plan is the membership level of the referee's LATEST billable payment
   * (novice_plus / trader / pro); null when they never paid.
   */
  plan?: "novice_plus" | "trader" | "pro" | null;
  status?: string;
  uid?: number;
  /**
   * WindowEnd is the end of the commission window (first billable payment
   * + WindowMonths, the Accrue anchor); null when never paid.
   */
  window_end?: string | null;
}

export enum ServicesReferralReversalReason {
  ReferralReversalRefund = "refund",
  ReferralReversalAbuseDupe = "abuse_duplicate_account",
}

export interface ServicesReferralTierInfo {
  rate?: number;
  threshold?: number;
}

export interface ServicesReferralWithdrawal {
  admin_note?: string;
  amount?: string;
  coin?: string;
  created_at?: string;
  id?: number;
  network?: string;
  payout_address?: string;
  processed_at?: string;
  processed_by?: number;
  requested_at?: string;
  status?: ServicesReferralWithdrawalStatus;
  tx_hash?: string;
  updated_at?: string;
  user_id?: number;
}

export enum ServicesReferralWithdrawalStatus {
  ReferralWithdrawalRequested = "requested",
  ReferralWithdrawalApproved = "approved",
  ReferralWithdrawalPaid = "paid",
  ReferralWithdrawalRejected = "rejected",
}

export interface ServicesRiskManagement {
  api_key_id?: number;
  created_at?: string;
  enabled?: number;
  id?: number;
  max_leverage?: string;
  per_day?: string;
  per_day_usd?: string;
  per_trade?: string;
  per_trade_usd?: string;
  updated_at?: string;
}

export interface ServicesRiskManagementBacktestResult {
  /** Rule 3: Daily Stop Loss (The Cutoff) */
  count_daily_viol?: number;
  /** Rule 1: Max Leverage */
  count_lev_viol?: number;
  /** Rule 2: Max Loss Per Trade */
  count_trade_viol?: number;
  counter?: number;
  dateValue?: string;
  gain_daily?: string;
  gain_lev?: string;
  gain_trade?: string;
  profit_usd_adjusted?: string;
  profit_usd_original?: string;
}

export interface ServicesRiskManagementLog {
  api_key_id?: number;
  created_at?: string;
  current?: string;
  date?: string;
  id?: number;
  limit?: string;
  trade?: ServicesTrade;
  trade_id?: number;
  type?: ServicesRiskManagementLogType;
  updated_at?: string;
  user_id?: number;
}

export interface ServicesRiskManagementLogPagination {
  /**
   * @min 1
   * @example 1
   */
  current_page?: number;
  data?: ServicesRiskManagementLog[];
  defaultSort?: boolean;
  last_page?: number;
  per_page?: number;
  per_page_limit?: number;
  sortBy?: string;
  sortDesc?: boolean;
  sort_fields?: string[];
  total?: number;
}

/** @format int32 */
export enum ServicesRiskManagementLogType {
  RiskManagementLogTypeTradeLoss = 1,
  RiskManagementLogTypeTradeLeverage = 2,
  RiskManagementLogTypeDayLoss = 3,
  RiskManagementLogTypeTradeLossUSD = 4,
  RiskManagementLogTypeDayLossUSD = 5,
}

export interface ServicesRiskManagementPagination {
  /**
   * @min 1
   * @example 1
   */
  current_page?: number;
  data?: ServicesRiskManagement[];
  defaultSort?: boolean;
  last_page?: number;
  per_page?: number;
  per_page_limit?: number;
  sortBy?: string;
  sortDesc?: boolean;
  sort_fields?: string[];
  total?: number;
}

export interface ServicesSSEChatProgressEventCatalog {
  tool_result?: ServicesChatToolResultSSEPayload;
}

export interface ServicesSSEFeedNotificationEventCatalog {
  "admin-feed-notification-comment-added"?: ServicesFeedNotificationCommentSSEPayload;
  "admin-feed-notification-status-changed"?: ServicesFeedNotificationStatusChangedSSEPayload;
  "admin-feed-notification-thread-seen-changed"?: ServicesFeedNotificationThreadSeenChangedSSEPayload;
  "feed-notification-comment-added"?: ServicesFeedNotificationCommentSSEPayload;
  "feed-notification-created"?: ServicesFeedNotificationFeedItem;
  "feed-notification-removed"?: ServicesFeedNotificationRemovedSSEPayload;
  "feed-notification-status-changed"?: ServicesFeedNotificationStatusChangedSSEPayload;
  "feed-notification-thread-seen-changed"?: ServicesFeedNotificationThreadSeenChangedSSEPayload;
  "feed-notification-updated"?: ServicesFeedNotificationFeedItem;
  "league-points-updated"?: ServicesLeaguePointsUpdatedSSEPayload;
  "ui-prefs"?: ServicesUIPrefsSSEPayload;
}

export interface ServicesSSETradeEventCatalog {
  trade?: ServicesTradeSSEPayload;
  "trade-update"?: ServicesTradeSSEPayload;
  trades?: ServicesSSETradesRefreshPayload;
}

export type ServicesSSETradesRefreshPayload = object;

export interface ServicesSafeUser {
  avatar?: ServicesFile;
  id?: number;
  name?: string;
}

export interface ServicesShortUrl {
  counter?: number;
  id?: number;
  model?: ServicesShortUrlModelType;
  model_id?: number;
  shard_id?: number;
  url?: string;
}

export enum ServicesShortUrlModelType {
  ShortUrlModelTypeTrade = "Trade",
  ShortUrlModelTypeTradeGroup = "TradeGroup",
  ShortUrlModelTypeDashboard = "Dashboard",
  ShortUrlModelTypeDashboardLayout = "DashboardLayout",
}

export interface ServicesStripe {
  billing_cycle?: ServicesStripeBillingCycle;
  created_at?: string;
  id?: number;
  level?: ServicesMembership;
  stripe_id?: string;
  subscription_status?: ServicesStripeSubscriptionStatus;
  updated_at?: string;
  user_id?: number;
}

/** @format int32 */
export enum ServicesStripeBillingCycle {
  StripeBillingCycleMonthly = 1,
  StripeBillingCycleHalfYearly = 2,
  StripeBillingCycleYearly = 3,
}

export interface ServicesStripeRenewalCash {
  /** Applied is the open redemption; nil when there is none. */
  applied?: ServicesStripeRenewalCashApplied;
  /** Eligible is true when a new redemption can be made right now. */
  eligible?: boolean;
  /**
   * MaxApplicable is the most referral cash the next renewal can take: the
   * available balance capped at NextAmount, held back so the card is
   * charged either nothing or at least USD 0.50.
   */
  max_applicable?: string;
  /** NextAmount is the next renewal's amount due before referral cash. */
  next_amount?: string;
  /**
   * NextPaymentAt is when Stripe will charge the next renewal; nil when
   * there is no upcoming renewal.
   */
  next_payment_at?: string;
  /**
   * Reason says why not (one of the StripeRenewalReason* values); empty
   * when Eligible.
   */
  reason?: string;
}

export interface ServicesStripeRenewalCashApplied {
  amount?: string;
  created_at?: string;
  /**
   * Placed is true once Stripe drafted the renewal invoice and the credit
   * was put on it; cancelling then also removes it from the draft, and is
   * refused once the invoice is finalized.
   */
  placed?: boolean;
}

/** @format int32 */
export enum ServicesStripeSubscriptionStatus {
  StripeSubscriptionStatusDisabled = 0,
  StripeSubscriptionStatusActive = 1,
  StripeSubscriptionStatusPastDue = 2,
  StripeSubscriptionStatusCanceled = 3,
  StripeSubscriptionStatusUnpaid = 4,
}

export interface ServicesStudent {
  contact?: string;
  created_at?: string;
  email?: string;
  id?: number;
  mentor_group?: ServicesMentorGroup;
  mentor_group_id?: number;
  name?: string;
  status?: ServicesStudentStatus;
  sub_user_id?: number;
  updated_at?: string;
  user_id?: number;
}

/** @format int32 */
export enum ServicesStudentStatus {
  StudentStatusRequest = 0,
  StudentStatusAccepted = 1,
  StudentStatusRejected = 2,
}

export interface ServicesTag {
  /** @example "#ffffff" */
  color_bg?: string;
  /**
   * 1 - entry reason
   * 2 - exit reason
   * 3 - conclusion
   */
  column?: ServicesTagColumn;
  id?: number;
  /** @example 0 */
  is_group?: number;
  /** @example "catching knife" */
  name?: string;
  /** @example 98 */
  score?: number;
  tags?: ServicesTag[];
  /** @example 1 */
  user_id?: number;
}

export interface ServicesTagCategory {
  id?: ServicesTagColumn;
  key?: string;
  name?: string;
  order?: number;
  scope?: ServicesTagCategoryScope;
  user_id?: number;
}

/** @format int32 */
export enum ServicesTagCategoryScope {
  TagCategoryScopeTrade = 1,
  TagCategoryScopeNote = 2,
}

/** @format int32 */
export enum ServicesTagColumn {
  TagColumnAny = 0,
  TagCategoryCustomMin = 10,
  TagCategoryCustomMax = 127,
  TagColumnEntryReason = 1,
  TagColumnExitReason = 2,
  TagColumnConclusion = 3,
}

export interface ServicesTagFilterGroup {
  /** See TradeFilters.TagColumns for why the enum $ref is bypassed. */
  column?: number;
  ids?: number[];
  params?: string;
}

export interface ServicesTeam {
  created_at?: string;
  custom_from?: number;
  custom_to?: number;
  description?: string;
  id?: number;
  invite_code?: string;
  name?: string;
  required_show_pnl?: ServicesTeamRequiredShowPnl;
  status?: ServicesTeamStatus;
  updated_at?: string;
  user_id?: number;
}

export interface ServicesTeamAlertSSEPayload {
  alert: ServicesTeamviewAlert;
  team_id: number;
}

export interface ServicesTeamDrawingOpSSEPayload {
  epoch: number;
  ops: ServicesTeamviewDrawingOp[];
  producer_id: string;
  seq: number;
  symbol: string;
  team_id: number;
  user_id: number;
}

export interface ServicesTeamDrawingSSEPayload {
  persisted: Record<string, ServicesTeamviewProducerAck>;
  symbol: string;
  team_id: number;
  user_id: number;
  version: number;
}

export interface ServicesTeamMember {
  created_at?: string;
  custom_from?: number;
  custom_to?: number;
  id?: number;
  show_pnl?: ServicesTeamMemberShowPnl;
  status?: ServicesTeamMemberStatus;
  team_id?: number;
  updated_at?: string;
  user?: ServicesSafeUser;
  user_id?: number;
}

export enum ServicesTeamMemberShowPnl {
  ShowPnlDisabled = 1,
  ShowPnlEnabled = 2,
}

export enum ServicesTeamMemberStatus {
  TeamMemberStatusPending = 1,
  TeamMemberStatusActive = 2,
  TeamMemberStatusDeclined = 3,
  TeamMemberStatusRevoked = 4,
}

export interface ServicesTeamMembersSSEPayload {
  team_id: number;
}

export interface ServicesTeamPolicySSEPayload {
  share_rev: number;
  team_id: number;
  /** 0 (omitted) when none. */
  trade_id?: number;
  user_id: number;
}

export interface ServicesTeamRefreshSSEPayload {
  team_id: number;
  user_id: number;
}

export enum ServicesTeamRequiredShowPnl {
  TeamRequiredShowPnlNo = 1,
  TeamRequiredShowPnlYes = 2,
}

export interface ServicesTeamResyncSSEPayload {
  /** A team id, "me", or "*" (every team). */
  team_id: number;
}

export interface ServicesTeamShareModeSSEPayload {
  /** 0 the trades the member ticks, 1 all closed trades, 2 all trades. */
  mode: 0 | 1 | 2;
  share_rev: number;
  team_id: number;
}

export enum ServicesTeamStatus {
  TeamStatusPublic = 1,
  TeamStatusPrivate = 2,
  TeamStatusClosed = 3,
  TeamStatusBlocked = 4,
}

export interface ServicesTeamTopData {
  api_key_id?: number;
  email?: string;
  exchange_id?: ServicesExchangeID;
  name?: string;
  percent?: string;
  pnl?: string;
  qty?: string;
  user_id?: number;
  value?: string;
}

export enum ServicesTeamTopPeriod {
  TeamTopPeriodToday = "today",
  TeamTopPeriodYesterday = "yesterday",
  TeamTopPeriod7Days = "7days",
  TeamTopPeriod14Days = "14days",
  TeamTopPeriod30Days = "30days",
  TeamTopPeriodCustom = "custom",
}

export enum ServicesTeamTopType {
  TeamTopTypePnl = "pnl",
  TeamTopTypePercent = "percent",
  TeamTopTypeVolume = "volume",
}

export interface ServicesTeamTradeSSEPayload {
  kind: "opened" | "updated" | "closed" | "deleted" | "shared";
  /**
   * How the member's visible open trades in the team changed: -1, 0 or
   * +1 (teammates' frames; 0 on the member's own).
   */
  open_delta: number;
  /**
   * The member's share revision in the team the frame was built under
   * (teammates' frames; 0 on the member's own). Drop a frame older than
   * the revision you hold for that member.
   */
  share_rev: number;
  /** A team id, or "me". */
  team_id: number;
  /**
   * The trade as the viewer sees it. A deleted frame to a teammate
   * carries the trade's identity (key, id, user_id, rev) and close_time
   * only.
   */
  trade: ServicesTeamviewTrade;
  /**
   * The member's delivery sequence: on a teammate's frame the member's
   * visible sequence in the team (compare with the trades read's useq and
   * the member's open_trades_useq), on the member's own frames their
   * owner sequence.
   */
  useq: number;
}

export interface ServicesTeamWatchReadySSEPayload {
  tab_id: string;
  team_id: number;
}

export interface ServicesTeamWatchSSEPayload {
  /** Rev orders the member's lists: higher is newer. */
  rev: number;
  /** A team id, or "me". */
  team_id: number;
  user_id: number;
  /** Watches is the whole list, newest first; [] when none. */
  watches: ServicesTraderviewWatch[];
}

export interface ServicesTeamWithStatsAndMember {
  active_members_count?: number;
  created_at?: string;
  current_member?: ServicesTeamMember;
  custom_from?: number;
  custom_to?: number;
  description?: string;
  id?: number;
  invite_code?: string;
  name?: string;
  pending_members_count?: number;
  required_show_pnl?: ServicesTeamRequiredShowPnl;
  status?: ServicesTeamStatus;
  updated_at?: string;
  user_id?: number;
}

export interface ServicesTeamviewAlert {
  /** Unix ms. */
  created_at: number;
  exchange_ids: ServicesExchangeID[];
  id: number;
  /** "" when none. */
  note: string;
  notify: boolean;
  /**
   * A team_alert_seen row exists for the caller. Always false live; the
   * author's own alert has one from the start.
   */
  seen: boolean;
  symbol: string;
  team_id: number;
  /** The author's palette token in the team. */
  user_color: string;
  /** The author. */
  user_id: number;
  /**
   * The author's display name; an email-shaped name shows the masked
   * account email, never the email.
   */
  user_name: string;
}

export interface ServicesTeamviewAlertsUnseen {
  count: number;
}

export interface ServicesTeamviewDrawingChange {
  id: string;
  op: "upsert" | "delete";
  overlay?: ServicesTeamviewOverlay;
  version: number;
}

export interface ServicesTeamviewDrawingOp {
  id?: string;
  kind: "upsert" | "delete" | "preview" | "reset";
  overlay?: ServicesTeamviewOverlay;
}

export interface ServicesTeamviewFill {
  price: string;
  qty?: string;
  side: ServicesOrderSide;
  time: number;
}

export interface ServicesTeamviewInvite {
  /**
   * Palette tokens of up to four Active members, the owner first: the
   * faces the link shows, colours only (no names or photos).
   */
  member_colors: string[];
  members_count: number;
  /**
   * MySharedCount is how many of the caller's trades are ticked: a team on
   * Trades I tick shows them once the caller joins (the join hint).
   */
  my_shared_count: number;
  my_status: "none" | "pending" | "active" | "declined" | "revoked";
  owner_name: string;
  team_id: number;
  /** The team's image (a public path); absent: none. */
  team_image_url?: string;
  team_name: string;
}

export interface ServicesTeamviewLimitsResponse {
  mine: ServicesTeamviewMyLimits;
  plans: ServicesTeamviewPlanLimit[];
}

export interface ServicesTeamviewMember {
  avatar_url?: string;
  /** Palette token name. */
  color: string;
  is_owner: boolean;
  /** Unix ms the member's row was made (their first join). */
  joined_at: number;
  /** Unix ms of the member's newest trade open, 0 = none. */
  last_trade_at: number;
  /** Owner's view only. */
  masked_email?: string;
  name: string;
  /**
   * OpenTrades counts the member's trades open now, read from the TeamView
   * cache alone (no shard query); 0 while the member's cache is not built.
   * Active members only.
   */
  open_trades: number;
  /**
   * OpenTradesUseq is the member's useq read in the same atomic step as
   * open_trades: a team-trade with a higher useq is newer than the count,
   * one at or below it is already in it. 0 when open_trades is not known
   * (cache not built, or not an Active member).
   */
  open_trades_useq: number;
  /** Unix ms of the removal; a removed (declined) member in the owner's view only. */
  removed_at?: number;
  /** Unix ms of the member's current join request, 0 = none recorded. */
  requested_at: number;
  /**
   * ShareRev is the member's share revision in this team: it moves on
   * every cut of what the team sees of them (a mode switch, an untick, a
   * rewrite). Data of the member stamped with an older rev is stale.
   */
  share_rev: number;
  status: "active" | "pending" | "declined";
  user_id: number;
}

export interface ServicesTeamviewMemberDrawings {
  changes?: ServicesTeamviewDrawingChange[];
  full?: string;
  persisted: Record<string, ServicesTeamviewProducerAck>;
  user_id: number;
  version: number;
}

export enum ServicesTeamviewMemberStatus {
  TeamviewMemberStatusActive = "active",
  TeamviewMemberStatusPending = "pending",
  TeamviewMemberStatusDeclined = "declined",
}

export interface ServicesTeamviewMyLimits {
  /**
   * Plan is the plan whose limits apply: admin roles read as pro, no plan
   * as novice (Free).
   */
  plan: "novice" | "novice_plus" | "trader" | "pro";
  /** TeamsLimit is how many the plan allows; null = no limit. */
  teams_limit?: number | null;
  /**
   * TeamsOwned counts the TeamView teams the caller owns, as the create
   * limit counts them.
   */
  teams_owned: number;
}

export enum ServicesTeamviewMyStatus {
  TeamviewMyStatusNone = "none",
  TeamviewMyStatusPending = "pending",
  TeamviewMyStatusActive = "active",
  TeamviewMyStatusDeclined = "declined",
  TeamviewMyStatusRevoked = "revoked",
}

export interface ServicesTeamviewOverlay {
  /** Only on annotationText and simpleTag: the label. */
  extendData?: object;
  id: string;
  name: string;
  points?: ServicesTeamviewOverlayPoint[];
  styles?: object;
}

export interface ServicesTeamviewOverlayPoint {
  dataIndex?: number;
  timestamp?: number;
  value?: number;
}

export interface ServicesTeamviewOwnTradeExtras {
  /** Fees is the trade's commission. */
  fees: string;
  net_profit: string;
  qty: string;
  volume: string;
}

export interface ServicesTeamviewPlanLimit {
  /** Plan is the membership slug; novice is the Free plan. */
  plan: "novice" | "novice_plus" | "trader" | "pro";
  /** Seats is how many Active members one team holds, the owner included. */
  seats: number;
  /** Teams is how many TeamView teams one owner can own; null = no limit. */
  teams?: number | null;
}

export interface ServicesTeamviewProducerAck {
  epoch: number;
  seq: number;
}

export enum ServicesTeamviewRole {
  TeamviewRoleOwner = "owner",
  TeamviewRoleMember = "member",
}

export interface ServicesTeamviewSSEEventCatalog {
  "team-alert"?: ServicesTeamAlertSSEPayload;
  "team-drawing"?: ServicesTeamDrawingSSEPayload;
  "team-drawing-op"?: ServicesTeamDrawingOpSSEPayload;
  "team-members"?: ServicesTeamMembersSSEPayload;
  "team-policy"?: ServicesTeamPolicySSEPayload;
  "team-refresh"?: ServicesTeamRefreshSSEPayload;
  "team-resync"?: ServicesTeamResyncSSEPayload;
  /**
   * team-share-mode reaches the member's own sessions only, on the legacy
   * channel.
   */
  "team-share-mode"?: ServicesTeamShareModeSSEPayload;
  "team-trade"?: ServicesTeamTradeSSEPayload;
  "team-watch"?: ServicesTeamWatchSSEPayload;
  "team-watch-ready"?: ServicesTeamWatchReadySSEPayload;
  /** trade-share reaches the owner's sessions only, on the legacy channel. */
  "trade-share"?: ServicesTradeShareSSEPayload;
}

export interface ServicesTeamviewShareModeResult {
  /** 0 the trades the caller ticks, 1 all closed trades, 2 all trades. */
  mode: 0 | 1 | 2;
  share_rev: number;
  team_id: number;
}

export interface ServicesTeamviewTeam {
  id: number;
  /**
   * The team's image (a public path); absent: none, the client shows the
   * name's initials.
   */
  image_url?: string;
  /** Owner only, "" for members. */
  invite_code: string;
  /** Active members, the owner included. */
  members_count: number;
  /**
   * MyShareMode is which of the caller's own trades this team sees: 0 the
   * trades they tick, 1 all closed trades, 2 all trades.
   */
  my_share_mode: 0 | 1 | 2;
  /** MyShareRev is the revision of the caller's share mode in this team. */
  my_share_rev: number;
  name: string;
  owner_id: number;
  /**
   * OwnerName is the owner's display name (an email-shaped name shows the
   * masked account email); "" when the owner's account is gone.
   */
  owner_name: string;
  /**
   * OwnerPlan is the plan whose limits apply to the team (the owner's:
   * admin roles read as pro, no plan as novice, the Free plan).
   */
  owner_plan: "novice" | "novice_plus" | "trader" | "pro";
  /** Pending join requests; owner only, 0 for members. */
  pending_count: number;
  role: "owner" | "member";
  /** Active members the owner's plan allows, the owner included. */
  seats_limit: number;
}

export interface ServicesTeamviewTeamDetail {
  members: ServicesTeamviewMember[];
  team: ServicesTeamviewTeam;
  /**
   * ViewerGhost: the caller is an admin reading the team hidden and
   * read-only (teamview:view_any, not a member); the rest is the member
   * view. Always false for the owner and members.
   */
  viewer_ghost: boolean;
}

export interface ServicesTeamviewTrade {
  api_key_id: number;
  /** CloseTime is 0 while the trade is open. */
  close_time: number;
  /**
   * Coin is the trade's coin, TeamView's key across exchanges
   * (TeamviewCoin of exchange_id and symbol): HL ETHUSDC, Kraken futures
   * ETHUSD and Binance ETHUSDT are all ETH; ETHBTC stays ETHBTC. With Spot
   * it says which chart the trade belongs to (GET /exchanges/markets rows
   * carry the same coin).
   */
  coin: string;
  entry_price: string;
  /** ExchangeID is the key's own exchange id. */
  exchange_id: ServicesExchangeID;
  /** ExitPrice is the average exit price, 0 while open. */
  exit_price: string;
  /**
   * Fills are the trade's fills by time, its first and last 500: on the
   * rows of the coin and market type the trades read asked for (`coin`,
   * `spot`) and on every
   * team-trade of a trade that is not deleted; [] when it has none. Time,
   * price and side only, never a size. Absent from a team-trade sent by a
   * node of an older release (deploy window): keep the fills you have.
   */
  fills?: ServicesTeamviewTradeFill[];
  /**
   * FillsTrimmed: this row's fills were cut to fit the page's fills
   * budget (50,000): its first and last few only. The trade detail has
   * them all.
   */
  fills_trimmed?: boolean;
  id: number;
  /** IsInverse is true for a position sized in USD contracts. */
  is_inverse: boolean;
  /**
   * Key is "<user_id>:<id>": trade ids are shard-local, the pair is the
   * trade's identity.
   */
  key: string;
  /** Leverage is 0 for a viewer on the novice plan, as on the trades list. */
  leverage: string;
  /** NetProfit is the stored net profit; on the caller's own rows only. */
  net_profit?: string;
  /**
   * Note is the trade's team note: on the caller's own rows, and on a
   * teammate's row the team sees; absent when empty.
   */
  note?: string;
  open_time: number;
  percent: string;
  /**
   * RealExchangeID is the exchange the key trades on, the one to open a
   * market on.
   */
  real_exchange_id: ServicesExchangeID;
  /**
   * RealizedAvgExit is the average price of the exits so far while open; 0
   * when none, and 0 once closed (see ExitPrice).
   */
  realized_avg_exit: string;
  /**
   * RemainingFraction is the part of the position still open, 0..1; 0 once
   * closed.
   */
  remaining_fraction: string;
  /**
   * Rev is the trade's database revision (trades.tv_rev): a higher rev is
   * newer.
   */
  rev: number;
  /**
   * ShareUpdatedRev is the revision of the trade's tick and note (0: never
   * set); on the caller's own rows only. Keep the tick and note of the
   * highest revision seen.
   */
  share_updated_rev?: number;
  /** Shared is the trade's team tick; on the caller's own rows only. */
  shared?: boolean;
  side: ServicesTradeSide;
  /**
   * Spot is true for a trade on a spot venue (Kraken spot margin
   * included), false for perps and futures.
   */
  spot: boolean;
  symbol: string;
  user_id: number;
}

export interface ServicesTeamviewTradeDetail {
  /** Fills are the trade's fills by time (funding rows left out). */
  fills: ServicesTeamviewFill[];
  /** Own is set on the caller's own trade only. */
  own?: ServicesTeamviewOwnTradeExtras;
  /**
   * ShareRev is the trade owner's share revision in the team, as read with
   * the trade (0 for the solo view): data of the member stamped with an
   * older revision is stale.
   */
  share_rev: number;
  trade: ServicesTeamviewTrade;
  /**
   * TradeExtra is the trade's stored screener values, as on the trades list:
   * premium values are 0 for a viewer on the novice plan; omitted when none.
   */
  trade_extra?: ServicesTradeExtra;
}

export enum ServicesTeamviewTradeEventKind {
  TeamviewTradeOpened = "opened",
  TeamviewTradeUpdated = "updated",
  TeamviewTradeClosed = "closed",
  TeamviewTradeDeleted = "deleted",
  TeamviewTradeShared = "shared",
}

export interface ServicesTeamviewTradeFill {
  price: string;
  side: "BUY" | "SELL";
  /** Time is the fill time (unix ms). */
  time: number;
}

export interface ServicesTeamviewTradeShare {
  note: string;
  shared: boolean;
  trade_id: number;
  updated_rev: number;
}

export interface ServicesTeamviewTradesResponse {
  /** Cursor asks the next page of the same selection; absent on the last. */
  cursor?: string;
  /**
   * Members are the Active members the rows belong to (the one asked for
   * with user_id; solo: the caller).
   */
  members: ServicesTeamviewMember[];
  /** Trades are ordered by (open_time, user_id, id). */
  trades: ServicesTeamviewTrade[];
  /**
   * Truncated is true when more than TeamviewTradesMaxRows trades matched:
   * the selection is the ones nearest the window centre. The same on every
   * page.
   */
  truncated: boolean;
  /**
   * Useq is each member's delivery watermark (by user id), read before the
   * first page; the same on every page.
   */
  useq: Record<string, number>;
}

export interface ServicesTeamviewWatchLease {
  /** Unix ms the watch expires without a heartbeat; 0 when it watches nothing. */
  expires_at: number;
  tab_id: string;
  /** A team id, "me", or null when the tab watches nothing. */
  team_id?: number;
}

export interface ServicesTelegramConnect {
  api_keys?: number[];
  close_template_id?: number;
  close_trade_notify?: boolean;
  close_trade_preview?: boolean;
  created_at?: string;
  execute_template_id?: number;
  execute_trade_notify?: boolean;
  execute_trade_preview?: boolean;
  hash?: string;
  id?: number;
  language?: ServicesLocale;
  name?: string;
  new_trade_notify?: boolean;
  new_trade_preview?: boolean;
  /** Templates (Using pointers to handle NULLs from DB) */
  open_template_id?: number;
  privacy_mode?: boolean;
  provider?: ServicesBaseConnectionProvider;
  risk_notification?: boolean;
  /**
   * Connection status
   * 1 - new
   * 2 - connected
   */
  status?: ServicesConnectionStatus;
  updated_at?: string;
  user_id?: number;
  username?: string;
}

export interface ServicesTickerFilters {
  /** Dated marks a dated (delivery/quarterly) future, not a perpetual. */
  Dated?: boolean;
  /**
   * Inactive marks a market that cannot trade at all (pre-launch,
   * delisted, settling, closed). A missing status is not Inactive.
   */
  Inactive?: boolean;
  /**
   * NonCrypto marks a market whose underlying is not crypto: a stock,
   * ETF, commodity, forex pair or prediction outcome.
   */
  NonCrypto?: boolean;
  baseCurrency?: string;
  decimalsMax?: number;
  /**
   * DisplayName is set for HIP-4 prediction-market coins (#N).
   * Format: "<questionName>: <outcomeName> (<sideName>)".
   * Empty for regular perp and HIP-3 symbols.
   */
  display_name?: string;
  /**
   * InstrumentID is the exchange's own current identifier for this symbol
   * (e.g. OKX "BTC-USD_UM_XPERP-310404"). The symbol is deliberately
   * stable while the instrument behind it is not — the X-Perp expiry rolls
   * and differs per base — so anything addressing the exchange directly,
   * notably the browser's price websocket, must use this instead of
   * rebuilding an instId from the symbol. Empty when symbol == instrument.
   */
  instrumentID?: string;
  /**
   * InverseCtVal is the USD notional per contract for this symbol's
   * coin-margined inverse instrument (e.g. OKX BTC-USD-SWAP), used
   * together with a fill's price to size inverse contracts in base
   * units. Zero when the symbol has no inverse instrument.
   */
  inverseCtVal?: string;
  maxPrice?: string;
  maxQty?: string;
  minPrice?: string;
  minQty?: string;
  multiplier?: string;
  qtyStep?: string;
  quoteCurrency?: string;
  symbol?: string;
  tickSize?: string;
}

export interface ServicesTickerFiltersLean {
  DecimalsMax?: number;
  /** InstrumentID is omitted when empty, i.e. when symbol == instrument. */
  InstrumentID?: string;
  TickSize?: string;
}

export type ServicesTickersInfo = Record<string, ServicesTickerFilters>;

export interface ServicesTop {
  change?: number;
  created_at?: string;
  id?: number;
  league?: ServicesTopLeague;
  position?: number;
  public_profile?: ServicesPublicProfile;
  type?: ServicesTopType;
  updated_at?: string;
  user?: ServicesSafeUser;
  user_id?: number;
  value?: string;
  value_pnl?: string;
  wins?: ServicesTopUserWin[];
}

export interface ServicesTopCoinDetail {
  change_pct?: number;
  exchange_id?: ServicesExchangeID;
  last_price?: number;
  sparkline?: number[];
  symbol?: string;
}

/** @format int32 */
export enum ServicesTopLeague {
  TopLeagueMoon = 1,
  TopLeagueStar = 2,
  TopLeagueInterstellar = 3,
  TopLeagueGalaxy = 4,
  TopLeagueSpacePirates = 5,
  TopLeagueSpaceDroids = 6,
  TopLeagueDefault = 7,
  TopLeaguePRO = 8,
}

/** @format int32 */
export enum ServicesTopType {
  TopTypeDay = 1,
  TopTypeMonth = 2,
}

export interface ServicesTopUserWin {
  count?: number;
  league?: ServicesTopLeague;
  position?: number;
  type?: ServicesTopType;
}

export interface ServicesTopWinner {
  created_at?: string;
  date?: string;
  id?: number;
  league?: ServicesTopLeague;
  position?: number;
  profile_url?: string;
  result_pnl?: string;
  result_roi?: string;
  type?: ServicesTopType;
  updated_at?: string;
  user?: ServicesSafeUser;
  user_id?: number;
  wins?: ServicesTopUserWin[];
}

export interface ServicesTrade {
  /**
   * AddedToLoser: a growing leg after the first was put on while the
   * position's equity (realized + open PnL at the leg's VWAP) was negative.
   */
  added_to_loser?: boolean;
  api_key_id?: number;
  archive?: number;
  avg_price_entry?: string;
  avg_price_exit?: string;
  category_id?: number;
  category_name?: string;
  close_time?: number;
  closed_value?: string;
  commission?: string;
  commission_asset?: string;
  conclusion?: string;
  created_at?: string;
  description?: string;
  /**
   * DipBeforePeakPct is how deep the trade went under water before it made
   * its best open-equity point: |lowest equity observed strictly before the
   * MFE was set| / mfe_usd × 100. 0 = the peak came without a prior dip;
   * above 100 = the dip was bigger than the peak (a loser that recovered a
   * little). NULL when mfe_usd is 0 or the path is not computable.
   */
  dip_before_peak_pct?: string;
  /**
   * DisplayName is a human-readable label for HIP-4 prediction-market trades.
   * Format: "<questionName>: <outcomeName> (<sideName>)" (e.g. "2026 World Cup Champion: Algeria (Yes)").
   * Empty for regular perp and HIP-3 trades — frontend falls back to Symbol.
   */
  display_name?: string;
  duration?: number;
  /**
   * EntryLegs / ExitLegs count the fill legs that grew / reduced the
   * position. A leg is a run of same-side fills close in time and price
   * (trade_metrics_legs.go), so a 40-fill market order is one leg and a
   * three-rung take-profit ladder is three.
   */
  entry_legs?: number;
  /** volume - closed_value: virtual DB column, never set by Recalculate */
  entry_value?: string;
  exchange_id?: ServicesExchangeID;
  exit_legs?: number;
  exit_reason?: string;
  exit_type?: ServicesExitType;
  funding?: string;
  id?: number;
  images?: ServicesFile[];
  initial_risk_usd?: string;
  initial_stop_at?: number;
  initial_stop_price?: string;
  initial_stop_source?: ServicesInitialStopSource;
  initial_tp_price?: string;
  leverage?: string;
  /** MaePctBalance is |mae_usd| as a percentage of the balance at open. */
  mae_pct_balance?: string;
  mae_time?: number;
  mae_usd?: string;
  max_loose_percent?: string;
  max_win_percent?: string;
  mentor_note?: number;
  mentor_notes?: ServicesMentorNote[];
  metrics_version?: number;
  mfe_time?: number;
  mfe_usd?: string;
  multiplier?: ServicesTradeMultiplier;
  net_profit?: string;
  open_qty?: string;
  open_time?: number;
  /** SubAccount       string          `json:"sub_account"` */
  orders?: ServicesOrder[];
  peak_qty?: string;
  /**
   * PeakQtyUsd is the cost basis of the largest position held at once:
   * max over the fill replay of open_qty × avg_entry. NULL where the fill
   * units are not USD (inverse-sized, alt-coin quote).
   */
  peak_qty_usd?: string;
  percent?: string;
  process?: ServicesTradeProcess;
  profit_deposit?: string;
  qty?: string;
  realized_pnl?: string;
  risk_management_log?: ServicesRiskManagementLog[];
  short_url?: ServicesShortUrl;
  side?: ServicesTradeSide;
  symbol?: string;
  t_t_tools_data?: string;
  t_t_tools_data_close?: string;
  tags?: ServicesTag[];
  team_note?: string;
  team_share_rev?: number;
  /**
   * TeamShared, TeamShareRev and TeamNote are the trade's TeamView share
   * row: the team tick (shown to every team of the owner on "Trades I
   * tick"), the row's updated_rev and the team note. Set only on the
   * owner's own journal list (GET /trades; one trade: GET /trades?id=);
   * a trade without a row reads false, 0 and "". The owner's trade SSE event of a new trade carries them too
   * (TeamShareLoaded). Absent everywhere else, trade-update included
   * (trade-share carries the changes live, with the same rev).
   */
  team_shared?: boolean;
  trade_extra?: ServicesTradeExtra;
  updated_at?: string;
  user_id?: number;
  video_link?: string;
  volume?: string;
}

export interface ServicesTradeChartResponse {
  data?: ServicesKline[];
  drawings?: string;
  interval?: string;
  symbol?: string;
  time_module?: number;
  time_padding?: number;
}

export interface ServicesTradeCountByWeek {
  api_key_id?: number;
  avg_commission?: string;
  avg_loss?: string;
  avg_loss_mae?: string;
  avg_percent?: string;
  avg_win?: string;
  avg_win_mae?: string;
  commission?: string;
  count?: number;
  dateValue?: string;
  duration?: string;
  duration_loss?: string;
  duration_win?: string;
  first_trade?: string;
  from?: string;
  funding?: string;
  leverage?: string;
  long_count?: number;
  max_leverage?: string;
  min_leverage?: string;
  net_profit?: string;
  /**
   * Note is the (newest) UserNote whose date_from/date_to overlap this
   * week bucket. Single pointer — last-write-wins when multiple user
   * notes overlap. Populated by analyzerNoteService.FillWeekList.
   */
  note?: ServicesUserNote;
  /**
   * PeakQtyUsd is Σ peak position size ($) over the listed trades, for the
   * trades table footer. Only calculateSummary fills it (never a SQL
   * aggregate: gorm:"-"); nil when no trade carries the value (inverse /
   * alt-coin pairs). Every tier gets it.
   */
  peak_qty_usd?: string;
  percent?: string;
  profit_deposit?: string;
  realized_pnl?: string;
  symbol?: string;
  to?: string;
  total_loss?: string;
  total_win?: string;
  volume?: string;
  week?: number;
  week_day?: number;
  win_count?: number;
}

export enum ServicesTradeDurationType {
  TradeDurationTypeToday = "today",
  TradeDurationTypeYesterday = "yesterday",
  TradeDurationTypePast1W = "past1w",
  TradeDurationTypePast1M = "past1m",
  TradeDurationTypePast1Y = "past1y",
  TradeDurationType1W = "1w",
  TradeDurationType1M = "1m",
  TradeDurationType7D = "7d",
  TradeDurationType14D = "14d",
  TradeDurationType30D = "30d",
  TradeDurationType60D = "60d",
  TradeDurationType90D = "90d",
  TradeDurationType180D = "180d",
  TradeDurationType365D = "365d",
  TradeDurationTypeYTD = "ytd",
}

export interface ServicesTradeExtra {
  avgTrades15m6h?: number;
  avgTrades1h24h?: number;
  avgTrades1m30m?: number;
  avgTrades30m12h?: number;
  avgTrades5m2h?: number;
  avgVolume15m6h?: number;
  avgVolume1h24h?: number;
  avgVolume1m30m?: number;
  avgVolume30m12h?: number;
  avgVolume5m2h?: number;
  btcCorr1m50?: number;
  btcCorr5m20?: number;
  fundingRate?: number;
  natr1m30?: number;
  /** available for all users */
  natr5m14?: number;
  priceRange12h?: number;
  priceRange15m?: number;
  priceRange1h?: number;
  priceRange1m?: number;
  /** available for all users */
  priceRange24h?: number;
  priceRange2h?: number;
  priceRange30m?: number;
  priceRange4h?: number;
  /** available for all users */
  priceRange5m?: number;
  priceRange6h?: number;
  trades12h?: number;
  trades15m?: number;
  trades1h?: number;
  trades1m?: number;
  /** available for all users */
  trades24h?: number;
  trades2h?: number;
  trades30m?: number;
  trades4h?: number;
  trades5m?: number;
  trades6h?: number;
  tradesSpike15m6h?: number;
  tradesSpike1h24h?: number;
  tradesSpike1m30m?: number;
  tradesSpike30m12h?: number;
  tradesSpike5m2h?: number;
  volume12h?: number;
  volume15m?: number;
  volume1h?: number;
  volume1m?: number;
  /** available for all users */
  volume24h?: number;
  volume2h?: number;
  volume30m?: number;
  volume4h?: number;
  volume5m?: number;
  volume6h?: number;
  volumeSpike15m6h?: number;
  volumeSpike1h24h?: number;
  volumeSpike1m30m?: number;
  volumeSpike30m12h?: number;
  volumeSpike5m2h?: number;
}

export enum ServicesTradeExtraInfoFilter {
  TradeExtraInfoFilterEntryReasonsEmpty = "tags:empty",
  TradeExtraInfoFilterEntryReasonsNotEmpty = "tags:not-empty",
  TradeExtraInfoFilterConclusionEmpty = "conclusion:empty",
  TradeExtraInfoFilterConclusionNotEmpty = "conclusion:not-empty",
  TradeExtraInfoFilterDescEmpty = "desc:empty",
  TradeExtraInfoFilterDescNotEmpty = "desc:not-empty",
  TradeExtraInfoFilterMentorNoteEmpty = "mentor_note:empty",
  TradeExtraInfoFilterMentorNoteNotEmpty = "mentor_note:not-empty",
}

export interface ServicesTradeFilters {
  addedToLoser?: string;
  api_key_id?: number[];
  api_key_id_params?: string;
  avgTrades15m6h?: string;
  avgTrades1h24h?: string;
  avgTrades1m30m?: string;
  avgTrades30m12h?: string;
  avgTrades5m2h?: string;
  avgVolume15m6h?: string;
  avgVolume1h24h?: string;
  avgVolume1m30m?: string;
  avgVolume30m12h?: string;
  avgVolume5m2h?: string;
  btcCorr1m50?: string;
  btcCorr5m20?: string;
  category?: number[];
  category_params?: string;
  closeBetween?: string;
  daysOfWeek?: number[];
  daysOfWeek_params?: string;
  dipBeforePeakBetween?: string;
  durationBetween?: string;
  durationType?: ServicesTradeDurationType;
  entryLegsBetween?: string;
  entryValueBetween?: string;
  exitLegsBetween?: string;
  /**
   * Trade-metric filters (TradeMetrics columns plus entry_value). Paid:
   * DisablePremiumFilters drops them for the free tiers, whose metric
   * values are blanked. Ranges are "min,max" (either side may be empty, a
   * "not:" prefix inverts); exitType takes ExitType codes, exitType_params
   * "not:" excludes them; addedToLoser is "1" / "0" ("true" / "false" too)
   * or "" (any).
   */
  exitType?: number[];
  exitType_params?: string;
  exit_tags?: number[];
  exit_tags_params?: string;
  extraInfo?: ServicesTradeExtraInfoFilter;
  fundingRate?: string;
  groupBy?: ServicesTradeGroupBy;
  headers?: string[];
  hours_of_day?: number[];
  hours_of_day_params?: string;
  id?: number;
  ids?: number[];
  ids_params?: string;
  leverageBetween?: string;
  maeBetween?: string;
  maePctBalanceBetween?: string;
  maeUsdBetween?: string;
  mfeBetween?: string;
  mfeUsdBetween?: string;
  multiplier?: string;
  natr1m30?: string;
  natr5m14?: string;
  openBetween?: string;
  orders_extended?: boolean;
  peakUsdBetween?: string;
  percentBetween?: string;
  priceRange12h?: string;
  priceRange15m?: string;
  priceRange1h?: string;
  priceRange1m?: string;
  priceRange24h?: string;
  priceRange2h?: string;
  priceRange30m?: string;
  priceRange4h?: string;
  priceRange5m?: string;
  priceRange6h?: string;
  profitBetween?: string;
  profitDepositBetween?: string;
  /**
   * Side-aware range "<key>:min,max" on a directional metric (priceRange*,
   * fundingRate) in display units, signed by the trade's side. Either bound
   * may be empty. An invalid value is ignored.
   */
  screenerAlignedBetween?: string;
  /**
   * Market Conditions (screener_split, see screener_metrics.go).
   * Does not filter trades; picks the metric the Market Conditions widget
   * groups by.
   */
  screener_metric?: string;
  side?: string;
  state?: ServicesTradeState;
  symbol?: string[];
  symbol_params?: string;
  /**
   * swaggertype pins this to a plain integer array. Without it swag emits
   * a $ref to services.TagColumn, whose "enum" is [10,127,1,2,3] — that is
   * the two CUSTOM-RANGE BOUNDS (TagCategoryCustomMin/Max) plus the three
   * built-ins, not a member list. Generated clients turned that into a
   * closed union, so no real custom tag-category id (any value in 10..127)
   * was assignable and "… by tag" widgets could not be given a category.
   */
  tag_columns?: number[];
  tag_groups?: ServicesTagFilterGroup[];
  tag_ids?: number[];
  tag_params?: string;
  tags?: number[];
  tags_params?: string;
  trade_time?: "open_time" | "close_time";
  trades12h?: string;
  trades15m?: string;
  trades1h?: string;
  trades1m?: string;
  trades24h?: string;
  trades2h?: string;
  trades30m?: string;
  trades4h?: string;
  trades5m?: string;
  trades6h?: string;
  tradesSpike15m6h?: string;
  tradesSpike1h24h?: string;
  tradesSpike1m30m?: string;
  tradesSpike30m12h?: string;
  tradesSpike5m2h?: string;
  user_id?: number;
  volume12h?: string;
  volume15m?: string;
  volume1h?: string;
  volume1m?: string;
  volume24h?: string;
  volume2h?: string;
  volume30m?: string;
  volume4h?: string;
  volume5m?: string;
  volume6h?: string;
  volumeBetween?: string;
  volumeFrom?: number;
  volumeSpike15m6h?: string;
  volumeSpike1h24h?: string;
  volumeSpike1m30m?: string;
  volumeSpike30m12h?: string;
  volumeSpike5m2h?: string;
  volumeTo?: number;
  widget_mode?: boolean;
}

export enum ServicesTradeGroupBy {
  TradeGroupByMinute = "minute",
  TradeGroupByHour = "hour",
  TradeGroupByMonth = "month",
  TradeGroupByDate = "date",
  TradeGroupByWeek = "week",
}

export enum ServicesTradeMultiplier {
  TradeMultiplier1 = 0,
  TradeMultiplier1000 = 1,
  TradeMultiplier10000 = 2,
  TradeMultiplier100000 = 3,
  TradeMultiplier1000000 = 4,
}

export enum ServicesTradeProcess {
  TradeUnprocessed = 0,
  TradePartiallyProcessed = 1,
  TradeProcessFailed = 2,
  TradeProcessCompleted = 3,
}

export interface ServicesTradeSSEPayload {
  /**
   * AddedToLoser: a growing leg after the first was put on while the
   * position's equity (realized + open PnL at the leg's VWAP) was negative.
   */
  added_to_loser?: boolean;
  api_key_id?: number;
  archive?: number;
  avg_price_entry?: string;
  avg_price_exit?: string;
  category_id?: number;
  category_name?: string;
  close_time?: number;
  closed_value?: string;
  commission?: string;
  commission_asset?: string;
  conclusion?: string;
  created_at?: string;
  description?: string;
  /**
   * DipBeforePeakPct is how deep the trade went under water before it made
   * its best open-equity point: |lowest equity observed strictly before the
   * MFE was set| / mfe_usd × 100. 0 = the peak came without a prior dip;
   * above 100 = the dip was bigger than the peak (a loser that recovered a
   * little). NULL when mfe_usd is 0 or the path is not computable.
   */
  dip_before_peak_pct?: string;
  /**
   * DisplayName is a human-readable label for HIP-4 prediction-market trades.
   * Format: "<questionName>: <outcomeName> (<sideName>)" (e.g. "2026 World Cup Champion: Algeria (Yes)").
   * Empty for regular perp and HIP-3 trades — frontend falls back to Symbol.
   */
  display_name?: string;
  duration?: number;
  /**
   * EntryLegs / ExitLegs count the fill legs that grew / reduced the
   * position. A leg is a run of same-side fills close in time and price
   * (trade_metrics_legs.go), so a 40-fill market order is one leg and a
   * three-rung take-profit ladder is three.
   */
  entry_legs?: number;
  /** volume - closed_value: virtual DB column, never set by Recalculate */
  entry_value?: string;
  exchange_id?: ServicesExchangeID;
  exit_legs?: number;
  exit_reason?: string;
  exit_type?: ServicesExitType;
  funding?: string;
  id?: number;
  images?: ServicesFile[];
  initial_risk_usd?: string;
  initial_stop_at?: number;
  initial_stop_price?: string;
  initial_stop_source?: ServicesInitialStopSource;
  initial_tp_price?: string;
  leverage?: string;
  /** MaePctBalance is |mae_usd| as a percentage of the balance at open. */
  mae_pct_balance?: string;
  mae_time?: number;
  mae_usd?: string;
  max_loose_percent?: string;
  max_win_percent?: string;
  mentor_note?: number;
  mentor_notes?: ServicesMentorNote[];
  metrics_version?: number;
  mfe_time?: number;
  mfe_usd?: string;
  multiplier?: ServicesTradeMultiplier;
  net_profit?: string;
  open_qty?: string;
  open_time?: number;
  /** SubAccount       string          `json:"sub_account"` */
  orders?: ServicesOrder[];
  /** OrdersTotal is the trade's order count, sent only when orders is absent. */
  orders_total?: number;
  peak_qty?: string;
  /**
   * PeakQtyUsd is the cost basis of the largest position held at once:
   * max over the fill replay of open_qty × avg_entry. NULL where the fill
   * units are not USD (inverse-sized, alt-coin quote).
   */
  peak_qty_usd?: string;
  percent?: string;
  process?: ServicesTradeProcess;
  profit_deposit?: string;
  qty?: string;
  realized_pnl?: string;
  risk_management_log?: ServicesRiskManagementLog[];
  short_url?: ServicesShortUrl;
  side?: ServicesTradeSide;
  symbol?: string;
  t_t_tools_data?: string;
  t_t_tools_data_close?: string;
  tags?: ServicesTag[];
  team_note?: string;
  team_share_rev?: number;
  /**
   * TeamShared, TeamShareRev and TeamNote are the trade's TeamView share
   * row: the team tick (shown to every team of the owner on "Trades I
   * tick"), the row's updated_rev and the team note. Set only on the
   * owner's own journal list (GET /trades; one trade: GET /trades?id=);
   * a trade without a row reads false, 0 and "". The owner's trade SSE event of a new trade carries them too
   * (TeamShareLoaded). Absent everywhere else, trade-update included
   * (trade-share carries the changes live, with the same rev).
   */
  team_shared?: boolean;
  trade_extra?: ServicesTradeExtra;
  updated_at?: string;
  user_id?: number;
  video_link?: string;
  volume?: string;
}

export interface ServicesTradeShareSSEPayload {
  note: string;
  shared: boolean;
  trade_id: number;
  updated_rev: number;
}

export enum ServicesTradeSide {
  TradeLong = "LONG",
  TradeShort = "SHORT",
  TradeBoth = "BOTH",
}

export enum ServicesTradeState {
  TradeStateOpen = 1,
  TradeStateClosed = 2,
}

export interface ServicesTradeSummary {
  api_key_id?: number;
  avg_commission?: string;
  avg_loss?: string;
  avg_loss_mae?: string;
  avg_percent?: string;
  avg_win?: string;
  avg_win_mae?: string;
  commission?: string;
  count?: number;
  dateValue?: string;
  duration?: string;
  duration_loss?: string;
  duration_win?: string;
  first_trade?: string;
  funding?: string;
  leverage?: string;
  long_count?: number;
  max_leverage?: string;
  min_leverage?: string;
  net_profit?: string;
  /**
   * PeakQtyUsd is Σ peak position size ($) over the listed trades, for the
   * trades table footer. Only calculateSummary fills it (never a SQL
   * aggregate: gorm:"-"); nil when no trade carries the value (inverse /
   * alt-coin pairs). Every tier gets it.
   */
  peak_qty_usd?: string;
  percent?: string;
  profit_deposit?: string;
  realized_pnl?: string;
  symbol?: string;
  total_loss?: string;
  total_win?: string;
  volume?: string;
  week_day?: number;
  win_count?: number;
}

export enum ServicesTradeTimeColumn {
  TradeOpenTime = "open_time",
  TradeCloseTime = "close_time",
}

export interface ServicesTraderviewWatch {
  /**
   * Coin and Spot are the watch's identity, as trades and markets carry
   * them (TeamviewCoin, TeamviewSpot).
   */
  coin: string;
  /**
   * CreatedAt is when it was watched (unix ms); watching it again
   * refreshes it.
   */
  created_at: number;
  /**
   * ExchangeID and Symbol are the market the coin was watched from: the
   * one the chart opens.
   */
  exchange_id: ServicesExchangeID;
  spot: boolean;
  symbol: string;
}

export interface ServicesTraderviewWatchList {
  /**
   * Rev counts the user's watch changes: a list with a higher rev is
   * newer; 0 = never changed.
   */
  rev: number;
  user_id: number;
  /** Watches, newest first; [] when none. */
  watches: ServicesTraderviewWatch[];
}

export interface ServicesTradesListPagination {
  /**
   * @min 1
   * @example 1
   */
  current_page?: number;
  data?: ServicesTrade[];
  defaultSort?: boolean;
  last_page?: number;
  per_page?: number;
  per_page_limit?: number;
  sortBy?: string;
  sortDesc?: boolean;
  sort_fields?: string[];
  total?: number;
  total_sum?: ServicesTradeSummary;
}

export interface ServicesTransaction {
  address?: string;
  amount?: string;
  amount_to_paid?: string;
  coin?: string;
  created_at?: string;
  gateway_info?: string;
  id?: number;
  level?: ServicesMembership;
  months?: number;
  /**
   * Network is the machine-readable network slug this payment must be sent
   * on, e.g. "erc20". Empty for card and legacy sources.
   *
   * Computed from the crypto-gateway registry on read, never stored
   * (`gorm:"-"`: no column, no migration). It rides on the transaction so
   * a pending payment is self-describing — the "send only <coin> on
   * <network>" warning must not depend on a second request to the gateway
   * catalog, which can fail, or stop listing a rail that was disabled
   * after the transaction was created, while the deposit address is still
   * on screen.
   */
  network?: string;
  /**
   * NetworkLabel is the human-readable network this payment must be sent
   * on, e.g. "Ethereum (ERC-20)". Same provenance and rules as Network:
   * computed, not persisted, and empty when the source has no registry row
   * rather than an invented label.
   */
  network_label?: string;
  payed?: string;
  source?: ServicesTransactionSource;
  status?: ServicesTransactionStatus;
  updated_at?: string;
  user_id?: number;
  valid_until?: number;
}

export interface ServicesTransactionQuote {
  /**
   * AvailableReferralCash is the user's spendable referral-cash balance,
   * reported whenever the cash-referral program is enabled (0 otherwise) so
   * the UI can show it regardless of whether it was applied.
   */
  available_referral_cash?: string;
  base_amount?: string;
  billing_months?: number;
  contributions?: ServicesTransactionProrationContribution[];
  current_level?: ServicesMembership;
  current_valid_to?: number;
  fee_amount?: string;
  final_amount?: string;
  forfeited_amount?: string;
  gateway?: ServicesTransactionSource;
  gateway_supported?: boolean;
  is_downgrade_blocked?: boolean;
  is_upgrade?: boolean;
  level?: ServicesMembership;
  lines?: ServicesTransactionQuoteLine[];
  months?: number;
  quote_type?: ServicesTransactionQuoteType;
  /**
   * ReferralCashApplied is the amount of referral cash actually credited
   * against FinalAmount on this quote (0 unless ApplyReferralCash was set
   * and eligible).
   */
  referral_cash_applied?: string;
  /**
   * ReferralCashEligible tells the UI whether referral cash CAN be spent on
   * this quote at all: the cash-referral program is enabled, cash->membership
   * conversion is allowed by config, and the selected gateway supports the
   * settle-time debit (every crypto gateway; Stripe on a first card checkout
   * only — a live Stripe subscriber redeems on the renewal). Independent of whether
   * the user opted in (ApplyReferralCash) and of the balance being > 0, so a
   * user with a positive AvailableReferralCash and eligible=false can be told
   * the balance exists but this payment method cannot spend it, instead of
   * being shown an opt-in control that would silently do nothing.
   */
  referral_cash_eligible?: boolean;
  subtotal_amount?: string;
  total_discount_amount?: string;
  unused_balance_amount?: string;
  zero_due?: boolean;
}

export interface ServicesTransactionQuoteLine {
  amount?: string;
  code?: string;
  label?: string;
  percent?: string;
  type?: ServicesTransactionQuoteLineType;
}

export enum ServicesTransactionQuoteLineType {
  TransactionQuoteLineTypeBase = "base",
  TransactionQuoteLineTypeDiscount = "discount",
  TransactionQuoteLineTypeCredit = "credit",
  TransactionQuoteLineTypeFee = "fee",
  TransactionQuoteLineTypeTotal = "total",
}

export enum ServicesTransactionQuoteType {
  TransactionQuoteTypePurchase = "purchase",
  TransactionQuoteTypeUpgrade = "upgrade",
}

export enum ServicesTransactionSource {
  TransactionSourceUsdtTrc20 = "usdt_trc20",
  TransactionSourceUsdtErc20 = "usdt_erc20",
  TransactionSourceUsdcErc20 = "usdc_erc20",
  TransactionSourceBUsdBep20 = "busd_bep20",
  TransactionSourceUsdtBep20 = "usdt_bep20",
  TransactionSourceTmm = "tmm",
  TransactionSourceReferral = "referral",
  TransactionSourceStripe = "stripe",
  TransactionSourceWLC = "wlc",
  TransactionSourceTiger = "tiger",
  TransactionSourceBUsdtTrc20 = "b_usdt_trc20",
  TransactionSourceBUsdtErc20 = "b_usdt_erc20",
  TransactionSourceBBUsdBep20 = "b_busd_bep20",
  TransactionSourceScDash = "sc_dash",
  TransactionSourceScBtc = "sc_btc",
  TransactionSourceScNem = "sc_nem",
  TransactionSourceCcard = "ccard",
  TransactionSourcePaypal = "paypal",
  TransactionSourceCICapital = "CICapital",
}

export enum ServicesTransactionStatus {
  TransactionStatusGift = "gift",
  TransactionStatusTrial = "trial",
  TransactionStatusExpired = "expired",
  TransactionStatusPaid = "paid",
  TransactionStatusError = "error",
  TransactionStatusCanceled = "canceled",
  TransactionStatusRefund = "refund",
  TransactionStatusRejected = "rejected",
  TransactionStatusFailed = "failed",
  TransactionStatusCreated = "created",
  TransactionStatusPending = "pending",
  TransactionStatusHeld = "held",
}

export interface ServicesUIData {
  data?: string;
  id?: number;
  user_id?: number;
}

export interface ServicesUIPrefsSSEPayload {
  items?: ServicesUserPref[];
  origin?: string;
}

export interface ServicesUnSafeUser {
  avatar?: ServicesFile;
  email?: string;
  id?: number;
  name?: string;
}

export interface ServicesUserLimits {
  api_key_limit?: number;
  dashboards_limit?: number;
  telegram_connections_limit?: number;
  widgets_limit?: number;
}

export interface ServicesUserNote {
  body_html?: string;
  body_json?: string;
  category_id?: number;
  created_at?: string;
  /** @example "2026-04-01" */
  date_from?: string;
  /** @example "2026-04-30" */
  date_to?: string;
  id?: number;
  order?: number;
  tag_ids?: number[];
  title?: string;
  updated_at?: string;
  user_id?: number;
}

export interface ServicesUserPref {
  deleted?: boolean;
  k?: string;
  ts?: number;
  v?: string;
}

export interface ServicesUserPrefApplied {
  k?: string;
  ts?: number;
}

export interface ServicesUserPrefsPage {
  items?: ServicesUserPref[];
  server_time?: number;
}

export interface ServicesUserPrefsWriteResult {
  applied?: ServicesUserPrefApplied[];
  server_time?: number;
}

export interface ServicesUserReferralSummary {
  earn_amount?: string;
  referral_counter?: number;
  referral_counter_member?: number;
}

export enum ServicesUserStartOfWeek {
  UserStartOfWeekSunday = "sunday",
  UserStartOfWeekMonday = "monday",
}

/** @format int32 */
export enum ServicesUserStatus {
  UserStatusActive = 1,
  UserStatusBanned = 2,
  UserStatusEmailOnly = 3,
}

export interface ServicesUserWithRelations {
  /** Deprecated: prefer filter_catalog.catalogs.apiKeys. */
  api_keys_list?: ServicesApiKey[];
  avatar?: ServicesFile;
  beta_features?: string[];
  /** Deprecated: prefer filter_catalog.catalogs.categories. */
  categories?: ServicesCategory[];
  created_at?: string;
  cvizor?: ServicesCVizorStatus;
  default_group_field?: ServicesDefaultGroupField;
  default_time_frame?: string;
  discord?: ServicesDiscordConnect[];
  email?: string;
  email_verified_at?: string;
  filter_catalog?: ServicesFilterCatalogPayload;
  filter_presets?: ServicesFilterPreset[];
  guides_progress?: ServicesGuideProgress;
  /**
   * HasApiKeys — computed: COUNT of the user's non-deleted api_keys > 0.
   * Activation funnel contract (A3): the SPA routes a 0-key session into the
   * add-key wizard on login / root entry. Clients MUST read this field —
   * never infer it by fetching the api-key list.
   * @example true
   */
  has_api_keys?: boolean;
  /**
   * HistoryAvailableFromMs — computed: epoch ms before which trades are
   * hidden, the same cutoff the trade filters clamp to
   * (MembershipHistoryCutoffMs). Absent when unlimited.
   * @example 1757000000000
   */
  history_available_from_ms?: number;
  /**
   * HistoryWindowDays — computed: days of trade history the plan shows
   * (MembershipHistoryWindowDays). Absent when unlimited.
   * @example 31
   */
  history_window_days?: number;
  id?: number;
  invite_code?: string;
  /**
   * IsDemo (P3) — computed, config-driven (env.IsDemoUser): true when this
   * session is the shared read-only demo account. Drives the app2 marker +
   * read-only affordance gating. Never a stored column.
   */
  is_demo?: boolean;
  language?: ServicesLocale;
  last_api_call_at?: string;
  league?: number;
  limits?: ServicesUserLimits;
  membership?: ServicesMembership;
  membership_valid_until?: number;
  mentor_subjects?: ServicesFilterCatalogSubject[];
  name?: string;
  privileges?: string[];
  public_profile?: ServicesPublicProfile;
  referral?: string;
  referral_code?: string;
  /**
   * ReferralHashID is the PERMANENT, id-derived referral code. Unlike
   * ReferralLink it is never replaced by a custom code: ReferralLink is
   * EITHER the custom code OR the hashid, so setting a custom code made the
   * hashid disappear from every response — even though ParseReferral keeps
   * accepting it forever. Anything that has to show a link that never breaks
   * (the share modal) needs this field, not ReferralLink.
   */
  referral_hashid?: string;
  referral_summary?: ServicesUserReferralSummary;
  referred_by?: number;
  risk_management?: ServicesRiskManagement[];
  risk_management_log?: ServicesRiskManagementLog[];
  session_reset_at?: number;
  shard_id?: number;
  start_of_week?: ServicesUserStartOfWeek;
  /**
   * Lifecycle state (1 active, 2 banned, 3 email-only lead). Serialized so the
   * admin users list can tell an unfinished email-first signup apart from a
   * real account — without it every lead reads as a normal novice user with a
   * blank name. Harmless on /auth/me: it is the caller's own state.
   */
  status?: ServicesUserStatus;
  stripe?: ServicesStripe;
  /** Deprecated: prefer filter_catalog.catalogs.tagCategories. */
  tag_categories?: ServicesTagCategory[];
  /** Deprecated: prefer filter_catalog.catalogs.tags. */
  tags?: ServicesTag[];
  telegram?: ServicesTelegramConnect[];
  theme?: number;
  timezone?: string;
  top_trader?: number;
  top_trader_api_key_id?: number;
  trial_active?: boolean;
  trial_available?: boolean;
}

export interface ServicesValidationErrorResponse {
  /**
   * Code is an optional machine-readable classification of the failure,
   * sitting next to the human-readable message in Errors. Currently emitted
   * by the add/update api-key endpoints (see ApiKeyErrorCode). Absent on
   * plain field-validation failures.
   * @example "invalid_permissions"
   */
  code?:
    | "invalid_key"
    | "invalid_permissions"
    | "invalid_passphrase"
    | "key_not_read_only"
    | "key_expired"
    | "account_mode_changed"
    | "ip_restricted"
    | "rate_limited"
    | "exchange_unreachable"
    | "unknown";
  errors?: ServicesValidationErrors;
  /**
   * ExchangeID is the exchange whose driver rejected the credentials.
   * Present only together with Code; 0/absent when not applicable.
   * @example 1
   */
  exchange_id?: number;
  /** @example "error" */
  status?: string;
}

export type ServicesValidationErrors = Record<string, string[]>;

export interface ServicesWidget {
  dashboardFilters?: ServicesWidgetFilters;
  dashboard_id?: number;
  filters?: ServicesWidgetFilters;
  id?: number;
  source?: ServicesWidgetSource;
  status?: number;
  title?: string;
  type?: ServicesWidgetType;
  type2?: ServicesWidgetType2;
  type3?: string;
}

export interface ServicesWidgetCoverage {
  /**
   * Covered is the closed trades in the widget's filter scope (the most
   * recent `limit` when limit is set) that carry a non-zero value for the
   * split metric (the trades the buckets count).
   */
  covered?: number;
  /**
   * Set when the widget used only the most recent N closed trades in
   * scope; covered and total then count that window.
   */
  limit?: number;
  /**
   * Total is the closed trades in the widget's filter scope (the most
   * recent `limit` when limit is set), before the loader's own extras join
   * and the value <> 0 exclusion (an extras filter in scope still joins).
   */
  total?: number;
}

export interface ServicesWidgetCreateResponse {
  data?: ServicesWidget;
  /**
   * See WidgetPreviewResponse — same contract, same reason for living
   * outside `data.filters`.
   */
  effectiveGroupBy?: string;
  errors?: string[];
  groupByAuto?: boolean;
  /**
   * Meta is per-render metadata outside the rows (today: coverage for
   * screener_split). Omitted when the widget reports none.
   */
  meta?: ServicesWidgetMeta;
  serverData?: string;
  /** @example "success" */
  status?: string;
}

export interface ServicesWidgetFilters {
  color?: string;
  disabledCounter?: boolean;
  filter?: ServicesTradeFilters;
  ma?: number;
  mini?: boolean;
  private?: boolean;
  simpleSortBy?: ServicesWidgetFiltersSortBy;
}

export enum ServicesWidgetFiltersSortBy {
  WidgetFiltersSortByValueAsc = "value_asc",
  WidgetFiltersSortByValueDesc = "value_desc",
  WidgetFiltersSortByCountKeyDesc = "key_desc",
  WidgetFiltersSortByCountKeyAsc = "key_asc",
}

export interface ServicesWidgetMeta {
  coverage?: ServicesWidgetCoverage;
}

export interface ServicesWidgetPreviewResponse {
  /**
   * EffectiveGroupBy / GroupByAuto report a groupBy the SERVER derived for
   * this render (see services.AdaptiveGroupByResolver). They sit next to
   * `serverData`, deliberately OUTSIDE `filters`: the frontend persists what
   * it displays, so an auto value written into the widget's filters would
   * become permanent the moment the user hits Save.
   */
  effectiveGroupBy?: string;
  errors?: string[];
  groupByAuto?: boolean;
  /**
   * Meta is per-render metadata outside the rows (today: coverage for
   * screener_split). Omitted when the widget reports none.
   */
  meta?: ServicesWidgetMeta;
  serverData?: string;
}

export enum ServicesWidgetSource {
  WidgetSourceTickerPrice = "ticker_price",
  WidgetSourceStdDevProfitOverVolume = "std_dev_profit_over_volume",
  WidgetSourceStdDevMAEOverDuration = "std_dev_mae_over_duration",
  WidgetSourceStdDevMFEOverDuration = "std_dev_mfe_over_duration",
  WidgetSourceStdDevProfitOverDuration = "std_dev_profit_over_duration",
  WidgetSourceStdDevProfit = "std_dev_profit",
  WidgetSourceStdDevMFE = "std_dev_mfe",
  WidgetSourceStdDevMAE = "std_dev_mae",
  WidgetSourceRiskManagementValues = "risk_values_usd",
  WidgetSourceNetProfit = "income_usdt",
  WidgetSourceIncomeStacked = "income_usdt_stacked",
  WidgetSourceIncomeStackedNormalized = "income_usdt_stacked_normalized",
  WidgetSourceNetProfitCandleStick = "income_usdt_candlestick",
  WidgetSourceProfitLoss = "profit_loss",
  WidgetSourceFunding = "funding",
  WidgetSourcePercent = "income_percent",
  WidgetSourcePercentBySymbol = "income_percent_by_symbol",
  WidgetSourcePercentToDeposit = "income_percent_balance",
  WidgetSourcePercentToDepositCumulative = "income_percent_balance_cumulative",
  WidgetSourceAvgPercentToDeposit = "avg_income_percent_balance",
  WidgetSourceMaxDrawdown = "max_drawdown",
  WidgetSourceRecoveryFactor = "recovery_factor",
  WidgetSourceVolume = "volume",
  WidgetSourceVolumePerSymbol = "volume_per_symbol",
  WidgetSourceAvgVolume = "avg_volume",
  WidgetSourceAvgVolumePerSymbol = "avg_volume_per_symbol",
  WidgetSourceEntryVolume = "entry_volume",
  WidgetSourceEntryVolumePerSymbol = "entry_volume_per_symbol",
  WidgetSourceEntryVolumeAccumulative = "entry_volume_accumulative",
  WidgetSourceWinPercent = "winning_percent",
  WidgetSourceLossPercent = "loosing_percent",
  WidgetSourceIncomeByApiKey = "income_usdt_api_keys",
  WidgetSourceIncomeStackedByApiKey = "income_usdt_stacked_by_api_keys",
  WidgetSourceIncomeByEntryReasons = "tag_profit",
  WidgetSourceIncomeByExitReasons = "exit_tag_profit",
  WidgetSourceIncomeByTag = "income_by_tag",
  WidgetSourceIncomeByTagCombination = "income_by_tag_combination",
  WidgetSourcePercentByEntryReasons = "tag_percent",
  WidgetSourcePercentByExitReasons = "exit_tag_percent",
  WidgetSourcePercentByTag = "percent_by_tag",
  WidgetSourceEntryReasonCombination = "tag_percent_combinations",
  WidgetSourceExitReasonCombination = "exit_tag_percent_combinations",
  WidgetSourceWinRateEntryReasonCombination = "tag_win_rate_combinations",
  WidgetSourceWinRateExitReasonCombination = "exit_tag_win_rate_combinations",
  WidgetSourceWinRateByTagCombination = "win_rate_by_tag_combination",
  WidgetSourceNoteTagIncome = "note_tag_income",
  WidgetSourceNoteTagCount = "note_tag_count",
  WidgetSourceNoteTagWinrate = "note_tag_winrate",
  WidgetSourceIncomeAccumulative = "income_usdt_accumulative",
  WidgetSourceIncomeAccumulativeByApiKey = "income_usdt_accumulative_by_api_key",
  WidgetSourceVolumeAccumulative = "volume_usdt_accumulative",
  WidgetSourceAnonymousIncomeAccumulative = "income_usdt_anonymous_accumulative",
  WidgetAverageReturn = "average_return",
  WidgetSourceMathExpectation = "math_expectation",
  WidgetSourceTradingSessionMathExpectation = "trading_session_math_expectation",
  WidgetSourcePayOffRatio = "pay_off_ratio",
  WidgetSourceProfitFactor = "profit_factor",
  WidgetSourceProfitFactorPerSymbol = "profit_factor_per_symbol",
  WidgetSourceWinRatePerSymbol = "win_rate_per_symbol",
  WidgetSourceCounter = "counter",
  WidgetSourceCounterByApiKey = "counter_api_keys",
  WidgetSourceCommission = "commission_usdt",
  WidgetSourceCommissionAccumulative = "commission_usdt_accumulative",
  WidgetSourceBalance = "balance",
  WidgetSourceBalancePerApiKey = "balance_per_api_key",
  WidgetSourceCountPerSymbol = "pie_symbol",
  WidgetSourceWinPerSymbol = "pie_symbol_income_profit",
  WidgetSourceIncomePerSymbol = "symbol_income",
  WidgetSourceLossPerSymbol = "pie_symbol_income_loose",
  WidgetSourceIncomePerCategory = "category_profit",
  WidgetSourceWinPerCategory = "category_win_percentage",
  WidgetSourceWinPercentByDayOfWeek = "weekday_percent",
  WidgetSourceIncomeByDayOfWeek = "weekday_profit",
  WidgetSourceIncomeByHourOfDay = "hourly_profit",
  WidgetSourceWinPercentByHourOfDay = "hourly_percent",
  WidgetSourceAvgLossDeviation = "average_loss_deviation_percent",
  WidgetSourceAvgIncome = "average_usdt",
  WidgetSourceAvgIncomePerDay = "average_usdt_sum",
  WidgetSourceAvgWin = "average_winning_usdt",
  WidgetSourceAvgLoss = "average_loosing_usdt",
  WidgetSourceAvgPercent = "average_percent",
  WidgetSourceAvgWinPercent = "average_winning_percent",
  WidgetSourceAvgLossPercent = "average_loosing_percent",
  WidgetSourceAvgMFE = "average_max_win_percent",
  WidgetSourceMaxMFE = "max_max_win_percent",
  WidgetSourceAvgMAE = "average_max_loose_percent",
  WidgetSourceMaxMAE = "max_max_loose_percent",
  WidgetSourceMinMAE = "min_max_loose_percent",
  WidgetSourceAvgLeverage = "average_leverage",
  WidgetSourceMinLeverage = "min_leverage",
  WidgetSourceMaxLeverage = "max_leverage",
  WidgetSourceAvgDuration = "holding_time_average",
  WidgetSourceAvgDurationBySymbol = "symbol_duration_average",
  WidgetSourceMinDuration = "holding_time_min",
  WidgetSourceMaxDuration = "holding_time_max",
  WidgetSourceWorstTrade = "worst_usdt",
  WidgetSourceBestTrade = "best_usdt",
  WidgetSourceWorstPercent = "worst_percent",
  WidgetSourceBestPercent = "best_percent",
  WidgetSourceLongShort = "pie_side",
  WidgetSourceProfitLeftOnTable = "profit_left_on_table",
  WidgetSourceDipBeforePeakSplit = "dip_before_peak_split",
  WidgetSourceExitTypeSplit = "exit_type_split",
  WidgetSourceAddedToLoserSplit = "added_to_loser_split",
  WidgetSourceMaePctBalanceAvg = "mae_pct_balance_avg",
  WidgetSourceScreenerSplit = "screener_split",
}

export enum ServicesWidgetType {
  WidgetTypeChart = "chart",
  WidgetTypeNumber = "number",
  WidgetTypeCalendar = "calendar",
}

export enum ServicesWidgetType2 {
  WidgetType2Line = "line",
  WidgetType2LineStep = "line-step",
  WidgetType2LineSimple = "line-simple",
  WidgetType2Pie = "pie",
  WidgetType2Column = "column",
  WidgetType2TreeMap = "treemap",
  WidgetType2Bubble = "bubble",
  WidgetType2CandleStick = "candlestick",
}

export interface ServicesWindowTrade {
  api_key_id: number;
  /** CloseTime is 0 while the trade is open. */
  close_time: number;
  /**
   * ExchangeID is the key's own exchange (a Tiger / WLC or Bybit demo id
   * stays as is).
   */
  exchange_id: ServicesExchangeID;
  id: number;
  /** KeyDeleted is true when the key was deleted; its trades stay. */
  key_deleted: boolean;
  key_name: string;
  /**
   * NetProfit is the stored net profit: for an open trade, what it has
   * realized so far, not its live unrealized P&L.
   */
  net_profit: string;
  open_time: number;
  /**
   * RealExchangeID is the exchange the key trades on
   * (ExchangeID.GetUnderlyingExchangeID), the one to open a market on.
   */
  real_exchange_id: ServicesExchangeID;
  symbol: string;
  /**
   * TradeExtra is the trade's screener values, as on the trades list
   * (Trade.TradeExtra); omitted when the trade has none stored. On the
   * novice plan the premium values are zeroed (TradeExtra.HidePremiumData).
   */
  trade_extra?: ServicesTradeExtra;
}

export interface ServicesTransactionProrationContribution {
  amount?: string;
  end_at?: number;
  level?: ServicesMembership;
  start_at?: number;
  transaction_id?: number;
}

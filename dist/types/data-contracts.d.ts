export interface ChatChatMessage {
    content?: string;
    name?: string;
    role?: ChatChatRole;
    tool_call_id?: string;
    tool_calls?: ChatToolCall[];
}
export declare enum ChatChatRole {
    RoleSystem = "system",
    RoleUser = "user",
    RoleAssistant = "assistant",
    RoleTool = "tool"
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
    status?: ControllersResponseStatusMessage;
}
export interface ControllersAnalyzerWeekResponse {
    balanceGain?: string;
    balanceHistory?: string;
    balanceHistoryGroupBy?: string;
    cumulativeHistory?: string;
    cumulativeHistoryGroupBy?: string;
    data?: ServicesTradeSummary[];
    dayStats?: Record<string, ServicesAnalyzerStats>;
    deferred?: string[];
    locked?: Record<string, ServicesMembership>;
    stats?: ServicesAnalyzerStats;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiErrorResponse {
    message?: string;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayControllersOauthGrantView {
    data?: ControllersOauthGrantView[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayControllersPublicProfileSitemapEntry {
    data?: ControllersPublicProfileSitemapEntry[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesActivationRow {
    data?: ServicesActivationRow[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesApiKey {
    data?: ServicesApiKey[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesArtifact {
    data?: ServicesArtifact[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesArtifactVersionDTO {
    data?: ServicesArtifactVersionDTO[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesBaseConnection {
    data?: ServicesBaseConnection[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesCategory {
    data?: ServicesCategory[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesDashboard {
    data?: ServicesDashboard[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesFeedNotificationFeedItem {
    data?: ServicesFeedNotificationFeedItem[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesFile {
    data?: ServicesFile[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesFleetInstanceDTO {
    data?: ServicesFleetInstanceDTO[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesFleetNodeDTO {
    data?: ServicesFleetNodeDTO[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesLeaguePointCheck {
    data?: ServicesLeaguePointCheck[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesLeaguePointCheckPublicItem {
    data?: ServicesLeaguePointCheckPublicItem[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesMarket {
    data?: ServicesMarket[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesOrder {
    data?: ServicesOrder[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesPaymentGateway {
    data?: ServicesPaymentGateway[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesReferralWithdrawal {
    data?: ServicesReferralWithdrawal[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesRiskManagementBacktestResult {
    data?: ServicesRiskManagementBacktestResult[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesTag {
    data?: ServicesTag[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesTeamTopData {
    data?: ServicesTeamTopData[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesTeamviewAlert {
    data?: ServicesTeamviewAlert[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesTeamviewMemberDrawings {
    data?: ServicesTeamviewMemberDrawings[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesTeamviewTeam {
    data?: ServicesTeamviewTeam[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesTraderviewWatchList {
    data?: ServicesTraderviewWatchList[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayServicesTransaction {
    data?: ServicesTransaction[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessArrayString {
    data?: string[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessControllersApiUserNewsTokenData {
    data?: ControllersApiUserNewsTokenData;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessControllersArtifactManifestResponse {
    data?: ControllersArtifactManifestResponse;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessControllersEmailPreferencesData {
    data?: ControllersEmailPreferencesData;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessControllersExchangePublicListData {
    data?: ControllersExchangePublicListData;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessControllersFeedNotificationAdminCreateData {
    data?: ControllersFeedNotificationAdminCreateData;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessControllersFeedNotificationLikeData {
    data?: ControllersFeedNotificationLikeData;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessControllersHotCoinsDetailed {
    data?: ControllersHotCoinsDetailed;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessControllersOauthAuthorizeContext {
    data?: ControllersOauthAuthorizeContext;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessControllersOauthAuthorizeResult {
    data?: ControllersOauthAuthorizeResult;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessControllersRegisterEmailData {
    data?: ControllersRegisterEmailData;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessControllersRegisterStateData {
    data?: ControllersRegisterStateData;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessControllersUpdateDescBulkData {
    data?: ControllersUpdateDescBulkData;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessDtoChatMemory {
    data?: DtoChatMemory;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessInt64 {
    data?: number;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesApiKey {
    data?: ServicesApiKey;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesApiUser {
    data?: ServicesApiUser;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesChartCandleSources {
    data?: ServicesChartCandleSources;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesChartCandles {
    data?: ServicesChartCandles;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesChartPrecision {
    data?: ServicesChartPrecision;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesDashboard {
    data?: ServicesDashboard;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesExchangePublicItem {
    data?: ServicesExchangePublicItem;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesExchangeRequest {
    data?: ServicesExchangeRequest;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesExchangeRequestsAdminSummary {
    data?: ServicesExchangeRequestsAdminSummary;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesFeedNotificationAnalyticsCounts {
    data?: ServicesFeedNotificationAnalyticsCounts;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesFeedNotificationComment {
    data?: ServicesFeedNotificationComment;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesFilterCatalogPayload {
    data?: ServicesFilterCatalogPayload;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesFilterPreset {
    data?: ServicesFilterPreset;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesMarketSubscribeResult {
    data?: ServicesMarketSubscribeResult;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesNotificationTemplate {
    data?: ServicesNotificationTemplate;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesPromoCodeApplyResult {
    data?: ServicesPromoCodeApplyResult;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesPromoCodePreview {
    data?: ServicesPromoCodePreview;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesPublicAnnouncementDetail {
    data?: ServicesPublicAnnouncementDetail;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesPulseWeek {
    data?: ServicesPulseWeek;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesReferralDashboard {
    data?: ServicesReferralDashboard;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesReferralWithdrawal {
    data?: ServicesReferralWithdrawal;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesSSEChatProgressEventCatalog {
    data?: ServicesSSEChatProgressEventCatalog;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesSSEFeedNotificationEventCatalog {
    data?: ServicesSSEFeedNotificationEventCatalog;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesSSETradeEventCatalog {
    data?: ServicesSSETradeEventCatalog;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesStripeRenewalCash {
    data?: ServicesStripeRenewalCash;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesTag {
    data?: ServicesTag;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesTagCategory {
    data?: ServicesTagCategory;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesTeam {
    data?: ServicesTeam;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesTeamMember {
    data?: ServicesTeamMember;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesTeamWithStatsAndMember {
    data?: ServicesTeamWithStatsAndMember;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesTeamviewAlert {
    data?: ServicesTeamviewAlert;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesTeamviewAlertsUnseen {
    data?: ServicesTeamviewAlertsUnseen;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesTeamviewInvite {
    data?: ServicesTeamviewInvite;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesTeamviewLimitsResponse {
    data?: ServicesTeamviewLimitsResponse;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesTeamviewSSEEventCatalog {
    data?: ServicesTeamviewSSEEventCatalog;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesTeamviewShareModeResult {
    data?: ServicesTeamviewShareModeResult;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesTeamviewTeam {
    data?: ServicesTeamviewTeam;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesTeamviewTeamDetail {
    data?: ServicesTeamviewTeamDetail;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesTeamviewTradeDetail {
    data?: ServicesTeamviewTradeDetail;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesTeamviewTradeShare {
    data?: ServicesTeamviewTradeShare;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesTeamviewTradesResponse {
    data?: ServicesTeamviewTradesResponse;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesTeamviewWatchLease {
    data?: ServicesTeamviewWatchLease;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesTraderviewWatchList {
    data?: ServicesTraderviewWatchList;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesTransactionQuote {
    data?: ServicesTransactionQuote;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesUserPrefsPage {
    data?: ServicesUserPrefsPage;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesUserPrefsWriteResult {
    data?: ServicesUserPrefsWriteResult;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessServicesWidgetPreviewResponse {
    data?: ServicesWidgetPreviewResponse;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessString {
    data?: string;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessNoData {
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiSuccessResponse {
    data?: any;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiUserNewsTokenData {
    api_key?: string;
    id?: number;
    name?: string;
}
export interface ControllersApiUsersListResponse {
    data?: ServicesApiUser[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersApiWarningResponse {
    code?: string;
    message?: string;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersArtifactManifestResponse {
    manifest_json?: string;
    signature?: string;
    signer_key?: string;
}
export interface ControllersBulkSignUpSuccessResponse {
    data?: ServicesBulkSignUpResponse[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersContactBadRequestResponse {
    errors?: ServicesValidationErrors;
    message?: string;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersDemoSessionSuccessResponse {
    access_token?: string;
    expires_at?: number;
    status?: string;
}
export interface ControllersDiscordListResponse {
    data?: ServicesDiscordConnect[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersEmailPreferencesData {
    all?: boolean;
    feeds?: string[];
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
    status?: ControllersResponseStatusMessage;
}
export interface ControllersFeedNotificationAdminCreateData {
    id?: number;
    ids?: number[];
}
export interface ControllersFeedNotificationAdminDetailResponse {
    data?: ServicesFeedNotificationAdminDetail;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersFeedNotificationAdminUpdateResponse {
    data?: ServicesFeedNotificationAdminDetail;
    removed_votes?: number;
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
    status?: ControllersResponseStatusMessage;
    thread_state?: ServicesFeedNotificationThreadState;
}
export interface ControllersFeedNotificationThreadInboxResponse {
    data?: ServicesFeedNotificationThreadSummary[];
    search_truncated?: boolean;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersFeedNotificationTranslationsPatchResponse {
    data?: any;
    skipped?: string[];
    status?: ControllersResponseStatusMessage;
    translations?: ServicesFeedNotificationTranslation[];
    written?: string[];
}
export interface ControllersFilesResponse {
    data?: ServicesFile[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersFilterPresetsListResponse {
    data?: ServicesFilterPreset[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersFleetSetTargetVersionForm {
    version?: string;
}
export interface ControllersGlobalChartConflictResponse {
    code?: string;
    data: string;
    message?: string;
    status?: ControllersResponseStatusMessage;
    version: number;
}
export interface ControllersGlobalChartDataResponse {
    data: string;
    status?: ControllersResponseStatusMessage;
    version: number;
}
export interface ControllersGlobalChartSaveResponse {
    status?: ControllersResponseStatusMessage;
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
    status?: ControllersResponseStatusMessage;
}
export interface ControllersLoadBoardResponse {
    dashboard?: ServicesDashboard;
    effectiveGroupBy?: Record<string, string>;
    errors?: Record<string, string>;
    filter_catalog_snapshot?: ServicesFilterCatalogSnapshot;
    meta?: Record<string, ServicesWidgetMeta>;
    public_profile?: ServicesPublicProfile;
    serverData?: Record<string, string>;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersLoadLayoutResponse {
    data?: ServicesDashboard;
    public_profile?: ServicesPublicProfile;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersLoginSuccessResponse {
    access_token?: string;
    expires_at?: number;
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
    status?: string;
}
export interface ControllersMentorGroupResponse {
    data?: ServicesMentorGroup;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersMentorGroupsActiveResponse {
    data?: ServicesMentorGroup[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersMentorListResponse {
    data?: ServicesMentorGroup[];
    join_requests?: ServicesStudent[];
    joined?: ServicesMentorGroup[];
    publicGroups?: ServicesMentorGroup[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersMentorResponse {
    data?: ServicesMentorGroup;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersOauthAuthorizeContext {
    already_granted?: boolean;
    client_host?: string;
    client_id?: string;
    client_name?: string;
    client_uri?: string;
    client_verified?: boolean;
    is_loopback?: boolean;
    logo_uri?: string;
    policy_uri?: string;
    redirect_host?: string;
    redirect_uri?: string;
    resource?: string;
    scopes?: string[];
    tos_uri?: string;
}
export interface ControllersOauthAuthorizeRequest {
    approved?: boolean;
    client_id: string;
    code_challenge?: string;
    code_challenge_method?: string;
    nonce?: string;
    redirect_uri: string;
    resource?: string;
    response_type?: string;
    scope?: string;
    scopes?: string[];
    state?: string;
}
export interface ControllersOauthAuthorizeResult {
    redirect_to?: string;
}
export interface ControllersOauthClientRegistrationResponse {
    client_id?: string;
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
    error?: string;
    error_description?: string;
    error_uri?: string;
}
export interface ControllersOauthTokenResponse {
    access_token?: string;
    expires_in?: number;
    refresh_token?: string;
    scope?: string;
    token_type?: string;
}
export interface ControllersOrdersListResponse {
    data?: ServicesOrder[];
    status?: ControllersResponseStatusMessage;
    trades?: ServicesTrade[];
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
    status?: ControllersResponseStatusMessage;
    total?: number;
}
export interface ControllersPublicProfileResponse {
    data?: ServicesPublicProfile;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersPublicProfileSitemapEntry {
    lastmod?: string;
    url?: string;
}
export interface ControllersPublicProfileStatsResponse {
    data?: ServicesPublicProfileStats;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersPublicProfileTradesResponse {
    current_page?: number;
    data?: ServicesTrade[];
    defaultSort?: boolean;
    last_page?: number;
    per_page?: number;
    per_page_limit?: number;
    sortBy?: string;
    sortDesc?: boolean;
    sort_fields?: string[];
    tag_categories?: ServicesTagCategory[];
    total?: number;
    total_sum?: ServicesTradeSummary;
}
export interface ControllersPublicTradeGroupResponse {
    cumulative_pnl?: Record<string, ControllersPnlEntry>;
    data?: ServicesTrade[];
    from?: number;
    public_profile?: ServicesPublicProfile;
    status?: ControllersResponseStatusMessage;
    tag_categories?: ServicesTagCategory[];
    to?: number;
    win_rate?: ControllersPnlEntry;
}
export interface ControllersPublicTradeResponse {
    data?: ServicesTrade;
    drawings?: string;
    public_profile?: ServicesPublicProfile;
    status?: ControllersResponseStatusMessage;
    tag_categories?: ServicesTagCategory[];
}
export interface ControllersReferralSummaryResponse {
    data?: ServicesUserReferralSummary;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersRefreshSuccessResponse {
    access_token?: string;
    expires_at?: number;
    status?: string;
}
export interface ControllersRegisterEmailData {
    ticket?: string;
    user_id?: number;
}
export interface ControllersRegisterStateData {
    email?: string;
    state?: "pending" | "active" | "invalid";
}
export declare enum ControllersResponseStatusMessage {
    ResponseStatusSuccess = "success",
    ResponseStatusError = "error",
    ResponseStatusWarning = "warning"
}
export interface ControllersServerStatsResponse {
    data?: ServicesPublicStats;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersSseConnectResponse {
    data?: string;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersTagCategoriesResponse {
    data?: ServicesTagCategory[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersTagsResponse {
    data?: ServicesTag[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersTelegramListResponse {
    data?: ServicesTelegramConnect[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersTickersLeanListResponse {
    data?: string[];
    info?: Record<string, Record<string, ServicesTickerFiltersLean>>;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersTickersListResponse {
    data?: string[];
    info?: Record<string, ServicesTickersInfo>;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersTopTradersSuccessResponse {
    daily_top?: ServicesTop[];
    data?: any;
    last_daily_winners?: ServicesTopWinner[];
    last_monthly_winners?: ServicesTopWinner[];
    monthly_top?: ServicesTop[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersTransactionCreateResponse {
    data?: any;
    redirect_url?: string;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersTranscribeResponse {
    cycle_end?: string;
    duration_billed_seconds?: number;
    duration_recorded_seconds?: number;
    minutes_remaining_this_cycle?: number;
    minutes_used_this_cycle?: number;
    status?: ControllersResponseStatusMessage;
    text?: string;
}
export interface ControllersTranscribeTierLimit {
    limit_minutes?: number;
    model?: string;
    tier?: "novice" | "novice_plus" | "trader" | "pro";
}
export interface ControllersTranscribeUsageResponse {
    cycle_end?: string;
    cycle_start?: string;
    limit_minutes?: number;
    remaining_minutes?: number;
    status?: ControllersResponseStatusMessage;
    tier_limits?: ControllersTranscribeTierLimit[];
    tier_model?: string;
    used_minutes?: number;
}
export interface ControllersUIDataResponse {
    data?: ServicesUIData;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersUnauthorizedResponse {
    message?: string;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersUpdateDescBulkData {
    updated?: number;
}
export interface ControllersWeekListResponse {
    data?: ServicesTradeCountByWeek[];
    notes?: ServicesUserNote[];
    status?: ControllersResponseStatusMessage;
}
export interface ControllersWidgetUpdateResponse {
    data?: ServicesWidget;
    effectiveGroupBy?: string;
    errors?: string;
    groupByAuto?: boolean;
    meta?: ServicesWidgetMeta;
    serverData?: string;
    status?: ControllersResponseStatusMessage;
}
export interface ControllersWindowTradesResponse {
    data: ServicesWindowTrade[];
    status?: ControllersResponseStatusMessage;
    truncated: boolean;
}
export interface DtoAPIKeyUpdateColorForm {
    color?: string;
}
export interface DtoAnalyzerNoteForm {
    desc?: string;
    id?: number;
    note_at: string;
    rating?: number;
    type: 2 | 3 | 4;
}
export interface DtoApiKeyCreateForm {
    balances?: DtoBalanceRecord[];
    enabled?: number;
    exchange_id: 1 | 2 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 40 | 41 | 11 | 21 | 12 | 22 | 13 | 14 | 15 | 23 | 24 | 25 | 32 | 33 | 42 | 43 | 44 | 45 | 46 | 50 | 51 | 52 | 53 | 54 | 55 | 56 | 57 | 59 | 60 | 61;
    extra_info?: string;
    key_private?: string;
    key_public?: string;
    name: string;
}
export interface DtoApiKeyUpdateForm {
    extra_info?: string;
    key_private?: string;
    key_public?: string;
    name: string;
}
export interface DtoApiKeyUpdateNameForm {
    name: string;
}
export interface DtoApiUserUpdateForm {
    ip?: string[];
    name: string;
    read_only?: boolean;
    userID?: number;
}
export interface DtoAttributionForm {
    gbraid?: string;
    gclid?: string;
    landing_page?: string;
    referrer?: string;
    utm_campaign?: string;
    utm_medium?: string;
    utm_source?: string;
    wbraid?: string;
}
export interface DtoBalanceRecord {
    balance_usd: number;
    updated_at: number;
}
export interface DtoBatchApiKeyCreateForm {
    balances?: DtoBalanceRecord[];
    exchange_id: number[];
    extra_info?: string;
    key_private?: string;
    key_public?: string;
    name: string;
}
export interface DtoCategoryForm {
    id?: number;
    name: string;
    order?: number;
}
export interface DtoCategoryListForm {
    categories: DtoCategoryForm[];
}
export interface DtoChatAnswerBlock {
    alias?: string;
    data?: object;
    filters?: object;
    kind?: "text" | "widget" | "trade";
    source?: string;
    text?: string;
    title?: string;
    trade_id?: number;
    type?: string;
}
export interface DtoChatCreateThreadRequest {
    analyzed_user_id?: number;
    api_key_ids?: number[];
}
export interface DtoChatCreateThreadResponse {
    allowed_api_key_ids?: number[];
    analyzed_user_id?: number;
    created_at?: string;
    owner_user_id?: number;
    profile_build_ms?: number;
    profile_bytes?: number;
    status?: "success";
    uid?: string;
}
export interface DtoChatDeleteResponse {
    status?: "success";
}
export interface DtoChatErrorResponse {
    code?: string;
    message?: string;
    status?: "error";
}
export interface DtoChatGetThreadResponse {
    header?: DtoChatThreadHeaderResponse;
    messages?: DtoChatMessageDTO[];
    status?: "success";
    turns?: DtoChatTurnDTO[];
}
export interface DtoChatListThreadsResponse {
    items?: DtoChatThreadHeaderResponse[];
    next_cursor?: string;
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
    created_at?: string;
    role?: "system" | "user" | "assistant" | "tool";
}
export interface DtoChatNotAvailableResponse {
    code?: "chat_not_available";
    message?: string;
    status?: "error";
}
export interface DtoChatPageContext {
    dashboard_id?: number;
    page?: "summary";
}
export interface DtoChatProfileRebuildResponse {
    profile_build_ms?: number;
    profile_bytes?: number;
    status?: "success";
}
export interface DtoChatQuotaExhaustedResponse {
    code?: "chat_quota_exhausted";
    cycle_end?: string;
    message?: string;
    status?: "error";
}
export interface DtoChatSendMessageRequest {
    effort?: "medium" | "high" | "xhigh";
    page_context?: DtoChatPageContext;
    question: string;
}
export interface DtoChatSendMessageResponse {
    status?: "success";
    thread_uid?: string;
    turn_index?: number;
    turn_status?: string;
}
export interface DtoChatThreadHeaderResponse {
    allowed_api_key_ids?: number[];
    analyzed_user_id?: number;
    created_at?: string;
    owner_user_id?: number;
    title?: string;
    totals?: DtoChatThreadTotals;
    uid?: string;
    updated_at?: string;
}
export interface DtoChatThreadTotals {
    cost_usd_micro?: number;
    input_tokens?: number;
    output_tokens?: number;
    turn_count?: number;
}
export interface DtoChatTurnDTO {
    answer_blocks?: DtoChatAnswerBlock[];
    completed_at?: string;
    created_at?: string;
    final_answer?: string;
    status?: "running" | "done" | "failed";
    totals?: DtoChatTurnTotals;
    turn_index?: number;
    user_question?: string;
}
export interface DtoChatTurnTotals {
    cost_usd_micro?: number;
    input_tokens?: number;
    llm_ms?: number;
    output_tokens?: number;
    tool_ms?: number;
    wall_ms?: number;
}
export interface DtoChatUsageResponse {
    cycle_end?: string;
    exhausted?: boolean;
    lifetime?: boolean;
    status?: "success";
    usage_percent?: number;
}
export interface DtoContactForm {
    captcha_token?: string;
    email: string;
    message: string;
    name: string;
    topic?: "general" | "billing" | "partnership" | "press" | "complaint" | "other";
    website?: string;
}
export interface DtoDashboardCreateForm {
    name: string;
}
export interface DtoDashboardExportForm {
    description?: string;
    keep_filters: boolean;
    name: string;
}
export interface DtoDashboardSort {
    id: number;
    order: number;
}
export interface DtoDashboardUpdateForm {
    filters?: string;
    layouts?: string;
    name: string;
}
export interface DtoDashboardsSortForm {
    dashboards: DtoDashboardSort[];
}
export interface DtoEmailPreferencesForm {
    optouts: string[];
}
export interface DtoExchangeRequestCreateForm {
    segment?: "crypto" | "stocks" | "forex" | "futures" | "other";
    source?: "grid" | "rescue";
    text: string;
}
export interface DtoFeedNotificationCommentCreateForm {
    image_file_ids?: number[];
    reply_to_user_id?: number;
    text?: string;
}
export interface DtoFeedNotificationCommentUpdateForm {
    image_file_ids?: number[];
    text?: string;
}
export interface DtoFeedNotificationConversationStatusForm {
    status: "open" | "pending_user" | "in_progress" | "resolved";
}
export interface DtoFeedNotificationCreateForm {
    audience_memberships?: string[];
    event_kind?: string;
    expires_at?: number;
    initial_ticket_status?: "pending_user" | "in_progress";
    kind?: "notification" | "ticket";
    poll_enabled?: boolean;
    poll_lock_at?: number;
    poll_multi_select?: boolean;
    poll_options?: DtoFeedNotificationPollOptionForm[];
    send_email?: boolean;
    translations: Record<string, DtoFeedNotificationTranslationForm>;
    type: "global" | "personal";
    user_id?: number;
    user_ids?: number[];
}
export interface DtoFeedNotificationPollOptionForm {
    is_other?: boolean;
    position?: number;
    translations: Record<string, string>;
}
export interface DtoFeedNotificationTranslationForm {
    image_file_id?: number;
    link_title?: string;
    link_url?: string;
    text: string;
    title: string;
}
export interface DtoFeedNotificationTranslationsPatchForm {
    broadcast?: boolean;
    overwrite?: boolean;
    poll_option_translations?: Record<string, Record<string, string>>;
    translations: Record<string, DtoFeedNotificationTranslationForm>;
}
export interface DtoFeedNotificationUpdateForm {
    audience_memberships?: string[];
    event_kind?: string;
    expires_at?: number;
    initial_ticket_status?: "pending_user" | "in_progress";
    kind?: "notification" | "ticket";
    poll_enabled?: boolean;
    poll_lock_at?: number;
    poll_multi_select?: boolean;
    poll_options?: DtoFeedNotificationPollOptionForm[];
    send_email?: boolean;
    translations: Record<string, DtoFeedNotificationTranslationForm>;
    type: "global" | "personal";
    user_id?: number;
    user_ids?: number[];
}
export interface DtoFeedNotificationVoteForm {
    option_ids: number[];
    other_text?: string;
}
export interface DtoFilterPresetCreateForm {
    name: string;
    preset: string;
}
export interface DtoGlobalChartChangesForm {
    base_version: number;
    epoch: number;
    last_seq: number;
    producer_id: string;
    removed?: string[];
    upserts?: object[];
}
export interface DtoGlobalChartDataForm {
    api_key_id?: number;
    data?: string;
    epoch?: number;
    last_seq?: number;
    producer_id?: string;
    version?: number;
}
export interface DtoLoginCredentials {
    email: string;
    password: string;
}
export interface DtoMentorGroupForm {
    date_end?: string;
    date_start?: string;
    email?: string;
    invite_code?: string;
    language: "en" | "ru" | "ua" | "es" | "pt" | "tr" | "id" | "zh";
    limit?: number;
    name: string;
    private_text?: string;
    public_group?: 0 | 1;
    public_text?: string;
    sub_user_id?: number;
}
export interface DtoMentorGroupJoinRequestForm {
    contact_details?: string;
    invite_code?: string;
    name: string;
}
export interface DtoMentorNoteUpdateForm {
    text?: string;
}
export interface DtoNewPasswordCredentials {
    email: string;
    password: string;
    token: string;
}
export interface DtoNoteCategoryForm {
    name?: string;
    order?: number;
    parent_id?: number;
    roles?: string[];
}
export interface DtoNoteCategoryReorderForm {
    items: DtoNoteCategoryReorderItem[];
}
export interface DtoNoteCategoryReorderItem {
    id: number;
    order?: number;
    parent_id?: number;
}
export interface DtoNotificationTemplateCreateForm {
    hide_tmm?: 0 | 1;
    name: string;
    template: string;
}
export interface DtoNotificationTemplateUpdateForm {
    hide_tmm?: 0 | 1;
    name: string;
    template: string;
}
export interface DtoOauth2SwapForm {
    code: string;
    key: string;
}
export interface DtoPasswordResetCredentials {
    email: string;
}
export interface DtoPromoCodeApplyForm {
    action: "extend" | "upgrade";
    code: string;
}
export interface DtoPromoCodePreviewForm {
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
    api_keys: number[];
    desc?: string;
    discord?: string;
    facebook?: string;
    hide_trades_extra?: number;
    instagram?: string;
    layout?: DtoPublicProfileLayout[];
    show_pnl?: number;
    show_roi?: number;
    show_trades?: number;
    show_trades_interval?: 0 | 1 | 7 | 30 | 90;
    start_at_date?: string;
    status: number;
    telegram?: string;
    top_trader?: number;
    top_trader_api_key_id?: number;
    twitch?: string;
    twitter?: string;
    url: string;
    vk?: string;
    website?: string;
    youtube?: string;
}
export interface DtoReferralStripeRenewalForm {
    amount: string;
}
export interface DtoReferralWithdrawalActionForm {
    note: string;
}
export interface DtoReferralWithdrawalCreateForm {
    address: string;
    amount: string;
    network: "TRC20" | "BEP20";
}
export interface DtoReferralWithdrawalMarkPaidForm {
    note?: string;
    tx_hash: string;
}
export interface DtoRegisterCompleteForm {
    email_token?: string;
    name: string;
    password: string;
    ticket?: string;
    user_id: number;
}
export interface DtoRegisterEmailForm {
    attribution?: DtoAttributionForm;
    email: string;
    language: "en" | "ru" | "ua" | "es" | "pt" | "tr" | "id" | "zh";
    promo?: string;
    ref?: string;
    timezone: string;
}
export interface DtoRiskManagementCreateForm {
    api_key_id?: number;
    max_leverage?: string;
    per_day?: string;
    per_day_usd?: string;
    per_trade?: string;
    per_trade_usd?: string;
}
export interface DtoSignUpCredentials {
    attribution?: DtoAttributionForm;
    email: string;
    language: "en" | "ru" | "ua" | "es" | "pt" | "tr" | "id" | "zh";
    name: string;
    password: string;
    promo?: string;
    ref?: string;
    timezone: string;
}
export interface DtoSymbolChartForm {
    api_key_id?: number;
    date?: string;
    interval: string;
    user_id?: number;
}
export interface DtoTagCategoryForm {
    id?: number;
    key?: string;
    name: string;
    order?: number;
    scope?: 1 | 2;
}
export interface DtoTagCategoryListForm {
    categories: DtoTagCategoryForm[];
}
export interface DtoTagFilterGroup {
    column: number;
    ids: number[];
    params?: "not:" | "all:" | "not:all:" | "only:";
}
export interface DtoTagForm {
    color_bg?: string;
    column?: number;
    id?: number;
    is_group?: 0 | 1;
    name?: string;
    score?: number;
    tags_id?: number[];
}
export interface DtoTagsColumnBulkUpdateForm {
    column: number;
    ids: number[];
}
export interface DtoTagsSort {
    id: number;
    order?: number;
    score?: number;
}
export interface DtoTagsSortForm {
    tags: DtoTagsSort[];
}
export interface DtoTeamCreateForm {
    custom_from?: number;
    custom_to?: number;
    description?: string;
    invite_code?: string;
    name: string;
    required_show_pnl?: 1 | 2;
    status: 1 | 2;
}
export interface DtoTeamMemberCreateForm {
    invite_code?: string;
    show_pnl: 1 | 2;
}
export interface DtoTeamMemberUpdateForm {
    invite_code?: string;
    show_pnl: 1 | 2;
    status?: 2 | 3 | 4;
}
export interface DtoTeamUpdateForm {
    custom_from?: number;
    custom_to?: number;
    description?: string;
    invite_code?: string;
    name: string;
    status: 1 | 2;
}
export interface DtoTeamviewAlertForm {
    exchange_ids: number[];
    note?: string;
    notify: boolean;
    symbol: string;
}
export interface DtoTeamviewAlertsSeenForm {
    alert_ids: number[];
}
export interface DtoTeamviewColorForm {
    color: "amber" | "sky" | "violet" | "pink" | "teal" | "orange" | "blue" | "sand" | "indigo" | "slate" | "olive" | "lilac" | "salmon" | "petrol" | "clay" | "mauve" | "orchid" | "mustard" | "rust" | "khaki" | "cerulean" | "blush" | "periwinkle" | "magenta" | "tan" | "lavender" | "apricot" | "lemon" | "rose" | "coral";
}
export interface DtoTeamviewCreateForm {
    image_file_ids?: number[];
    name: string;
    share_mode?: number;
}
export interface DtoTeamviewDrawingOpForm {
    id?: string;
    kind: "upsert" | "delete" | "preview" | "reset";
    overlay?: object;
}
export interface DtoTeamviewDrawingOpsForm {
    epoch: number;
    ops: DtoTeamviewDrawingOpForm[];
    producer_id: string;
    seq: number;
    symbol: string;
}
export interface DtoTeamviewInviteEmailForm {
    email: string;
}
export interface DtoTeamviewJoinForm {
    share_mode?: number;
}
export interface DtoTeamviewMemberStatusForm {
    status: "active" | "declined";
}
export interface DtoTeamviewShareModeForm {
    mode: number;
}
export interface DtoTeamviewTradeNoteForm {
    note?: string;
}
export interface DtoTeamviewTradeShareForm {
    shared: boolean;
}
export interface DtoTeamviewWatchForm {
    tab_id: string;
    team_id?: number;
}
export type DtoTelegramConnectForm = object;
export interface DtoTicketQuickCreateForm {
    image_file_ids?: number[];
    initial_status?: "pending_user" | "in_progress";
    text: string;
    title: string;
    user_ids?: number[];
}
export interface DtoTradeChartDataForm {
    data?: string;
}
export interface DtoTradeChartForm {
    interval: string;
    user_id?: number;
}
export interface DtoTradeDrawingForm {
    user_id?: number;
}
export interface DtoTradeFilters {
    addedToLoser?: "1" | "0";
    api_key_id?: number[];
    api_key_id_params?: "not:";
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
    category_params?: "not:";
    closeBetween?: string;
    daysOfWeek?: number[];
    dipBeforePeakBetween?: string;
    durationBetween?: string;
    durationType?: "today" | "yesterday" | "past1w" | "past1m" | "past1y" | "1w" | "1m" | "7d" | "14d" | "30d" | "60d" | "90d" | "180d" | "365d" | "ytd";
    entryLegsBetween?: string;
    entryValueBetween?: string;
    exitLegsBetween?: string;
    exitType?: number[];
    exitType_params?: "not:";
    exit_tags?: number[];
    exit_tags_params?: "not:" | "all:" | "not:all:" | "only:";
    extraInfo?: "conclusion:empty" | "conclusion:not-empty" | "desc:empty" | "desc:not-empty" | "mentor_note:not-empty" | "mentor_note:empty";
    fundingRate?: string;
    groupBy?: "minute" | "hour" | "month" | "date" | "week";
    headers?: string[];
    hours_of_day?: number[];
    hours_of_day_params?: string;
    id?: number;
    ids?: number[];
    ids_params?: "not:";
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
    screenerAlignedBetween?: string;
    screener_metric?: string;
    side?: "LONG" | "SHORT";
    state?: 0 | 1 | 2;
    symbol?: string[];
    symbol_params?: "not:";
    tag_columns?: number[];
    tag_groups?: DtoTagFilterGroup[];
    tag_ids?: number[];
    tag_params?: "not:" | "all:" | "not:all:" | "only:";
    tags?: number[];
    tags_params?: "not:" | "all:" | "not:all:" | "only:";
    trade_time?: string;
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
    with_archive?: boolean;
}
export interface DtoTradeGroupShortLink {
    id: number[];
}
export interface DtoTradeUpdateDescBulkForm {
    conclusion?: string;
    description?: string;
    id: number[];
    replace?: boolean;
    video_link?: string;
}
export interface DtoTradeUpdateDescForm {
    conclusion?: string;
    description?: string;
    video_link?: string;
}
export interface DtoTradeUpdateTagsBulkForm {
    column?: number;
    tags: DtoTagForm[];
    trade_id: number[];
}
export interface DtoTradeUpdateTagsForm {
    column?: number;
    tags?: DtoTagForm[];
}
export interface DtoTraderviewWatchForm {
    exchange_id: number;
    symbol: string;
}
export interface DtoTradesCategoryForm {
    category_id?: number;
    id: number[];
}
export interface DtoTradesMergeForm {
    id: number[];
}
export interface DtoTransactionCreateForm {
    apply_referral_cash?: boolean;
    gateway: string;
    level: string;
    months: number;
}
export interface DtoUIData {
    data: string;
    deleted_keys?: string[];
    replace?: boolean;
}
export interface DtoUserLanguage {
    language: "en" | "ru" | "ua" | "es" | "pt" | "tr" | "id" | "zh";
}
export interface DtoUserNoteCreateForm {
    body_html?: string;
    body_json?: string;
    category_id: number;
    date_from?: string;
    date_to?: string;
    tag_ids?: number[];
    title?: string;
}
export interface DtoUserNoteReorderForm {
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
    k: string;
    v?: string;
}
export interface DtoUserPrefsForm {
    items: DtoUserPrefItemForm[];
    origin?: string;
}
export interface DtoUserReferralCode {
    referral_code: string;
}
export interface DtoUserTheme {
    dark: boolean;
}
export interface DtoUserUpdateForm {
    default_group_field?: 1 | 2;
    default_time_frame?: "1s" | "5s" | "1m" | "3m" | "5m" | "15m" | "30m" | "1h" | "4h" | "12h" | "1d";
    email: string;
    language: "en" | "ru" | "ua" | "es" | "pt" | "tr" | "id" | "zh";
    name: string;
    start_of_week?: "sunday" | "monday";
    timezone: string;
}
export interface DtoWidgetCreateForm {
    filters?: DtoWidgetFilters;
    source: string;
    title?: string;
    type: string;
    type2?: string;
    type3?: string;
}
export interface DtoWidgetFilters {
    color?: string;
    disabledCounter?: boolean;
    filter?: DtoTradeFilters;
    ma?: number;
    mini?: boolean;
    private?: boolean;
    simpleSortBy?: "value_ask" | "value_desc" | "key_asc" | "key_desc";
}
export interface DtoWidgetUpdateForm {
    filters?: DtoWidgetFilters;
    title?: string;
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
    avg_hold_ms?: number;
    avg_hold_win_ms?: number;
    avg_leverage?: string;
    avg_loss?: string;
    avg_mae_loss_pct?: string;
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
    best_day?: string;
    best_trade?: string;
    best_trade_pct?: string;
    commission?: string;
    deposit_start?: string;
    expectancy?: string;
    first_trade_at?: number;
    funding?: string;
    green_days?: number;
    gross_loss?: string;
    gross_profit?: string;
    last_trade_at?: number;
    long_count?: number;
    long_pnl?: string;
    long_share?: string;
    long_win_rate?: string;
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
    return_on_deposit_pct?: string;
    short_count?: number;
    short_pnl?: string;
    short_win_rate?: string;
    sum_trade_pct?: string;
    symbols_traded?: number;
    top_symbol?: string;
    top_symbol_pnl?: string;
    trade_count?: number;
    trades_per_day?: string;
    volume?: string;
    win_count?: number;
    win_rate?: string;
    worst_day?: string;
    worst_trade?: string;
    worst_trade_pct?: string;
}
export interface ServicesApiKey {
    account_mode?: ServicesApiKeyAccountMode;
    color?: string;
    created_at?: string;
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
    websocket_status?: ServicesApiKeyWebsocketStatus;
    websocket_updated_at?: number;
}
export declare enum ServicesApiKeyAccountMode {
    ApiKeyAccountModeStandard = "standard",
    ApiKeyAccountModeUnified = "unified"
}
export declare enum ServicesApiKeyEnabledStatus {
    API_KEY_WS_ENABLED = 1,
    API_KEY_WS_DISABLED = 0,
    API_KEY_WS_FROZEN = 2,
    API_KEY_WS_BLOCKED_HIGH_LOAD = 3,
    API_KEY_WS_EXPIRED = 4
}
export declare enum ServicesApiKeyErrorCode {
    ApiKeyErrorCodeInvalidKey = "invalid_key",
    ApiKeyErrorCodeInvalidPermissions = "invalid_permissions",
    ApiKeyErrorCodeInvalidPassphrase = "invalid_passphrase",
    ApiKeyErrorCodeNotReadOnly = "key_not_read_only",
    ApiKeyErrorCodeExpired = "key_expired",
    ApiKeyErrorCodeAccountModeChanged = "account_mode_changed",
    ApiKeyErrorCodeIPRestricted = "ip_restricted",
    ApiKeyErrorCodeRateLimited = "rate_limited",
    ApiKeyErrorCodeExchangeUnreachable = "exchange_unreachable",
    ApiKeyErrorCodeUnknown = "unknown"
}
export declare enum ServicesApiKeyWebsocketStatus {
    API_KEY_WS_DISCONNECTED = 0,
    API_KEY_WS_CONNECTED = 1,
    API_KEY_WS_CONNECTING = 2,
    API_KEY_WS_ERROR = 3,
    API_KEY_WS_RECONNECTING = 4
}
export interface ServicesApiKeysListPagination {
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
export declare enum ServicesApiUserRead {
    API_USER_READ_WRITE = 1,
    API_USER_READ_ONLY = 2
}
export declare enum ServicesApiUserType {
    API_USER_TYPE_USER_CREATED = 1,
    API_USER_TYPE_OAUTH_CREATED = 2,
    API_USER_TYPE_MCP = 3,
    API_USER_TYPE_NEWS = 4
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
    open_template_id?: number;
    privacy_mode?: boolean;
    provider?: ServicesBaseConnectionProvider;
    risk_notification?: boolean;
    status?: ServicesConnectionStatus;
    updated_at?: string;
    user_id?: number;
}
export declare enum ServicesBaseConnectionProvider {
    TelegramConnection = "telegram",
    DiscordConnection = "discord"
}
export interface ServicesBulkSignUpResponse {
    api_key?: string;
    created_at?: string;
    dashboard_id?: number;
    email?: string;
    error?: ServicesBulkSignUpResponseError;
    user_id?: number;
}
export declare enum ServicesBulkSignUpResponseError {
    BulkSignUpResponseEmptyEmailList = "empty email list",
    BulkSignUpResponseErrorEmailAlreadyExists = "email already exists",
    BulkSignUpSavingError = "saving error",
    BulkSignUpCreateDashboardError = "create dashboard error",
    BulkSignUpCreateApiKeyError = "create api key error"
}
export declare enum ServicesCVizorStatus {
    CVizorStatusDisabled = 0,
    CVizorStatusEnabledTrends = 1,
    CVizorStatusEnabledPRO = 2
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
    bars?: number[][];
    coarse?: number[];
    coverage_from?: number;
    reached_start?: boolean;
}
export interface ServicesChartPrecision {
    precision: number;
    tick_size: string;
}
export interface ServicesChatToolResultSSEPayload {
    dashboard_id?: number;
    seq?: number;
    stage?: string;
    thread_uid?: string;
    tool?: string;
    turn_index?: number;
    widget_id?: number;
}
export declare enum ServicesConnectionStatus {
    TelegramConnectStatusNew = 1,
    TelegramConnectStatusConnected = 2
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
export declare enum ServicesDashboardStatus {
    DashboardStatusDefault = 0,
    DashboardStatusExport = 1
}
export declare enum ServicesDefaultGroupField {
    DefaultGroupFieldOpenTime = 1,
    DefaultGroupFieldCloseTime = 2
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
    open_template_id?: number;
    owner_id?: number;
    privacy_mode?: boolean;
    provider?: ServicesBaseConnectionProvider;
    risk_notification?: boolean;
    status?: ServicesConnectionStatus;
    updated_at?: string;
    user_id?: number;
    username?: string;
}
export declare enum ServicesExchangeID {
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
    EXCHANGE_BINGX_SPOT = 61
}
export interface ServicesExchangePublicItem {
    autoSyncMethod?: string;
    fundingAware?: boolean;
    history_limit?: ServicesHistoryLimit;
    markets?: ServicesExchangePublicMarkets;
    name?: string;
    slug?: string;
    status?: string;
}
export interface ServicesExchangePublicMarkets {
    futures?: boolean;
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
export declare enum ServicesExchangeRequestSegment {
    ExchangeRequestSegmentCrypto = "crypto",
    ExchangeRequestSegmentStocks = "stocks",
    ExchangeRequestSegmentForex = "forex",
    ExchangeRequestSegmentFutures = "futures",
    ExchangeRequestSegmentOther = "other"
}
export declare enum ServicesExchangeRequestSource {
    ExchangeRequestSourceGrid = "grid",
    ExchangeRequestSourceRescue = "rescue"
}
export interface ServicesExchangeRequestTop {
    count?: number;
    text_normalized?: string;
}
export interface ServicesExchangeRequestsAdminSummary {
    recent?: ServicesExchangeRequestRecent[];
    top?: ServicesExchangeRequestTop[];
}
export declare enum ServicesExitType {
    ExitTypeStop = 1,
    ExitTypeTakeProfit = 2,
    ExitTypeLimit = 3,
    ExitTypeMarket = 4,
    ExitTypeLiquidation = 5,
    ExitTypeOther = 6
}
export interface ServicesFeedNotification {
    audience_memberships?: string[];
    created_at?: string;
    created_by_user_id?: number;
    event_kind?: string;
    expires_at?: string;
    id?: number;
    kind?: ServicesFeedNotificationKind;
    poll_enabled?: boolean;
    poll_lock_at?: string;
    poll_multi_select?: boolean;
    published_at?: string;
    send_email?: boolean;
    slug?: string;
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
    publication_status?: string;
    recipient_user_ids?: number[];
    translations?: ServicesFeedNotificationTranslation[];
    votes_count?: number;
}
export interface ServicesFeedNotificationAdminListItem {
    audience_memberships?: string[];
    author?: ServicesSafeUser;
    created_at?: string;
    created_by_user_id?: number;
    event_kind?: string;
    expires_at?: string;
    id?: number;
    kind?: ServicesFeedNotificationKind;
    languages?: string[];
    poll_enabled?: boolean;
    poll_lock_at?: string;
    poll_multi_select?: boolean;
    published_at?: string;
    send_email?: boolean;
    slug?: string;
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
    audience_memberships?: string[];
    caught_up?: boolean;
    comments?: ServicesFeedNotificationFeedComment[];
    conversation_status?: ServicesFeedNotificationStatus;
    created_at?: string;
    event_kind?: string;
    expires_at?: string;
    id?: number;
    kind?: string;
    my_liked?: boolean;
    my_vote?: number[];
    my_vote_other_text?: string;
    poll?: ServicesFeedNotificationFeedPoll;
    published_at?: string;
    seen?: boolean;
    sort_key?: string;
    ticket_uid?: string;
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
export declare enum ServicesFeedNotificationKind {
    FeedNotificationKindNotification = "notification",
    FeedNotificationKindTicket = "ticket"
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
export declare enum ServicesFeedNotificationStatus {
    FeedNotificationStatusDraft = "draft",
    FeedNotificationStatusPublished = "published",
    FeedNotificationStatusOpen = "open",
    FeedNotificationStatusPendingUser = "pending_user",
    FeedNotificationStatusInProgress = "in_progress",
    FeedNotificationStatusResolved = "resolved"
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
    link_url?: string;
    notification_id?: number;
    text?: string;
    title?: string;
}
export declare enum ServicesFeedNotificationType {
    FeedNotificationTypeGlobal = "global",
    FeedNotificationTypePersonal = "personal"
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
export declare enum ServicesFileOwnerType {
    FileOwnerTypeTrade = "Trade",
    FileOwnerTypeTradePreview = "TradePreview",
    FileOwnerTypeTradePreviewPrivate = "TradePreviewPrivate",
    FileOwnerTypeTeam = "Team",
    FileOwnerTypeTeamBG = "TeamBG",
    FileOwnerTypeUser = "User",
    FileOwnerTypePublicProfile = "PublicProfile",
    FileOwnerTypeUserNote = "UserNote",
    FileOwnerTypeNotification = "Notification",
    FileOwnerTypeNotificationComment = "NotificationComment"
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
    properties?: string;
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
    guide_closed?: number;
    guide_step: number;
}
export interface ServicesHistoryLimit {
    kind?: ServicesHistoryLimitKind;
    value?: number;
}
export declare enum ServicesHistoryLimitKind {
    HistoryLimitKindFull = "full",
    HistoryLimitKindDays = "days",
    HistoryLimitKindOrders = "orders"
}
export declare enum ServicesInitialStopSource {
    StopSourceAttached = 1,
    StopSourceOrderHistory = 2,
    StopSourceSnapshot = 3,
    StopSourceStreamLatch = 4,
    StopSourceManual = 5,
    StopSourceGenerated = 6,
    StopSourceNoneSet = 7,
    StopSourceUnobtainable = 8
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
    class?: string;
    key?: string;
    passed?: boolean;
    threshold?: string;
    value?: string;
}
export declare enum ServicesLeagueDecision {
    LeagueDecisionGain = 1,
    LeagueDecisionMaintain = 2,
    LeagueDecisionLose = 3,
    LeagueDecisionHoliday = 4
}
export interface ServicesLeaguePointCheck {
    api_key_id?: number;
    checks?: ServicesLeagueCheck[];
    created_at?: string;
    decision?: ServicesLeagueDecision;
    id?: number;
    league_after?: ServicesTopLeague;
    league_before?: ServicesTopLeague;
    metrics?: ServicesLeagueWeekMetrics;
    points_after?: number;
    points_before?: number;
    public_profile_id?: number;
    rules_version?: number;
    user_id?: number;
    week_end?: string;
    week_start?: string;
}
export interface ServicesLeaguePointCheckPublicCriterion {
    key?: string;
    passed?: boolean;
}
export interface ServicesLeaguePointCheckPublicItem {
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
    biggest_loss?: string;
    biggest_win?: string;
    gross_loss?: string;
    gross_win?: string;
    median_stake?: string;
    net_profit?: string;
    trades?: number;
    volume?: string;
}
export interface ServicesLoadBoardResponseChunk {
    effectiveGroupBy?: string;
    errors?: string;
    groupByAuto?: boolean;
    meta?: ServicesWidgetMeta;
    serverData?: string;
    widget?: ServicesWidget;
    widget_id?: number;
}
export declare enum ServicesLoadLevel {
    LoadLevelNone = "empty",
    LoadLevelLow = "low",
    LoadLevelMed = "med",
    LoadLevelHigh = "high",
    LoadLevelCritical = "critical"
}
export declare enum ServicesLocale {
    LocaleRu = "ru",
    LocaleEn = "en",
    LocaleUa = "ua",
    LocaleEs = "es",
    LocalePt = "pt",
    LocaleTr = "tr",
    LocaleId = "id",
    LocaleZh = "zh"
}
export interface ServicesMarket {
    base: string;
    coin: string;
    decimals_max: number;
    exchange_id: ServicesExchangeID;
    instrument_id?: string;
    kind: "spot" | "perp";
    quote: string;
    symbol: string;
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
export declare enum ServicesMembership {
    LEVEL_NOVICE = "novice",
    LEVEL_NOVICE_PLUS = "novice_plus",
    LEVEL_TRADER = "trader",
    LEVEL_PRO = "pro",
    OWNER = "owner",
    ADMIN = "administrator",
    SUPPORT = "support",
    DEFAULT_MEMBERSHIP = "novice"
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
export declare enum ServicesNoteType {
    NoteTypeMonth = 4,
    NoteTypeWeek = 3,
    NoteTypeDay = 2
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
export declare enum ServicesNotificationTemplateHideTMM {
    NotificationTemplateHideTMMDefault = 0,
    NotificationTemplateHideTMMEnabled = 1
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
export declare enum ServicesOrderSide {
    OrderBuy = "BUY",
    OrderSell = "SELL",
    OrderFunding = "FUNDING",
    OrderLiquidation = "LIQUIDATION"
}
export declare enum ServicesOrderType {
    OrderTypeLimit = "LIMIT",
    OrderTypeMarket = "MARKET",
    OrderTypeFunding = "FUNDING",
    OrderTypeLiquidation = "LIQUIDATION",
    OrderTypeConvert = "CONVERT"
}
export declare enum ServicesOrigType {
    OrderOrigTypeReverse = "REVERSE",
    OrderOrigTypeLiquidation = "LIQUIDATION"
}
export interface ServicesPaginationResponseArrayServicesFeedNotificationAdminListItem {
    current_page?: number;
    data?: ServicesFeedNotificationAdminListItem[];
    defaultSort?: boolean;
    last_page?: number;
    per_page?: number;
    per_page_limit?: number;
    sortBy?: string;
    sortDesc?: boolean;
    sort_fields?: string[];
    status?: string;
    total?: number;
}
export interface ServicesPaginationResponseArrayServicesFeedNotificationRawVote {
    current_page?: number;
    data?: ServicesFeedNotificationRawVote[];
    defaultSort?: boolean;
    last_page?: number;
    per_page?: number;
    per_page_limit?: number;
    sortBy?: string;
    sortDesc?: boolean;
    sort_fields?: string[];
    status?: string;
    total?: number;
}
export interface ServicesPaginationResponseArrayServicesFleetActivityDTO {
    current_page?: number;
    data?: ServicesFleetActivityDTO[];
    defaultSort?: boolean;
    last_page?: number;
    per_page?: number;
    per_page_limit?: number;
    sortBy?: string;
    sortDesc?: boolean;
    sort_fields?: string[];
    status?: string;
    total?: number;
}
export interface ServicesPaginationResponseArrayServicesNotificationTemplate {
    current_page?: number;
    data?: ServicesNotificationTemplate[];
    defaultSort?: boolean;
    last_page?: number;
    per_page?: number;
    per_page_limit?: number;
    sortBy?: string;
    sortDesc?: boolean;
    sort_fields?: string[];
    status?: string;
    total?: number;
}
export interface ServicesPaginationResponseArrayServicesTeamMember {
    current_page?: number;
    data?: ServicesTeamMember[];
    defaultSort?: boolean;
    last_page?: number;
    per_page?: number;
    per_page_limit?: number;
    sortBy?: string;
    sortDesc?: boolean;
    sort_fields?: string[];
    status?: string;
    total?: number;
}
export interface ServicesPaginationResponseArrayServicesTransaction {
    current_page?: number;
    data?: ServicesTransaction[];
    defaultSort?: boolean;
    last_page?: number;
    per_page?: number;
    per_page_limit?: number;
    sortBy?: string;
    sortDesc?: boolean;
    sort_fields?: string[];
    status?: string;
    total?: number;
}
export declare enum ServicesPartnerID {
    PARTNER_ID_NONE = -1,
    PARTNER_ID_WLC = 1,
    PARTNER_ID_TIGER = 2
}
export interface ServicesPaymentGateway {
    blocked_levels: ServicesMembership[];
    coin?: string;
    enabled?: boolean;
    id?: string;
    kind?: string;
    min_amount?: string;
    network?: string;
    network_label?: string;
}
export declare enum ServicesPromoCodeAction {
    PromoCodeActionExtend = "extend",
    PromoCodeActionUpgrade = "upgrade"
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
    hide_trades_extra?: number;
    id?: number;
    indexable?: boolean;
    instagram?: string;
    is_demo?: boolean;
    layout?: ServicesPublicProfileLayout[];
    league?: ServicesTopLeague;
    league_progress?: number;
    show_pnl?: number;
    show_roi?: number;
    show_trades?: ServicesPublicProfileShowTrades;
    show_trades_interval?: number;
    start_at?: number;
    status?: ServicesPublicProfileStatus;
    telegram?: string;
    top_trader_api_key_id?: number;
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
    effectiveGroupBy?: string;
    errors?: string[];
    groupByAuto?: boolean;
    h?: number;
    i?: number;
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
export declare enum ServicesPublicProfileShowTrades {
    PublicProfileShowTradesDisabled = 0,
    PublicProfileShowTradesAll = 1,
    PublicProfileShowTradesOnlyClosed = 2,
    PublicProfileShowTradesOnlyOpened = 3
}
export interface ServicesPublicProfileStats {
    average_duration?: number;
    count_api_keys?: number;
    filter_vocabulary?: ServicesPublicFilterVocabulary;
    from?: string;
    hidden_data?: boolean;
    last_update_at?: number;
    layout?: ServicesPublicProfileLayout[];
    long_short_ratio?: number;
    profit_factor?: number;
    trade_count?: number;
}
export declare enum ServicesPublicProfileStatus {
    PublicProfileStatusON = 1,
    PublicProfileStatusOFF = 2,
    PublicProfileStatusBAN = 3
}
export interface ServicesPublicStats {
    api_keys_connecting?: Record<string, ServicesLoadLevel>;
    api_keys_connecting_queue?: Record<string, ServicesLoadLevel>;
    trade_processing?: Record<string, ServicesLoadLevel>;
    trade_processing_queue?: Record<string, ServicesLoadLevel>;
    ws_queue?: ServicesLoadLevel;
}
export interface ServicesPulseBenchmark {
    rank?: number;
    symbol?: string;
    trader_share_pct?: number;
}
export interface ServicesPulseBoard {
    benchmark?: ServicesPulseBenchmark;
    diffuse?: boolean;
    new_entrants?: number;
    top_by_traders?: ServicesPulseCoin[];
    top_by_trades?: ServicesPulseCoin[];
}
export interface ServicesPulseBucket {
    bucket?: string;
    trade_share_pct?: number;
    win_rate_pct?: number;
}
export interface ServicesPulseCoin {
    rank?: number;
    symbol?: string;
    trade_share_pct?: number;
    trader_share_pct?: number;
}
export interface ServicesPulseWeek {
    board?: ServicesPulseBoard;
    generated_at?: string;
    holding?: ServicesPulseBucket[];
    sentiment?: {
        long_pct?: number;
    };
    totals?: {
        distinct_symbols?: number;
        trades?: number;
    };
    week_end?: string;
    week_start?: string;
}
export interface ServicesReferralDashboard {
    active_30d_referrals?: number;
    available_balance?: string;
    commission_tiers?: ServicesReferralTierInfo[];
    current_tier_index?: number;
    current_tier_rate?: number;
    earned_this_month?: string;
    earning_referrals?: number;
    earnings?: ServicesReferralEarning[];
    earnings_by_month?: ServicesReferralMonthAmount[];
    lifetime_earned?: string;
    min_withdrawal?: number;
    next_tier_threshold?: number;
    partner_rate?: boolean;
    paying_referrals?: number;
    pending_balance?: string;
    projected_by_month?: ServicesReferralMonthAmount[];
    projected_total?: string;
    referrals?: ServicesReferralRefereeInfo[];
    spent_total?: string;
    withdrawals?: ServicesReferralWithdrawal[];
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
export declare enum ServicesReferralEarningStatus {
    ReferralEarningPending = "pending",
    ReferralEarningAvailable = "available",
    ReferralEarningReversed = "reversed"
}
export interface ServicesReferralMonthAmount {
    amount?: string;
    month?: string;
}
export declare enum ServicesReferralRefereeEarningStatus {
    ReferralRefereeNotPaying = "not_paying",
    ReferralRefereeEarning = "earning",
    ReferralRefereeLapsed = "lapsed",
    ReferralRefereeEnded = "ended"
}
export interface ServicesReferralRefereeInfo {
    active_30d?: boolean;
    cycle_months?: number | null;
    earned?: string;
    earning_status?: ServicesReferralRefereeEarningStatus;
    joined_at?: string;
    paid?: boolean;
    plan?: "novice_plus" | "trader" | "pro" | null;
    status?: string;
    uid?: number;
    window_end?: string | null;
}
export declare enum ServicesReferralReversalReason {
    ReferralReversalRefund = "refund",
    ReferralReversalAbuseDupe = "abuse_duplicate_account"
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
export declare enum ServicesReferralWithdrawalStatus {
    ReferralWithdrawalRequested = "requested",
    ReferralWithdrawalApproved = "approved",
    ReferralWithdrawalPaid = "paid",
    ReferralWithdrawalRejected = "rejected"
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
    count_daily_viol?: number;
    count_lev_viol?: number;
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
export declare enum ServicesRiskManagementLogType {
    RiskManagementLogTypeTradeLoss = 1,
    RiskManagementLogTypeTradeLeverage = 2,
    RiskManagementLogTypeDayLoss = 3,
    RiskManagementLogTypeTradeLossUSD = 4,
    RiskManagementLogTypeDayLossUSD = 5
}
export interface ServicesRiskManagementPagination {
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
export declare enum ServicesShortUrlModelType {
    ShortUrlModelTypeTrade = "Trade",
    ShortUrlModelTypeTradeGroup = "TradeGroup",
    ShortUrlModelTypeDashboard = "Dashboard",
    ShortUrlModelTypeDashboardLayout = "DashboardLayout"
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
export declare enum ServicesStripeBillingCycle {
    StripeBillingCycleMonthly = 1,
    StripeBillingCycleHalfYearly = 2,
    StripeBillingCycleYearly = 3
}
export interface ServicesStripeRenewalCash {
    applied?: ServicesStripeRenewalCashApplied;
    eligible?: boolean;
    max_applicable?: string;
    next_amount?: string;
    next_payment_at?: string;
    reason?: string;
}
export interface ServicesStripeRenewalCashApplied {
    amount?: string;
    created_at?: string;
    placed?: boolean;
}
export declare enum ServicesStripeSubscriptionStatus {
    StripeSubscriptionStatusDisabled = 0,
    StripeSubscriptionStatusActive = 1,
    StripeSubscriptionStatusPastDue = 2,
    StripeSubscriptionStatusCanceled = 3,
    StripeSubscriptionStatusUnpaid = 4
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
export declare enum ServicesStudentStatus {
    StudentStatusRequest = 0,
    StudentStatusAccepted = 1,
    StudentStatusRejected = 2
}
export interface ServicesTag {
    color_bg?: string;
    column?: ServicesTagColumn;
    id?: number;
    is_group?: number;
    name?: string;
    score?: number;
    tags?: ServicesTag[];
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
export declare enum ServicesTagCategoryScope {
    TagCategoryScopeTrade = 1,
    TagCategoryScopeNote = 2
}
export declare enum ServicesTagColumn {
    TagColumnEntryReason = 1,
    TagColumnExitReason = 2,
    TagColumnConclusion = 3,
    TagColumnAny = 0,
    TagCategoryCustomMin = 10,
    TagCategoryCustomMax = 127
}
export interface ServicesTagFilterGroup {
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
export declare enum ServicesTeamMemberShowPnl {
    ShowPnlDisabled = 1,
    ShowPnlEnabled = 2
}
export declare enum ServicesTeamMemberStatus {
    TeamMemberStatusPending = 1,
    TeamMemberStatusActive = 2,
    TeamMemberStatusDeclined = 3,
    TeamMemberStatusRevoked = 4
}
export interface ServicesTeamMembersSSEPayload {
    team_id: number;
}
export interface ServicesTeamPolicySSEPayload {
    share_rev: number;
    team_id: number;
    trade_id?: number;
    user_id: number;
}
export interface ServicesTeamRefreshSSEPayload {
    team_id: number;
    user_id: number;
}
export declare enum ServicesTeamRequiredShowPnl {
    TeamRequiredShowPnlNo = 1,
    TeamRequiredShowPnlYes = 2
}
export interface ServicesTeamResyncSSEPayload {
    team_id: number;
}
export interface ServicesTeamShareModeSSEPayload {
    mode: 0 | 1 | 2;
    share_rev: number;
    team_id: number;
}
export declare enum ServicesTeamStatus {
    TeamStatusPublic = 1,
    TeamStatusPrivate = 2,
    TeamStatusClosed = 3,
    TeamStatusBlocked = 4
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
export declare enum ServicesTeamTopPeriod {
    TeamTopPeriodToday = "today",
    TeamTopPeriodYesterday = "yesterday",
    TeamTopPeriod7Days = "7days",
    TeamTopPeriod14Days = "14days",
    TeamTopPeriod30Days = "30days",
    TeamTopPeriodCustom = "custom"
}
export declare enum ServicesTeamTopType {
    TeamTopTypePnl = "pnl",
    TeamTopTypePercent = "percent",
    TeamTopTypeVolume = "volume"
}
export interface ServicesTeamTradeSSEPayload {
    kind: "opened" | "updated" | "closed" | "deleted" | "shared";
    open_delta: number;
    share_rev: number;
    team_id: number;
    trade: ServicesTeamviewTrade;
    useq: number;
}
export interface ServicesTeamWatchReadySSEPayload {
    tab_id: string;
    team_id: number;
}
export interface ServicesTeamWatchSSEPayload {
    rev: number;
    team_id: number;
    user_id: number;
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
    created_at: number;
    exchange_ids: ServicesExchangeID[];
    id: number;
    note: string;
    notify: boolean;
    seen: boolean;
    symbol: string;
    team_id: number;
    user_color: string;
    user_id: number;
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
    member_colors: string[];
    members_count: number;
    my_shared_count: number;
    my_status: "none" | "pending" | "active" | "declined" | "revoked";
    owner_name: string;
    team_id: number;
    team_image_url?: string;
    team_name: string;
}
export interface ServicesTeamviewLimitsResponse {
    mine: ServicesTeamviewMyLimits;
    plans: ServicesTeamviewPlanLimit[];
}
export interface ServicesTeamviewMember {
    avatar_url?: string;
    color: string;
    is_owner: boolean;
    joined_at: number;
    last_trade_at: number;
    masked_email?: string;
    name: string;
    open_trades: number;
    open_trades_useq: number;
    removed_at?: number;
    requested_at: number;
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
export declare enum ServicesTeamviewMemberStatus {
    TeamviewMemberStatusActive = "active",
    TeamviewMemberStatusPending = "pending",
    TeamviewMemberStatusDeclined = "declined"
}
export interface ServicesTeamviewMyLimits {
    plan: "novice" | "novice_plus" | "trader" | "pro";
    teams_limit?: number | null;
    teams_owned: number;
}
export declare enum ServicesTeamviewMyStatus {
    TeamviewMyStatusNone = "none",
    TeamviewMyStatusPending = "pending",
    TeamviewMyStatusActive = "active",
    TeamviewMyStatusDeclined = "declined",
    TeamviewMyStatusRevoked = "revoked"
}
export interface ServicesTeamviewOverlay {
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
    fees: string;
    net_profit: string;
    qty: string;
    volume: string;
}
export interface ServicesTeamviewPlanLimit {
    plan: "novice" | "novice_plus" | "trader" | "pro";
    seats: number;
    teams?: number | null;
}
export interface ServicesTeamviewProducerAck {
    epoch: number;
    seq: number;
}
export declare enum ServicesTeamviewRole {
    TeamviewRoleOwner = "owner",
    TeamviewRoleMember = "member"
}
export interface ServicesTeamviewSSEEventCatalog {
    "team-alert"?: ServicesTeamAlertSSEPayload;
    "team-drawing"?: ServicesTeamDrawingSSEPayload;
    "team-drawing-op"?: ServicesTeamDrawingOpSSEPayload;
    "team-members"?: ServicesTeamMembersSSEPayload;
    "team-policy"?: ServicesTeamPolicySSEPayload;
    "team-refresh"?: ServicesTeamRefreshSSEPayload;
    "team-resync"?: ServicesTeamResyncSSEPayload;
    "team-share-mode"?: ServicesTeamShareModeSSEPayload;
    "team-trade"?: ServicesTeamTradeSSEPayload;
    "team-watch"?: ServicesTeamWatchSSEPayload;
    "team-watch-ready"?: ServicesTeamWatchReadySSEPayload;
    "trade-share"?: ServicesTradeShareSSEPayload;
}
export interface ServicesTeamviewShareModeResult {
    mode: 0 | 1 | 2;
    share_rev: number;
    team_id: number;
}
export interface ServicesTeamviewTeam {
    id: number;
    image_url?: string;
    invite_code: string;
    members_count: number;
    my_share_mode: 0 | 1 | 2;
    my_share_rev: number;
    name: string;
    owner_id: number;
    owner_name: string;
    owner_plan: "novice" | "novice_plus" | "trader" | "pro";
    pending_count: number;
    role: "owner" | "member";
    seats_limit: number;
}
export interface ServicesTeamviewTeamDetail {
    members: ServicesTeamviewMember[];
    team: ServicesTeamviewTeam;
    viewer_ghost: boolean;
}
export interface ServicesTeamviewTrade {
    api_key_id: number;
    close_time: number;
    coin: string;
    entry_price: string;
    exchange_id: ServicesExchangeID;
    exit_price: string;
    fills?: ServicesTeamviewTradeFill[];
    fills_trimmed?: boolean;
    id: number;
    is_inverse: boolean;
    key: string;
    leverage: string;
    net_profit?: string;
    note?: string;
    open_time: number;
    percent: string;
    real_exchange_id: ServicesExchangeID;
    realized_avg_exit: string;
    remaining_fraction: string;
    rev: number;
    share_updated_rev?: number;
    shared?: boolean;
    side: ServicesTradeSide;
    spot: boolean;
    symbol: string;
    user_id: number;
}
export interface ServicesTeamviewTradeDetail {
    fills: ServicesTeamviewFill[];
    own?: ServicesTeamviewOwnTradeExtras;
    share_rev: number;
    trade: ServicesTeamviewTrade;
    trade_extra?: ServicesTradeExtra;
}
export declare enum ServicesTeamviewTradeEventKind {
    TeamviewTradeOpened = "opened",
    TeamviewTradeUpdated = "updated",
    TeamviewTradeClosed = "closed",
    TeamviewTradeDeleted = "deleted",
    TeamviewTradeShared = "shared"
}
export interface ServicesTeamviewTradeFill {
    price: string;
    side: "BUY" | "SELL";
    time: number;
}
export interface ServicesTeamviewTradeShare {
    note: string;
    shared: boolean;
    trade_id: number;
    updated_rev: number;
}
export interface ServicesTeamviewTradesResponse {
    cursor?: string;
    members: ServicesTeamviewMember[];
    trades: ServicesTeamviewTrade[];
    truncated: boolean;
    useq: Record<string, number>;
}
export interface ServicesTeamviewWatchLease {
    expires_at: number;
    tab_id: string;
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
    open_template_id?: number;
    privacy_mode?: boolean;
    provider?: ServicesBaseConnectionProvider;
    risk_notification?: boolean;
    status?: ServicesConnectionStatus;
    updated_at?: string;
    user_id?: number;
    username?: string;
}
export interface ServicesTickerFilters {
    Dated?: boolean;
    Inactive?: boolean;
    NonCrypto?: boolean;
    baseCurrency?: string;
    decimalsMax?: number;
    display_name?: string;
    instrumentID?: string;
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
export declare enum ServicesTopLeague {
    TopLeagueMoon = 1,
    TopLeagueStar = 2,
    TopLeagueInterstellar = 3,
    TopLeagueGalaxy = 4,
    TopLeagueSpacePirates = 5,
    TopLeagueSpaceDroids = 6,
    TopLeagueDefault = 7,
    TopLeaguePRO = 8
}
export declare enum ServicesTopType {
    TopTypeDay = 1,
    TopTypeMonth = 2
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
    dip_before_peak_pct?: string;
    display_name?: string;
    duration?: number;
    entry_legs?: number;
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
    orders?: ServicesOrder[];
    peak_qty?: string;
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
    note?: ServicesUserNote;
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
export declare enum ServicesTradeDurationType {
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
    TradeDurationTypeYTD = "ytd"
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
    natr5m14?: number;
    priceRange12h?: number;
    priceRange15m?: number;
    priceRange1h?: number;
    priceRange1m?: number;
    priceRange24h?: number;
    priceRange2h?: number;
    priceRange30m?: number;
    priceRange4h?: number;
    priceRange5m?: number;
    priceRange6h?: number;
    trades12h?: number;
    trades15m?: number;
    trades1h?: number;
    trades1m?: number;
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
export declare enum ServicesTradeExtraInfoFilter {
    TradeExtraInfoFilterEntryReasonsEmpty = "tags:empty",
    TradeExtraInfoFilterEntryReasonsNotEmpty = "tags:not-empty",
    TradeExtraInfoFilterConclusionEmpty = "conclusion:empty",
    TradeExtraInfoFilterConclusionNotEmpty = "conclusion:not-empty",
    TradeExtraInfoFilterDescEmpty = "desc:empty",
    TradeExtraInfoFilterDescNotEmpty = "desc:not-empty",
    TradeExtraInfoFilterMentorNoteEmpty = "mentor_note:empty",
    TradeExtraInfoFilterMentorNoteNotEmpty = "mentor_note:not-empty"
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
    screenerAlignedBetween?: string;
    screener_metric?: string;
    side?: string;
    state?: ServicesTradeState;
    symbol?: string[];
    symbol_params?: string;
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
export declare enum ServicesTradeGroupBy {
    TradeGroupByMinute = "minute",
    TradeGroupByHour = "hour",
    TradeGroupByMonth = "month",
    TradeGroupByDate = "date",
    TradeGroupByWeek = "week"
}
export declare enum ServicesTradeMultiplier {
    TradeMultiplier1 = 0,
    TradeMultiplier1000 = 1,
    TradeMultiplier10000 = 2,
    TradeMultiplier100000 = 3,
    TradeMultiplier1000000 = 4
}
export declare enum ServicesTradeProcess {
    TradeUnprocessed = 0,
    TradePartiallyProcessed = 1,
    TradeProcessFailed = 2,
    TradeProcessCompleted = 3
}
export interface ServicesTradeSSEPayload {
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
    dip_before_peak_pct?: string;
    display_name?: string;
    duration?: number;
    entry_legs?: number;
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
    orders?: ServicesOrder[];
    orders_total?: number;
    peak_qty?: string;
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
export declare enum ServicesTradeSide {
    TradeLong = "LONG",
    TradeShort = "SHORT",
    TradeBoth = "BOTH"
}
export declare enum ServicesTradeState {
    TradeStateOpen = 1,
    TradeStateClosed = 2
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
export declare enum ServicesTradeTimeColumn {
    TradeOpenTime = "open_time",
    TradeCloseTime = "close_time"
}
export interface ServicesTraderviewWatch {
    coin: string;
    created_at: number;
    exchange_id: ServicesExchangeID;
    spot: boolean;
    symbol: string;
}
export interface ServicesTraderviewWatchList {
    rev: number;
    user_id: number;
    watches: ServicesTraderviewWatch[];
}
export interface ServicesTradesListPagination {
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
    network?: string;
    network_label?: string;
    payed?: string;
    source?: ServicesTransactionSource;
    status?: ServicesTransactionStatus;
    updated_at?: string;
    user_id?: number;
    valid_until?: number;
}
export interface ServicesTransactionQuote {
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
    referral_cash_applied?: string;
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
export declare enum ServicesTransactionQuoteLineType {
    TransactionQuoteLineTypeBase = "base",
    TransactionQuoteLineTypeDiscount = "discount",
    TransactionQuoteLineTypeCredit = "credit",
    TransactionQuoteLineTypeFee = "fee",
    TransactionQuoteLineTypeTotal = "total"
}
export declare enum ServicesTransactionQuoteType {
    TransactionQuoteTypePurchase = "purchase",
    TransactionQuoteTypeUpgrade = "upgrade"
}
export declare enum ServicesTransactionSource {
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
    TransactionSourceCICapital = "CICapital"
}
export declare enum ServicesTransactionStatus {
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
    TransactionStatusHeld = "held"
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
    date_from?: string;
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
export declare enum ServicesUserStartOfWeek {
    UserStartOfWeekSunday = "sunday",
    UserStartOfWeekMonday = "monday"
}
export declare enum ServicesUserStatus {
    UserStatusActive = 1,
    UserStatusBanned = 2,
    UserStatusEmailOnly = 3
}
export interface ServicesUserWithRelations {
    api_keys_list?: ServicesApiKey[];
    avatar?: ServicesFile;
    beta_features?: string[];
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
    has_api_keys?: boolean;
    history_available_from_ms?: number;
    history_window_days?: number;
    id?: number;
    invite_code?: string;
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
    referral_hashid?: string;
    referral_summary?: ServicesUserReferralSummary;
    referred_by?: number;
    risk_management?: ServicesRiskManagement[];
    risk_management_log?: ServicesRiskManagementLog[];
    session_reset_at?: number;
    shard_id?: number;
    start_of_week?: ServicesUserStartOfWeek;
    status?: ServicesUserStatus;
    stripe?: ServicesStripe;
    tag_categories?: ServicesTagCategory[];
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
    code?: "invalid_key" | "invalid_permissions" | "invalid_passphrase" | "key_not_read_only" | "key_expired" | "account_mode_changed" | "ip_restricted" | "rate_limited" | "exchange_unreachable" | "unknown";
    errors?: ServicesValidationErrors;
    exchange_id?: number;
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
    covered?: number;
    limit?: number;
    total?: number;
}
export interface ServicesWidgetCreateResponse {
    data?: ServicesWidget;
    effectiveGroupBy?: string;
    errors?: string[];
    groupByAuto?: boolean;
    meta?: ServicesWidgetMeta;
    serverData?: string;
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
export declare enum ServicesWidgetFiltersSortBy {
    WidgetFiltersSortByValueAsc = "value_asc",
    WidgetFiltersSortByValueDesc = "value_desc",
    WidgetFiltersSortByCountKeyDesc = "key_desc",
    WidgetFiltersSortByCountKeyAsc = "key_asc"
}
export interface ServicesWidgetMeta {
    coverage?: ServicesWidgetCoverage;
}
export interface ServicesWidgetPreviewResponse {
    effectiveGroupBy?: string;
    errors?: string[];
    groupByAuto?: boolean;
    meta?: ServicesWidgetMeta;
    serverData?: string;
}
export declare enum ServicesWidgetSource {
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
    WidgetSourceScreenerSplit = "screener_split"
}
export declare enum ServicesWidgetType {
    WidgetTypeChart = "chart",
    WidgetTypeNumber = "number",
    WidgetTypeCalendar = "calendar"
}
export declare enum ServicesWidgetType2 {
    WidgetType2Line = "line",
    WidgetType2LineStep = "line-step",
    WidgetType2LineSimple = "line-simple",
    WidgetType2Pie = "pie",
    WidgetType2Column = "column",
    WidgetType2TreeMap = "treemap",
    WidgetType2Bubble = "bubble",
    WidgetType2CandleStick = "candlestick"
}
export interface ServicesWindowTrade {
    api_key_id: number;
    close_time: number;
    exchange_id: ServicesExchangeID;
    id: number;
    key_deleted: boolean;
    key_name: string;
    net_profit: string;
    open_time: number;
    real_exchange_id: ServicesExchangeID;
    symbol: string;
    trade_extra?: ServicesTradeExtra;
}
export interface ServicesTransactionProrationContribution {
    amount?: string;
    end_at?: number;
    level?: ServicesMembership;
    start_at?: number;
    transaction_id?: number;
}
//# sourceMappingURL=data-contracts.d.ts.map
import { ControllersApiErrorResponse, ControllersApiSuccessArrayServicesLeaguePointCheckPublicItem, ControllersApiSuccessArrayServicesReferralWithdrawal, ControllersApiSuccessNoData, ControllersApiSuccessResponse, ControllersApiSuccessServicesPromoCodeApplyResult, ControllersApiSuccessServicesPromoCodePreview, ControllersApiSuccessServicesReferralDashboard, ControllersApiSuccessServicesReferralWithdrawal, ControllersApiSuccessServicesStripeRenewalCash, ControllersApiWarningResponse, ControllersBulkSignUpSuccessResponse, ControllersLoginSuccessResponse, ControllersPublicProfileResponse, ControllersPublicProfileStatsResponse, ControllersPublicProfileTradesResponse, ControllersReferralSummaryResponse, ControllersTopTradersSuccessResponse, ControllersUnauthorizedResponse, DtoPasswordResetCredentials, DtoPromoCodeApplyForm, DtoPromoCodePreviewForm, DtoPublicProfileUpdateForm, DtoReferralStripeRenewalForm, DtoReferralWithdrawalCreateForm, DtoUserLanguage, DtoUserReferralCode, DtoUserTheme, DtoUserUpdateForm, ServicesGuideProgress, ServicesPublicProfileLayoutChunk, ServicesValidationErrorResponse } from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";
export declare class Users<SecurityDataType = unknown> extends HttpClient<SecurityDataType> {
    usersCreate: (payload: DtoUserUpdateForm, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersLoginSuccessResponse, ControllersApiErrorResponse | ServicesValidationErrorResponse>>;
    bulkCreateCreate: (payload: string[], params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersBulkSignUpSuccessResponse, ServicesValidationErrorResponse>>;
    cvizorTogglerCreate: (params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersApiSuccessResponse, ControllersApiErrorResponse>>;
    emailCreate: (payload: DtoPasswordResetCredentials, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersApiSuccessResponse, string | ControllersApiErrorResponse | ServicesValidationErrorResponse>>;
    guideCreate: (payload: ServicesGuideProgress, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersApiSuccessResponse, ServicesValidationErrorResponse>>;
    languageCreate: (payload: DtoUserLanguage, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersApiSuccessResponse, any>>;
    myPublicProfileList: (params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersPublicProfileResponse, any>>;
    myPublicProfileLoadList: (params?: RequestParams) => Promise<import("./http-client").HttpResponse<ServicesPublicProfileLayoutChunk, string | ControllersApiErrorResponse | ControllersUnauthorizedResponse>>;
    promoCodesApplyCreate: (payload: DtoPromoCodeApplyForm, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersApiSuccessServicesPromoCodeApplyResult, ControllersApiErrorResponse | ServicesValidationErrorResponse>>;
    promoCodesPreviewCreate: (payload: DtoPromoCodePreviewForm, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersApiSuccessServicesPromoCodePreview, ControllersApiErrorResponse | ServicesValidationErrorResponse>>;
    publicProfileCreate: (id: number, payload: DtoPublicProfileUpdateForm, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersApiSuccessResponse, ServicesValidationErrorResponse>>;
    publicStatsList: (query?: {
        durationType?: "today" | "1w" | "1m" | "30d" | "90d" | "ytd" | "past1y";
        start_at_date?: string;
    }, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersPublicProfileStatsResponse, ControllersApiErrorResponse | ControllersUnauthorizedResponse>>;
    publicTradesList: (query?: {
        page?: number;
        itemsPerPage?: number;
        symbol?: string;
        durationType?: "today" | "1w" | "1m" | "30d" | "90d" | "ytd" | "past1y";
        show_trades?: 0 | 1 | 2 | 3;
        show_trades_interval?: 0 | 1 | 7 | 30 | 90;
        hide_trades_extra?: 0 | 1;
        show_pnl?: 0 | 1;
        start_at_date?: string;
    }, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersPublicProfileTradesResponse, ControllersApiErrorResponse | ControllersApiWarningResponse | ControllersUnauthorizedResponse>>;
    publicDetail: (url: string, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersPublicProfileResponse, ControllersApiErrorResponse>>;
    publicStatsDetail: (url: string, query?: {
        durationType?: "today" | "1w" | "1m" | "30d" | "90d" | "ytd" | "past1y";
    }, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersPublicProfileStatsResponse, any>>;
    publicTradesDetail: (url: string, query?: {
        page?: number;
        itemsPerPage?: number;
        symbol?: string;
        durationType?: "today" | "1w" | "1m" | "30d" | "90d" | "ytd" | "past1y";
    }, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersPublicProfileTradesResponse, any>>;
    referralCodeCreate: (payload: DtoUserReferralCode, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersApiSuccessResponse, ServicesValidationErrorResponse>>;
    referralDashboardList: (params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersApiSuccessServicesReferralDashboard, ControllersApiErrorResponse | ControllersUnauthorizedResponse>>;
    referralStripeRenewalList: (params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersApiSuccessServicesStripeRenewalCash, ControllersApiErrorResponse | ControllersApiWarningResponse | ControllersUnauthorizedResponse>>;
    referralStripeRenewalCreate: (payload: DtoReferralStripeRenewalForm, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersApiSuccessServicesStripeRenewalCash, ControllersApiErrorResponse | ControllersApiWarningResponse | ControllersUnauthorizedResponse | ServicesValidationErrorResponse>>;
    referralStripeRenewalDelete: (params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersApiSuccessNoData, ControllersApiErrorResponse | ControllersApiWarningResponse | ControllersUnauthorizedResponse>>;
    referralWithdrawalsList: (params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersApiSuccessArrayServicesReferralWithdrawal, ControllersApiErrorResponse | ControllersUnauthorizedResponse>>;
    referralWithdrawalsCreate: (payload: DtoReferralWithdrawalCreateForm, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersApiSuccessServicesReferralWithdrawal, ControllersApiErrorResponse | ControllersApiWarningResponse | ControllersUnauthorizedResponse>>;
    themeCreate: (payload: DtoUserTheme, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersApiSuccessResponse, any>>;
    topTradersPointsLogList: (params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersApiSuccessArrayServicesLeaguePointCheckPublicItem, ControllersApiErrorResponse | ControllersUnauthorizedResponse>>;
    topTradersDetail: (league: number, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersTopTradersSuccessResponse, any>>;
    referralsSummaryDetail: (id: string, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersReferralSummaryResponse, any>>;
}
//# sourceMappingURL=Users.d.ts.map
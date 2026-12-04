import { ControllersApiErrorResponse, ControllersApiSuccessArrayServicesMarket, ControllersApiWarningResponse, ControllersExchangesListResponse, ControllersTickersLeanListResponse, ControllersTickersListResponse, ControllersUnauthorizedResponse, ServicesValidationErrorResponse } from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";
export declare class Exchanges<SecurityDataType = unknown> extends HttpClient<SecurityDataType> {
    exchangesList: (params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersExchangesListResponse, string | ControllersUnauthorizedResponse>>;
    marketsList: (params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersApiSuccessArrayServicesMarket, string | ControllersApiErrorResponse | ControllersApiWarningResponse | ControllersUnauthorizedResponse>>;
    tickersList: (params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersTickersListResponse, string | ControllersApiErrorResponse | ControllersUnauthorizedResponse>>;
    tickersLeanList: (query?: {
        user_id?: number;
    }, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersTickersLeanListResponse, string | ControllersApiErrorResponse | ControllersUnauthorizedResponse | ServicesValidationErrorResponse>>;
}
//# sourceMappingURL=Exchanges.d.ts.map
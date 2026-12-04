import { ControllersApiErrorResponse, ControllersApiSuccessServicesTraderviewWatchList, ControllersApiWarningResponse, ControllersUnauthorizedResponse, DtoTraderviewWatchForm, ServicesValidationErrorResponse } from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";
export declare class Traderview<SecurityDataType = unknown> extends HttpClient<SecurityDataType> {
    watchesList: (params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersApiSuccessServicesTraderviewWatchList, string | ControllersApiErrorResponse | ControllersApiWarningResponse | ControllersUnauthorizedResponse>>;
    watchesUpdate: (payload: DtoTraderviewWatchForm, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersApiSuccessServicesTraderviewWatchList, string | ControllersApiErrorResponse | ControllersApiWarningResponse | ControllersUnauthorizedResponse | ServicesValidationErrorResponse>>;
    watchesDelete: (query: {
        coin: string;
        spot: boolean;
    }, params?: RequestParams) => Promise<import("./http-client").HttpResponse<ControllersApiSuccessServicesTraderviewWatchList, string | ControllersApiErrorResponse | ControllersApiWarningResponse | ControllersUnauthorizedResponse | ServicesValidationErrorResponse>>;
}
//# sourceMappingURL=Traderview.d.ts.map
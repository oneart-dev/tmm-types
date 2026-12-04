import { ContentType, HttpClient } from "./http-client";
export class Traderview extends HttpClient {
    constructor() {
        super(...arguments);
        this.watchesList = (params = {}) => this.request({
            path: `/traderview/watches`,
            method: "GET",
            secure: true,
            format: "json",
            ...params,
        });
        this.watchesUpdate = (payload, params = {}) => this.request({
            path: `/traderview/watches`,
            method: "PUT",
            body: payload,
            secure: true,
            type: ContentType.Json,
            format: "json",
            ...params,
        });
        this.watchesDelete = (query, params = {}) => this.request({
            path: `/traderview/watches`,
            method: "DELETE",
            query: query,
            secure: true,
            format: "json",
            ...params,
        });
    }
}
//# sourceMappingURL=Traderview.js.map
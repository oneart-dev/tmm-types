import { ContentType, HttpClient } from "./http-client";
export class Teamview extends HttpClient {
    constructor() {
        super(...arguments);
        this.drawingOpsCreate = (payload, params = {}) => this.request({
            path: `/teamview/drawing-ops`,
            method: "POST",
            body: payload,
            secure: true,
            type: ContentType.Json,
            format: "json",
            ...params,
        });
        this.inviteDetail = (code, params = {}) => this.request({
            path: `/teamview/invite/${code}`,
            method: "GET",
            secure: true,
            format: "json",
            ...params,
        });
        this.inviteJoinCreate = (code, payload, params = {}) => this.request({
            path: `/teamview/invite/${code}/join`,
            method: "POST",
            body: payload,
            secure: true,
            type: ContentType.Json,
            format: "json",
            ...params,
        });
        this.limitsList = (params = {}) => this.request({
            path: `/teamview/limits`,
            method: "GET",
            secure: true,
            format: "json",
            ...params,
        });
        this.sseEventsList = (params = {}) => this.request({
            path: `/teamview/sse-events`,
            method: "GET",
            format: "json",
            ...params,
        });
        this.teamsList = (params = {}) => this.request({
            path: `/teamview/teams`,
            method: "GET",
            secure: true,
            format: "json",
            ...params,
        });
        this.teamsCreate = (payload, params = {}) => this.request({
            path: `/teamview/teams`,
            method: "POST",
            body: payload,
            secure: true,
            type: ContentType.Json,
            format: "json",
            ...params,
        });
        this.teamsDetail = (id, params = {}) => this.request({
            path: `/teamview/teams/${id}`,
            method: "GET",
            secure: true,
            format: "json",
            ...params,
        });
        this.teamsAlertsDetail = (id, query, params = {}) => this.request({
            path: `/teamview/teams/${id}/alerts`,
            method: "GET",
            query: query,
            secure: true,
            format: "json",
            ...params,
        });
        this.teamsAlertsCreate = (id, payload, params = {}) => this.request({
            path: `/teamview/teams/${id}/alerts`,
            method: "POST",
            body: payload,
            secure: true,
            type: ContentType.Json,
            format: "json",
            ...params,
        });
        this.teamsAlertsSeenCreate = (id, payload, params = {}) => this.request({
            path: `/teamview/teams/${id}/alerts/seen`,
            method: "POST",
            body: payload,
            secure: true,
            type: ContentType.Json,
            format: "json",
            ...params,
        });
        this.teamsAlertsUnseenCountDetail = (id, params = {}) => this.request({
            path: `/teamview/teams/${id}/alerts/unseen-count`,
            method: "GET",
            secure: true,
            format: "json",
            ...params,
        });
        this.teamsDrawingsDetail = (id, query, params = {}) => this.request({
            path: `/teamview/teams/${id}/drawings`,
            method: "GET",
            query: query,
            secure: true,
            format: "json",
            ...params,
        });
        this.teamsInviteEmailCreate = (id, payload, params = {}) => this.request({
            path: `/teamview/teams/${id}/invite-email`,
            method: "POST",
            body: payload,
            secure: true,
            type: ContentType.Json,
            format: "json",
            ...params,
        });
        this.teamsLeaveCreate = (id, params = {}) => this.request({
            path: `/teamview/teams/${id}/leave`,
            method: "POST",
            secure: true,
            format: "json",
            ...params,
        });
        this.teamsMeColorUpdate = (id, payload, params = {}) => this.request({
            path: `/teamview/teams/${id}/me/color`,
            method: "PUT",
            body: payload,
            secure: true,
            type: ContentType.Json,
            format: "json",
            ...params,
        });
        this.teamsMembersColorUpdate = (id, userId, payload, params = {}) => this.request({
            path: `/teamview/teams/${id}/members/${userId}/color`,
            method: "PUT",
            body: payload,
            secure: true,
            type: ContentType.Json,
            format: "json",
            ...params,
        });
        this.teamsMembersStatusCreate = (id, userId, payload, params = {}) => this.request({
            path: `/teamview/teams/${id}/members/${userId}/status`,
            method: "POST",
            body: payload,
            secure: true,
            type: ContentType.Json,
            format: "json",
            ...params,
        });
        this.teamsShareModeUpdate = (id, payload, params = {}) => this.request({
            path: `/teamview/teams/${id}/share-mode`,
            method: "PUT",
            body: payload,
            secure: true,
            type: ContentType.Json,
            format: "json",
            ...params,
        });
        this.teamsTradesDetail = (id, query, params = {}) => this.request({
            path: `/teamview/teams/${id}/trades`,
            method: "GET",
            query: query,
            secure: true,
            format: "json",
            ...params,
        });
        this.teamsTradesDetail2 = (id, userId, tradeId, params = {}) => this.request({
            path: `/teamview/teams/${id}/trades/${userId}/${tradeId}`,
            method: "GET",
            secure: true,
            format: "json",
            ...params,
        });
        this.teamsWatchesDetail = (id, params = {}) => this.request({
            path: `/teamview/teams/${id}/watches`,
            method: "GET",
            secure: true,
            format: "json",
            ...params,
        });
        this.tradesShareDetail = (tradeId, params = {}) => this.request({
            path: `/teamview/trades/${tradeId}/share`,
            method: "GET",
            secure: true,
            format: "json",
            ...params,
        });
        this.tradesShareUpdate = (tradeId, payload, params = {}) => this.request({
            path: `/teamview/trades/${tradeId}/share`,
            method: "PUT",
            body: payload,
            secure: true,
            type: ContentType.Json,
            format: "json",
            ...params,
        });
        this.tradesTeamNoteUpdate = (tradeId, payload, params = {}) => this.request({
            path: `/teamview/trades/${tradeId}/team-note`,
            method: "PUT",
            body: payload,
            secure: true,
            type: ContentType.Json,
            format: "json",
            ...params,
        });
        this.watchUpdate = (payload, params = {}) => this.request({
            path: `/teamview/watch`,
            method: "PUT",
            body: payload,
            secure: true,
            type: ContentType.Json,
            format: "json",
            ...params,
        });
    }
}
//# sourceMappingURL=Teamview.js.map
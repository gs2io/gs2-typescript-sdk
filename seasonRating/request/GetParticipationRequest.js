"use strict";
/*
Copyright 2016 Game Server Services, Inc. or its affiliates. All Rights
Reserved.

Licensed under the Apache License, Version 2.0 (the "License").
You may not use this file except in compliance with the License.
A copy of the License is located at

 http://www.apache.org/licenses/LICENSE-2.0

or in the "license" file accompanying this file. This file is distributed
on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either
express or implied. See the License for the specific language governing
permissions and limitations under the License.
 */
Object.defineProperty(exports, "__esModule", { value: true });
var GetParticipationRequest = /** @class */ (function () {
    function GetParticipationRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.accessToken = null;
        this.seasonName = null;
    }
    GetParticipationRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    GetParticipationRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetParticipationRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetParticipationRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    GetParticipationRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetParticipationRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetParticipationRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    GetParticipationRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetParticipationRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetParticipationRequest.prototype.getAccessToken = function () {
        return this.accessToken;
    };
    GetParticipationRequest.prototype.setAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    GetParticipationRequest.prototype.withAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    GetParticipationRequest.prototype.getSeasonName = function () {
        return this.seasonName;
    };
    GetParticipationRequest.prototype.setSeasonName = function (seasonName) {
        this.seasonName = seasonName;
        return this;
    };
    GetParticipationRequest.prototype.withSeasonName = function (seasonName) {
        this.seasonName = seasonName;
        return this;
    };
    GetParticipationRequest.fromDict = function (data) {
        return new GetParticipationRequest()
            .withNamespaceName(data["namespaceName"])
            .withAccessToken(data["accessToken"])
            .withSeasonName(data["seasonName"]);
    };
    GetParticipationRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "accessToken": this.getAccessToken(),
            "seasonName": this.getSeasonName(),
        };
    };
    return GetParticipationRequest;
}());
exports.default = GetParticipationRequest;
//# sourceMappingURL=GetParticipationRequest.js.map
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
var GetContributionRequest = /** @class */ (function () {
    function GetContributionRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.accessToken = null;
        this.counterName = null;
        this.targetId = null;
        this.season = null;
    }
    GetContributionRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    GetContributionRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetContributionRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetContributionRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    GetContributionRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetContributionRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetContributionRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    GetContributionRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetContributionRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetContributionRequest.prototype.getAccessToken = function () {
        return this.accessToken;
    };
    GetContributionRequest.prototype.setAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    GetContributionRequest.prototype.withAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    GetContributionRequest.prototype.getCounterName = function () {
        return this.counterName;
    };
    GetContributionRequest.prototype.setCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    GetContributionRequest.prototype.withCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    GetContributionRequest.prototype.getTargetId = function () {
        return this.targetId;
    };
    GetContributionRequest.prototype.setTargetId = function (targetId) {
        this.targetId = targetId;
        return this;
    };
    GetContributionRequest.prototype.withTargetId = function (targetId) {
        this.targetId = targetId;
        return this;
    };
    GetContributionRequest.prototype.getSeason = function () {
        return this.season;
    };
    GetContributionRequest.prototype.setSeason = function (season) {
        this.season = season;
        return this;
    };
    GetContributionRequest.prototype.withSeason = function (season) {
        this.season = season;
        return this;
    };
    GetContributionRequest.fromDict = function (data) {
        return new GetContributionRequest()
            .withNamespaceName(data["namespaceName"])
            .withAccessToken(data["accessToken"])
            .withCounterName(data["counterName"])
            .withTargetId(data["targetId"])
            .withSeason(data["season"]);
    };
    GetContributionRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "accessToken": this.getAccessToken(),
            "counterName": this.getCounterName(),
            "targetId": this.getTargetId(),
            "season": this.getSeason(),
        };
    };
    return GetContributionRequest;
}());
exports.default = GetContributionRequest;
//# sourceMappingURL=GetContributionRequest.js.map
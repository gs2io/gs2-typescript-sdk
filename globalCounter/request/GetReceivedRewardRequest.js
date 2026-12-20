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
var GetReceivedRewardRequest = /** @class */ (function () {
    function GetReceivedRewardRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.accessToken = null;
        this.counterName = null;
        this.targetId = null;
        this.season = null;
    }
    GetReceivedRewardRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    GetReceivedRewardRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetReceivedRewardRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetReceivedRewardRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    GetReceivedRewardRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetReceivedRewardRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetReceivedRewardRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    GetReceivedRewardRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetReceivedRewardRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetReceivedRewardRequest.prototype.getAccessToken = function () {
        return this.accessToken;
    };
    GetReceivedRewardRequest.prototype.setAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    GetReceivedRewardRequest.prototype.withAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    GetReceivedRewardRequest.prototype.getCounterName = function () {
        return this.counterName;
    };
    GetReceivedRewardRequest.prototype.setCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    GetReceivedRewardRequest.prototype.withCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    GetReceivedRewardRequest.prototype.getTargetId = function () {
        return this.targetId;
    };
    GetReceivedRewardRequest.prototype.setTargetId = function (targetId) {
        this.targetId = targetId;
        return this;
    };
    GetReceivedRewardRequest.prototype.withTargetId = function (targetId) {
        this.targetId = targetId;
        return this;
    };
    GetReceivedRewardRequest.prototype.getSeason = function () {
        return this.season;
    };
    GetReceivedRewardRequest.prototype.setSeason = function (season) {
        this.season = season;
        return this;
    };
    GetReceivedRewardRequest.prototype.withSeason = function (season) {
        this.season = season;
        return this;
    };
    GetReceivedRewardRequest.fromDict = function (data) {
        return new GetReceivedRewardRequest()
            .withNamespaceName(data["namespaceName"])
            .withAccessToken(data["accessToken"])
            .withCounterName(data["counterName"])
            .withTargetId(data["targetId"])
            .withSeason(data["season"]);
    };
    GetReceivedRewardRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "accessToken": this.getAccessToken(),
            "counterName": this.getCounterName(),
            "targetId": this.getTargetId(),
            "season": this.getSeason(),
        };
    };
    return GetReceivedRewardRequest;
}());
exports.default = GetReceivedRewardRequest;
//# sourceMappingURL=GetReceivedRewardRequest.js.map
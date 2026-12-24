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
var ResetRankingRequest = /** @class */ (function () {
    function ResetRankingRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.rankingType = null;
        this.rankingName = null;
        this.season = null;
    }
    ResetRankingRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    ResetRankingRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    ResetRankingRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    ResetRankingRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    ResetRankingRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    ResetRankingRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    ResetRankingRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    ResetRankingRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    ResetRankingRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    ResetRankingRequest.prototype.getRankingType = function () {
        return this.rankingType;
    };
    ResetRankingRequest.prototype.setRankingType = function (rankingType) {
        this.rankingType = rankingType;
        return this;
    };
    ResetRankingRequest.prototype.withRankingType = function (rankingType) {
        this.rankingType = rankingType;
        return this;
    };
    ResetRankingRequest.prototype.getRankingName = function () {
        return this.rankingName;
    };
    ResetRankingRequest.prototype.setRankingName = function (rankingName) {
        this.rankingName = rankingName;
        return this;
    };
    ResetRankingRequest.prototype.withRankingName = function (rankingName) {
        this.rankingName = rankingName;
        return this;
    };
    ResetRankingRequest.prototype.getSeason = function () {
        return this.season;
    };
    ResetRankingRequest.prototype.setSeason = function (season) {
        this.season = season;
        return this;
    };
    ResetRankingRequest.prototype.withSeason = function (season) {
        this.season = season;
        return this;
    };
    ResetRankingRequest.fromDict = function (data) {
        return new ResetRankingRequest()
            .withNamespaceName(data["namespaceName"])
            .withRankingType(data["rankingType"])
            .withRankingName(data["rankingName"])
            .withSeason(data["season"]);
    };
    ResetRankingRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "rankingType": this.getRankingType(),
            "rankingName": this.getRankingName(),
            "season": this.getSeason(),
        };
    };
    return ResetRankingRequest;
}());
exports.default = ResetRankingRequest;
//# sourceMappingURL=ResetRankingRequest.js.map
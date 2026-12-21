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
var GetReceivedSeasonRewardByUserIdRequest = /** @class */ (function () {
    function GetReceivedSeasonRewardByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.seasonName = null;
        this.timeOffsetToken = null;
    }
    GetReceivedSeasonRewardByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    GetReceivedSeasonRewardByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetReceivedSeasonRewardByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetReceivedSeasonRewardByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    GetReceivedSeasonRewardByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetReceivedSeasonRewardByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetReceivedSeasonRewardByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    GetReceivedSeasonRewardByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetReceivedSeasonRewardByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetReceivedSeasonRewardByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    GetReceivedSeasonRewardByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    GetReceivedSeasonRewardByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    GetReceivedSeasonRewardByUserIdRequest.prototype.getSeasonName = function () {
        return this.seasonName;
    };
    GetReceivedSeasonRewardByUserIdRequest.prototype.setSeasonName = function (seasonName) {
        this.seasonName = seasonName;
        return this;
    };
    GetReceivedSeasonRewardByUserIdRequest.prototype.withSeasonName = function (seasonName) {
        this.seasonName = seasonName;
        return this;
    };
    GetReceivedSeasonRewardByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    GetReceivedSeasonRewardByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    GetReceivedSeasonRewardByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    GetReceivedSeasonRewardByUserIdRequest.fromDict = function (data) {
        return new GetReceivedSeasonRewardByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withSeasonName(data["seasonName"])
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    GetReceivedSeasonRewardByUserIdRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "seasonName": this.getSeasonName(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return GetReceivedSeasonRewardByUserIdRequest;
}());
exports.default = GetReceivedSeasonRewardByUserIdRequest;
//# sourceMappingURL=GetReceivedSeasonRewardByUserIdRequest.js.map
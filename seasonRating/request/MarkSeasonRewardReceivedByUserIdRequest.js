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
var MarkSeasonRewardReceivedByUserIdRequest = /** @class */ (function () {
    function MarkSeasonRewardReceivedByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.seasonName = null;
        this.timeOffsetToken = null;
        this.duplicationAvoider = null;
    }
    MarkSeasonRewardReceivedByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.getSeasonName = function () {
        return this.seasonName;
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.setSeasonName = function (seasonName) {
        this.seasonName = seasonName;
        return this;
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.withSeasonName = function (seasonName) {
        this.seasonName = seasonName;
        return this;
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    MarkSeasonRewardReceivedByUserIdRequest.fromDict = function (data) {
        return new MarkSeasonRewardReceivedByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withSeasonName(data["seasonName"])
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    MarkSeasonRewardReceivedByUserIdRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "seasonName": this.getSeasonName(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return MarkSeasonRewardReceivedByUserIdRequest;
}());
exports.default = MarkSeasonRewardReceivedByUserIdRequest;
//# sourceMappingURL=MarkSeasonRewardReceivedByUserIdRequest.js.map
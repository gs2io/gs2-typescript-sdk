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
var MarkReceivedByUserIdRequest = /** @class */ (function () {
    function MarkReceivedByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.counterName = null;
        this.targetId = null;
        this.season = null;
        this.threshold = null;
        this.timeOffsetToken = null;
        this.duplicationAvoider = null;
    }
    MarkReceivedByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    MarkReceivedByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    MarkReceivedByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    MarkReceivedByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    MarkReceivedByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    MarkReceivedByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    MarkReceivedByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    MarkReceivedByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    MarkReceivedByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    MarkReceivedByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    MarkReceivedByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    MarkReceivedByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    MarkReceivedByUserIdRequest.prototype.getCounterName = function () {
        return this.counterName;
    };
    MarkReceivedByUserIdRequest.prototype.setCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    MarkReceivedByUserIdRequest.prototype.withCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    MarkReceivedByUserIdRequest.prototype.getTargetId = function () {
        return this.targetId;
    };
    MarkReceivedByUserIdRequest.prototype.setTargetId = function (targetId) {
        this.targetId = targetId;
        return this;
    };
    MarkReceivedByUserIdRequest.prototype.withTargetId = function (targetId) {
        this.targetId = targetId;
        return this;
    };
    MarkReceivedByUserIdRequest.prototype.getSeason = function () {
        return this.season;
    };
    MarkReceivedByUserIdRequest.prototype.setSeason = function (season) {
        this.season = season;
        return this;
    };
    MarkReceivedByUserIdRequest.prototype.withSeason = function (season) {
        this.season = season;
        return this;
    };
    MarkReceivedByUserIdRequest.prototype.getThreshold = function () {
        return this.threshold;
    };
    MarkReceivedByUserIdRequest.prototype.setThreshold = function (threshold) {
        this.threshold = threshold;
        return this;
    };
    MarkReceivedByUserIdRequest.prototype.withThreshold = function (threshold) {
        this.threshold = threshold;
        return this;
    };
    MarkReceivedByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    MarkReceivedByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    MarkReceivedByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    MarkReceivedByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    MarkReceivedByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    MarkReceivedByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    MarkReceivedByUserIdRequest.fromDict = function (data) {
        return new MarkReceivedByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withCounterName(data["counterName"])
            .withTargetId(data["targetId"])
            .withSeason(data["season"])
            .withThreshold(data["threshold"])
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    MarkReceivedByUserIdRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "counterName": this.getCounterName(),
            "targetId": this.getTargetId(),
            "season": this.getSeason(),
            "threshold": this.getThreshold(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return MarkReceivedByUserIdRequest;
}());
exports.default = MarkReceivedByUserIdRequest;
//# sourceMappingURL=MarkReceivedByUserIdRequest.js.map
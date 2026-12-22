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
var AcquireCampaignRewardByUserIdRequest = /** @class */ (function () {
    function AcquireCampaignRewardByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.code = null;
        this.timeOffsetToken = null;
        this.duplicationAvoider = null;
    }
    AcquireCampaignRewardByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    AcquireCampaignRewardByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    AcquireCampaignRewardByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    AcquireCampaignRewardByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    AcquireCampaignRewardByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    AcquireCampaignRewardByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    AcquireCampaignRewardByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    AcquireCampaignRewardByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    AcquireCampaignRewardByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    AcquireCampaignRewardByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    AcquireCampaignRewardByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    AcquireCampaignRewardByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    AcquireCampaignRewardByUserIdRequest.prototype.getCode = function () {
        return this.code;
    };
    AcquireCampaignRewardByUserIdRequest.prototype.setCode = function (code) {
        this.code = code;
        return this;
    };
    AcquireCampaignRewardByUserIdRequest.prototype.withCode = function (code) {
        this.code = code;
        return this;
    };
    AcquireCampaignRewardByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    AcquireCampaignRewardByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    AcquireCampaignRewardByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    AcquireCampaignRewardByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    AcquireCampaignRewardByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    AcquireCampaignRewardByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    AcquireCampaignRewardByUserIdRequest.fromDict = function (data) {
        return new AcquireCampaignRewardByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withCode(data["code"])
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    AcquireCampaignRewardByUserIdRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "code": this.getCode(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return AcquireCampaignRewardByUserIdRequest;
}());
exports.default = AcquireCampaignRewardByUserIdRequest;
//# sourceMappingURL=AcquireCampaignRewardByUserIdRequest.js.map
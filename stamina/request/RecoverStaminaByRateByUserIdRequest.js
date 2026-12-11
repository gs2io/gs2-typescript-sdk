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
var RecoverStaminaByRateByUserIdRequest = /** @class */ (function () {
    function RecoverStaminaByRateByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.staminaName = null;
        this.userId = null;
        this.recoverRate = null;
        this.timeOffsetToken = null;
        this.duplicationAvoider = null;
    }
    RecoverStaminaByRateByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.getStaminaName = function () {
        return this.staminaName;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.setStaminaName = function (staminaName) {
        this.staminaName = staminaName;
        return this;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.withStaminaName = function (staminaName) {
        this.staminaName = staminaName;
        return this;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.getRecoverRate = function () {
        return this.recoverRate;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.setRecoverRate = function (recoverRate) {
        this.recoverRate = recoverRate;
        return this;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.withRecoverRate = function (recoverRate) {
        this.recoverRate = recoverRate;
        return this;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    RecoverStaminaByRateByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    RecoverStaminaByRateByUserIdRequest.fromDict = function (data) {
        return new RecoverStaminaByRateByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withStaminaName(data["staminaName"])
            .withUserId(data["userId"])
            .withRecoverRate(data["recoverRate"])
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    RecoverStaminaByRateByUserIdRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "staminaName": this.getStaminaName(),
            "userId": this.getUserId(),
            "recoverRate": this.getRecoverRate(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return RecoverStaminaByRateByUserIdRequest;
}());
exports.default = RecoverStaminaByRateByUserIdRequest;
//# sourceMappingURL=RecoverStaminaByRateByUserIdRequest.js.map
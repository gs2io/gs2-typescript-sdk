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
var tslib_1 = require("tslib");
var Gs2StateMachine = tslib_1.__importStar(require("../model"));
var RestoreStatusByUserIdRequest = /** @class */ (function () {
    function RestoreStatusByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.status = null;
        this.ttlAt = null;
        this.timeOffsetToken = null;
        this.duplicationAvoider = null;
    }
    RestoreStatusByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    RestoreStatusByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    RestoreStatusByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    RestoreStatusByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    RestoreStatusByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    RestoreStatusByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    RestoreStatusByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    RestoreStatusByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    RestoreStatusByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    RestoreStatusByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    RestoreStatusByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    RestoreStatusByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    RestoreStatusByUserIdRequest.prototype.getStatus = function () {
        return this.status;
    };
    RestoreStatusByUserIdRequest.prototype.setStatus = function (status) {
        this.status = status;
        return this;
    };
    RestoreStatusByUserIdRequest.prototype.withStatus = function (status) {
        this.status = status;
        return this;
    };
    RestoreStatusByUserIdRequest.prototype.getTtlAt = function () {
        return this.ttlAt;
    };
    RestoreStatusByUserIdRequest.prototype.setTtlAt = function (ttlAt) {
        this.ttlAt = ttlAt;
        return this;
    };
    RestoreStatusByUserIdRequest.prototype.withTtlAt = function (ttlAt) {
        this.ttlAt = ttlAt;
        return this;
    };
    RestoreStatusByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    RestoreStatusByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    RestoreStatusByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    RestoreStatusByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    RestoreStatusByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    RestoreStatusByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    RestoreStatusByUserIdRequest.fromDict = function (data) {
        return new RestoreStatusByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withStatus(Gs2StateMachine.Status.fromDict(data["status"]))
            .withTtlAt(data["ttlAt"])
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    RestoreStatusByUserIdRequest.prototype.toDict = function () {
        var _a;
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "status": (_a = this.getStatus()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "ttlAt": this.getTtlAt(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return RestoreStatusByUserIdRequest;
}());
exports.default = RestoreStatusByUserIdRequest;
//# sourceMappingURL=RestoreStatusByUserIdRequest.js.map
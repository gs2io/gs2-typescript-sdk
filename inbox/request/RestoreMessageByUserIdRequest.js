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
var Gs2Inbox = tslib_1.__importStar(require("../model"));
var RestoreMessageByUserIdRequest = /** @class */ (function () {
    function RestoreMessageByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.message = null;
        this.timeOffsetToken = null;
        this.duplicationAvoider = null;
    }
    RestoreMessageByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    RestoreMessageByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    RestoreMessageByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    RestoreMessageByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    RestoreMessageByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    RestoreMessageByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    RestoreMessageByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    RestoreMessageByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    RestoreMessageByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    RestoreMessageByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    RestoreMessageByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    RestoreMessageByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    RestoreMessageByUserIdRequest.prototype.getMessage = function () {
        return this.message;
    };
    RestoreMessageByUserIdRequest.prototype.setMessage = function (message) {
        this.message = message;
        return this;
    };
    RestoreMessageByUserIdRequest.prototype.withMessage = function (message) {
        this.message = message;
        return this;
    };
    RestoreMessageByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    RestoreMessageByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    RestoreMessageByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    RestoreMessageByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    RestoreMessageByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    RestoreMessageByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    RestoreMessageByUserIdRequest.fromDict = function (data) {
        return new RestoreMessageByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withMessage(Gs2Inbox.Message.fromDict(data["message"]))
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    RestoreMessageByUserIdRequest.prototype.toDict = function () {
        var _a;
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "message": (_a = this.getMessage()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return RestoreMessageByUserIdRequest;
}());
exports.default = RestoreMessageByUserIdRequest;
//# sourceMappingURL=RestoreMessageByUserIdRequest.js.map
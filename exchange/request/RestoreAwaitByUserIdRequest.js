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
var Gs2Exchange = tslib_1.__importStar(require("../model"));
var RestoreAwaitByUserIdRequest = /** @class */ (function () {
    function RestoreAwaitByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.exchangeAwait = null;
        this.timeOffsetToken = null;
        this.duplicationAvoider = null;
    }
    RestoreAwaitByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    RestoreAwaitByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    RestoreAwaitByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    RestoreAwaitByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    RestoreAwaitByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    RestoreAwaitByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    RestoreAwaitByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    RestoreAwaitByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    RestoreAwaitByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    RestoreAwaitByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    RestoreAwaitByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    RestoreAwaitByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    RestoreAwaitByUserIdRequest.prototype.getExchangeAwait = function () {
        return this.exchangeAwait;
    };
    RestoreAwaitByUserIdRequest.prototype.setExchangeAwait = function (exchangeAwait) {
        this.exchangeAwait = exchangeAwait;
        return this;
    };
    RestoreAwaitByUserIdRequest.prototype.withExchangeAwait = function (exchangeAwait) {
        this.exchangeAwait = exchangeAwait;
        return this;
    };
    RestoreAwaitByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    RestoreAwaitByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    RestoreAwaitByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    RestoreAwaitByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    RestoreAwaitByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    RestoreAwaitByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    RestoreAwaitByUserIdRequest.fromDict = function (data) {
        return new RestoreAwaitByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withExchangeAwait(Gs2Exchange.Await.fromDict(data["exchangeAwait"]))
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    RestoreAwaitByUserIdRequest.prototype.toDict = function () {
        var _a;
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "exchangeAwait": (_a = this.getExchangeAwait()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return RestoreAwaitByUserIdRequest;
}());
exports.default = RestoreAwaitByUserIdRequest;
//# sourceMappingURL=RestoreAwaitByUserIdRequest.js.map
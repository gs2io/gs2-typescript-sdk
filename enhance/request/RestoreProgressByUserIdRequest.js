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
var Gs2Enhance = tslib_1.__importStar(require("../model"));
var RestoreProgressByUserIdRequest = /** @class */ (function () {
    function RestoreProgressByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.progress = null;
        this.timeOffsetToken = null;
        this.duplicationAvoider = null;
    }
    RestoreProgressByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    RestoreProgressByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    RestoreProgressByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    RestoreProgressByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    RestoreProgressByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    RestoreProgressByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    RestoreProgressByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    RestoreProgressByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    RestoreProgressByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    RestoreProgressByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    RestoreProgressByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    RestoreProgressByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    RestoreProgressByUserIdRequest.prototype.getProgress = function () {
        return this.progress;
    };
    RestoreProgressByUserIdRequest.prototype.setProgress = function (progress) {
        this.progress = progress;
        return this;
    };
    RestoreProgressByUserIdRequest.prototype.withProgress = function (progress) {
        this.progress = progress;
        return this;
    };
    RestoreProgressByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    RestoreProgressByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    RestoreProgressByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    RestoreProgressByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    RestoreProgressByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    RestoreProgressByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    RestoreProgressByUserIdRequest.fromDict = function (data) {
        return new RestoreProgressByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withProgress(Gs2Enhance.Progress.fromDict(data["progress"]))
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    RestoreProgressByUserIdRequest.prototype.toDict = function () {
        var _a;
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "progress": (_a = this.getProgress()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return RestoreProgressByUserIdRequest;
}());
exports.default = RestoreProgressByUserIdRequest;
//# sourceMappingURL=RestoreProgressByUserIdRequest.js.map
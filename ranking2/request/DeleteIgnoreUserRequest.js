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
var DeleteIgnoreUserRequest = /** @class */ (function () {
    function DeleteIgnoreUserRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.timeOffsetToken = null;
    }
    DeleteIgnoreUserRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    DeleteIgnoreUserRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DeleteIgnoreUserRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DeleteIgnoreUserRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    DeleteIgnoreUserRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DeleteIgnoreUserRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DeleteIgnoreUserRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    DeleteIgnoreUserRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DeleteIgnoreUserRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DeleteIgnoreUserRequest.prototype.getUserId = function () {
        return this.userId;
    };
    DeleteIgnoreUserRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    DeleteIgnoreUserRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    DeleteIgnoreUserRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    DeleteIgnoreUserRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    DeleteIgnoreUserRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    DeleteIgnoreUserRequest.fromDict = function (data) {
        return new DeleteIgnoreUserRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    DeleteIgnoreUserRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return DeleteIgnoreUserRequest;
}());
exports.default = DeleteIgnoreUserRequest;
//# sourceMappingURL=DeleteIgnoreUserRequest.js.map
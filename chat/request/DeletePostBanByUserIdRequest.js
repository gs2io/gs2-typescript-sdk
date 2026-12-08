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
var DeletePostBanByUserIdRequest = /** @class */ (function () {
    function DeletePostBanByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.postBanName = null;
        this.timeOffsetToken = null;
        this.duplicationAvoider = null;
    }
    DeletePostBanByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    DeletePostBanByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DeletePostBanByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DeletePostBanByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    DeletePostBanByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DeletePostBanByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DeletePostBanByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    DeletePostBanByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DeletePostBanByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DeletePostBanByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    DeletePostBanByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    DeletePostBanByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    DeletePostBanByUserIdRequest.prototype.getPostBanName = function () {
        return this.postBanName;
    };
    DeletePostBanByUserIdRequest.prototype.setPostBanName = function (postBanName) {
        this.postBanName = postBanName;
        return this;
    };
    DeletePostBanByUserIdRequest.prototype.withPostBanName = function (postBanName) {
        this.postBanName = postBanName;
        return this;
    };
    DeletePostBanByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    DeletePostBanByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    DeletePostBanByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    DeletePostBanByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    DeletePostBanByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    DeletePostBanByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    DeletePostBanByUserIdRequest.fromDict = function (data) {
        return new DeletePostBanByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withPostBanName(data["postBanName"])
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    DeletePostBanByUserIdRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "postBanName": this.getPostBanName(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return DeletePostBanByUserIdRequest;
}());
exports.default = DeletePostBanByUserIdRequest;
//# sourceMappingURL=DeletePostBanByUserIdRequest.js.map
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
var GetLevelSyncByUserIdRequest = /** @class */ (function () {
    function GetLevelSyncByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.experienceName = null;
        this.timeOffsetToken = null;
    }
    GetLevelSyncByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    GetLevelSyncByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetLevelSyncByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetLevelSyncByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    GetLevelSyncByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetLevelSyncByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetLevelSyncByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    GetLevelSyncByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetLevelSyncByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetLevelSyncByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    GetLevelSyncByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    GetLevelSyncByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    GetLevelSyncByUserIdRequest.prototype.getExperienceName = function () {
        return this.experienceName;
    };
    GetLevelSyncByUserIdRequest.prototype.setExperienceName = function (experienceName) {
        this.experienceName = experienceName;
        return this;
    };
    GetLevelSyncByUserIdRequest.prototype.withExperienceName = function (experienceName) {
        this.experienceName = experienceName;
        return this;
    };
    GetLevelSyncByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    GetLevelSyncByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    GetLevelSyncByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    GetLevelSyncByUserIdRequest.fromDict = function (data) {
        return new GetLevelSyncByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withExperienceName(data["experienceName"])
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    GetLevelSyncByUserIdRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "experienceName": this.getExperienceName(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return GetLevelSyncByUserIdRequest;
}());
exports.default = GetLevelSyncByUserIdRequest;
//# sourceMappingURL=GetLevelSyncByUserIdRequest.js.map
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
var SetLevelSyncByUserIdRequest = /** @class */ (function () {
    function SetLevelSyncByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.experienceName = null;
        this.propertyIds = null;
        this.timeOffsetToken = null;
        this.duplicationAvoider = null;
    }
    SetLevelSyncByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    SetLevelSyncByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    SetLevelSyncByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    SetLevelSyncByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    SetLevelSyncByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    SetLevelSyncByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    SetLevelSyncByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    SetLevelSyncByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    SetLevelSyncByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    SetLevelSyncByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    SetLevelSyncByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    SetLevelSyncByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    SetLevelSyncByUserIdRequest.prototype.getExperienceName = function () {
        return this.experienceName;
    };
    SetLevelSyncByUserIdRequest.prototype.setExperienceName = function (experienceName) {
        this.experienceName = experienceName;
        return this;
    };
    SetLevelSyncByUserIdRequest.prototype.withExperienceName = function (experienceName) {
        this.experienceName = experienceName;
        return this;
    };
    SetLevelSyncByUserIdRequest.prototype.getPropertyIds = function () {
        return this.propertyIds;
    };
    SetLevelSyncByUserIdRequest.prototype.setPropertyIds = function (propertyIds) {
        this.propertyIds = propertyIds;
        return this;
    };
    SetLevelSyncByUserIdRequest.prototype.withPropertyIds = function (propertyIds) {
        this.propertyIds = propertyIds;
        return this;
    };
    SetLevelSyncByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    SetLevelSyncByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    SetLevelSyncByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    SetLevelSyncByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    SetLevelSyncByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    SetLevelSyncByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    SetLevelSyncByUserIdRequest.fromDict = function (data) {
        return new SetLevelSyncByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withExperienceName(data["experienceName"])
            .withPropertyIds(data.propertyIds ?
            data.propertyIds.map(function (item) {
                return item;
            }) : null)
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    SetLevelSyncByUserIdRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "experienceName": this.getExperienceName(),
            "propertyIds": this.getPropertyIds() ?
                this.getPropertyIds().map(function (item) {
                    return item;
                }) : null,
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return SetLevelSyncByUserIdRequest;
}());
exports.default = SetLevelSyncByUserIdRequest;
//# sourceMappingURL=SetLevelSyncByUserIdRequest.js.map
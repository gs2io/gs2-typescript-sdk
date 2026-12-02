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
var SetLevelSyncCapacityByUserIdRequest = /** @class */ (function () {
    function SetLevelSyncCapacityByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.experienceName = null;
        this.capacity = null;
        this.timeOffsetToken = null;
        this.duplicationAvoider = null;
    }
    SetLevelSyncCapacityByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.getExperienceName = function () {
        return this.experienceName;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.setExperienceName = function (experienceName) {
        this.experienceName = experienceName;
        return this;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.withExperienceName = function (experienceName) {
        this.experienceName = experienceName;
        return this;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.getCapacity = function () {
        return this.capacity;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.setCapacity = function (capacity) {
        this.capacity = capacity;
        return this;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.withCapacity = function (capacity) {
        this.capacity = capacity;
        return this;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    SetLevelSyncCapacityByUserIdRequest.fromDict = function (data) {
        return new SetLevelSyncCapacityByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withExperienceName(data["experienceName"])
            .withCapacity(data["capacity"])
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    SetLevelSyncCapacityByUserIdRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "experienceName": this.getExperienceName(),
            "capacity": this.getCapacity(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return SetLevelSyncCapacityByUserIdRequest;
}());
exports.default = SetLevelSyncCapacityByUserIdRequest;
//# sourceMappingURL=SetLevelSyncCapacityByUserIdRequest.js.map
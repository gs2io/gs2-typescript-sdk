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
var SubLevelSyncCapacityByUserIdRequest = /** @class */ (function () {
    function SubLevelSyncCapacityByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.experienceName = null;
        this.capacity = null;
        this.timeOffsetToken = null;
        this.duplicationAvoider = null;
    }
    SubLevelSyncCapacityByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.getExperienceName = function () {
        return this.experienceName;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.setExperienceName = function (experienceName) {
        this.experienceName = experienceName;
        return this;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.withExperienceName = function (experienceName) {
        this.experienceName = experienceName;
        return this;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.getCapacity = function () {
        return this.capacity;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.setCapacity = function (capacity) {
        this.capacity = capacity;
        return this;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.withCapacity = function (capacity) {
        this.capacity = capacity;
        return this;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    SubLevelSyncCapacityByUserIdRequest.fromDict = function (data) {
        return new SubLevelSyncCapacityByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withExperienceName(data["experienceName"])
            .withCapacity(data["capacity"])
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    SubLevelSyncCapacityByUserIdRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "experienceName": this.getExperienceName(),
            "capacity": this.getCapacity(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return SubLevelSyncCapacityByUserIdRequest;
}());
exports.default = SubLevelSyncCapacityByUserIdRequest;
//# sourceMappingURL=SubLevelSyncCapacityByUserIdRequest.js.map
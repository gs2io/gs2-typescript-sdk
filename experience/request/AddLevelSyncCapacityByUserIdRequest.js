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
var AddLevelSyncCapacityByUserIdRequest = /** @class */ (function () {
    function AddLevelSyncCapacityByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.experienceName = null;
        this.capacity = null;
        this.timeOffsetToken = null;
        this.duplicationAvoider = null;
    }
    AddLevelSyncCapacityByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.getExperienceName = function () {
        return this.experienceName;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.setExperienceName = function (experienceName) {
        this.experienceName = experienceName;
        return this;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.withExperienceName = function (experienceName) {
        this.experienceName = experienceName;
        return this;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.getCapacity = function () {
        return this.capacity;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.setCapacity = function (capacity) {
        this.capacity = capacity;
        return this;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.withCapacity = function (capacity) {
        this.capacity = capacity;
        return this;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    AddLevelSyncCapacityByUserIdRequest.fromDict = function (data) {
        return new AddLevelSyncCapacityByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withExperienceName(data["experienceName"])
            .withCapacity(data["capacity"])
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    AddLevelSyncCapacityByUserIdRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "experienceName": this.getExperienceName(),
            "capacity": this.getCapacity(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return AddLevelSyncCapacityByUserIdRequest;
}());
exports.default = AddLevelSyncCapacityByUserIdRequest;
//# sourceMappingURL=AddLevelSyncCapacityByUserIdRequest.js.map
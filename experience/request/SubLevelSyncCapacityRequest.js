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
var SubLevelSyncCapacityRequest = /** @class */ (function () {
    function SubLevelSyncCapacityRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.accessToken = null;
        this.experienceName = null;
        this.capacity = null;
        this.duplicationAvoider = null;
    }
    SubLevelSyncCapacityRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    SubLevelSyncCapacityRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    SubLevelSyncCapacityRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    SubLevelSyncCapacityRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    SubLevelSyncCapacityRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    SubLevelSyncCapacityRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    SubLevelSyncCapacityRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    SubLevelSyncCapacityRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    SubLevelSyncCapacityRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    SubLevelSyncCapacityRequest.prototype.getAccessToken = function () {
        return this.accessToken;
    };
    SubLevelSyncCapacityRequest.prototype.setAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    SubLevelSyncCapacityRequest.prototype.withAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    SubLevelSyncCapacityRequest.prototype.getExperienceName = function () {
        return this.experienceName;
    };
    SubLevelSyncCapacityRequest.prototype.setExperienceName = function (experienceName) {
        this.experienceName = experienceName;
        return this;
    };
    SubLevelSyncCapacityRequest.prototype.withExperienceName = function (experienceName) {
        this.experienceName = experienceName;
        return this;
    };
    SubLevelSyncCapacityRequest.prototype.getCapacity = function () {
        return this.capacity;
    };
    SubLevelSyncCapacityRequest.prototype.setCapacity = function (capacity) {
        this.capacity = capacity;
        return this;
    };
    SubLevelSyncCapacityRequest.prototype.withCapacity = function (capacity) {
        this.capacity = capacity;
        return this;
    };
    SubLevelSyncCapacityRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    SubLevelSyncCapacityRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    SubLevelSyncCapacityRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    SubLevelSyncCapacityRequest.fromDict = function (data) {
        return new SubLevelSyncCapacityRequest()
            .withNamespaceName(data["namespaceName"])
            .withAccessToken(data["accessToken"])
            .withExperienceName(data["experienceName"])
            .withCapacity(data["capacity"]);
    };
    SubLevelSyncCapacityRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "accessToken": this.getAccessToken(),
            "experienceName": this.getExperienceName(),
            "capacity": this.getCapacity(),
        };
    };
    return SubLevelSyncCapacityRequest;
}());
exports.default = SubLevelSyncCapacityRequest;
//# sourceMappingURL=SubLevelSyncCapacityRequest.js.map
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
var SetLevelSyncRequest = /** @class */ (function () {
    function SetLevelSyncRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.accessToken = null;
        this.experienceName = null;
        this.propertyIds = null;
        this.duplicationAvoider = null;
    }
    SetLevelSyncRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    SetLevelSyncRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    SetLevelSyncRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    SetLevelSyncRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    SetLevelSyncRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    SetLevelSyncRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    SetLevelSyncRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    SetLevelSyncRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    SetLevelSyncRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    SetLevelSyncRequest.prototype.getAccessToken = function () {
        return this.accessToken;
    };
    SetLevelSyncRequest.prototype.setAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    SetLevelSyncRequest.prototype.withAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    SetLevelSyncRequest.prototype.getExperienceName = function () {
        return this.experienceName;
    };
    SetLevelSyncRequest.prototype.setExperienceName = function (experienceName) {
        this.experienceName = experienceName;
        return this;
    };
    SetLevelSyncRequest.prototype.withExperienceName = function (experienceName) {
        this.experienceName = experienceName;
        return this;
    };
    SetLevelSyncRequest.prototype.getPropertyIds = function () {
        return this.propertyIds;
    };
    SetLevelSyncRequest.prototype.setPropertyIds = function (propertyIds) {
        this.propertyIds = propertyIds;
        return this;
    };
    SetLevelSyncRequest.prototype.withPropertyIds = function (propertyIds) {
        this.propertyIds = propertyIds;
        return this;
    };
    SetLevelSyncRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    SetLevelSyncRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    SetLevelSyncRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    SetLevelSyncRequest.fromDict = function (data) {
        return new SetLevelSyncRequest()
            .withNamespaceName(data["namespaceName"])
            .withAccessToken(data["accessToken"])
            .withExperienceName(data["experienceName"])
            .withPropertyIds(data.propertyIds ?
            data.propertyIds.map(function (item) {
                return item;
            }) : null);
    };
    SetLevelSyncRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "accessToken": this.getAccessToken(),
            "experienceName": this.getExperienceName(),
            "propertyIds": this.getPropertyIds() ?
                this.getPropertyIds().map(function (item) {
                    return item;
                }) : null,
        };
    };
    return SetLevelSyncRequest;
}());
exports.default = SetLevelSyncRequest;
//# sourceMappingURL=SetLevelSyncRequest.js.map
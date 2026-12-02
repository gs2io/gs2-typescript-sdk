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
var GetLevelSyncRequest = /** @class */ (function () {
    function GetLevelSyncRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.accessToken = null;
        this.experienceName = null;
    }
    GetLevelSyncRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    GetLevelSyncRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetLevelSyncRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetLevelSyncRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    GetLevelSyncRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetLevelSyncRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetLevelSyncRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    GetLevelSyncRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetLevelSyncRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetLevelSyncRequest.prototype.getAccessToken = function () {
        return this.accessToken;
    };
    GetLevelSyncRequest.prototype.setAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    GetLevelSyncRequest.prototype.withAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    GetLevelSyncRequest.prototype.getExperienceName = function () {
        return this.experienceName;
    };
    GetLevelSyncRequest.prototype.setExperienceName = function (experienceName) {
        this.experienceName = experienceName;
        return this;
    };
    GetLevelSyncRequest.prototype.withExperienceName = function (experienceName) {
        this.experienceName = experienceName;
        return this;
    };
    GetLevelSyncRequest.fromDict = function (data) {
        return new GetLevelSyncRequest()
            .withNamespaceName(data["namespaceName"])
            .withAccessToken(data["accessToken"])
            .withExperienceName(data["experienceName"]);
    };
    GetLevelSyncRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "accessToken": this.getAccessToken(),
            "experienceName": this.getExperienceName(),
        };
    };
    return GetLevelSyncRequest;
}());
exports.default = GetLevelSyncRequest;
//# sourceMappingURL=GetLevelSyncRequest.js.map
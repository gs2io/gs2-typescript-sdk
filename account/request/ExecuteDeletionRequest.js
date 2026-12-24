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
var ExecuteDeletionRequest = /** @class */ (function () {
    function ExecuteDeletionRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.accessToken = null;
        this.duplicationAvoider = null;
    }
    ExecuteDeletionRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    ExecuteDeletionRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    ExecuteDeletionRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    ExecuteDeletionRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    ExecuteDeletionRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    ExecuteDeletionRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    ExecuteDeletionRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    ExecuteDeletionRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    ExecuteDeletionRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    ExecuteDeletionRequest.prototype.getAccessToken = function () {
        return this.accessToken;
    };
    ExecuteDeletionRequest.prototype.setAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    ExecuteDeletionRequest.prototype.withAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    ExecuteDeletionRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    ExecuteDeletionRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    ExecuteDeletionRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    ExecuteDeletionRequest.fromDict = function (data) {
        return new ExecuteDeletionRequest()
            .withNamespaceName(data["namespaceName"])
            .withAccessToken(data["accessToken"]);
    };
    ExecuteDeletionRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "accessToken": this.getAccessToken(),
        };
    };
    return ExecuteDeletionRequest;
}());
exports.default = ExecuteDeletionRequest;
//# sourceMappingURL=ExecuteDeletionRequest.js.map
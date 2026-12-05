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
var tslib_1 = require("tslib");
var Gs2Exchange = tslib_1.__importStar(require("../model"));
var CancelAwaitRequest = /** @class */ (function () {
    function CancelAwaitRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.accessToken = null;
        this.awaitName = null;
        this.config = null;
        this.duplicationAvoider = null;
    }
    CancelAwaitRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    CancelAwaitRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    CancelAwaitRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    CancelAwaitRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    CancelAwaitRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    CancelAwaitRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    CancelAwaitRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    CancelAwaitRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    CancelAwaitRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    CancelAwaitRequest.prototype.getAccessToken = function () {
        return this.accessToken;
    };
    CancelAwaitRequest.prototype.setAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    CancelAwaitRequest.prototype.withAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    CancelAwaitRequest.prototype.getAwaitName = function () {
        return this.awaitName;
    };
    CancelAwaitRequest.prototype.setAwaitName = function (awaitName) {
        this.awaitName = awaitName;
        return this;
    };
    CancelAwaitRequest.prototype.withAwaitName = function (awaitName) {
        this.awaitName = awaitName;
        return this;
    };
    CancelAwaitRequest.prototype.getConfig = function () {
        return this.config;
    };
    CancelAwaitRequest.prototype.setConfig = function (config) {
        this.config = config;
        return this;
    };
    CancelAwaitRequest.prototype.withConfig = function (config) {
        this.config = config;
        return this;
    };
    CancelAwaitRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    CancelAwaitRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    CancelAwaitRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    CancelAwaitRequest.fromDict = function (data) {
        return new CancelAwaitRequest()
            .withNamespaceName(data["namespaceName"])
            .withAccessToken(data["accessToken"])
            .withAwaitName(data["awaitName"])
            .withConfig(data.config ?
            data.config.map(function (item) {
                return Gs2Exchange.Config.fromDict(item);
            }) : null);
    };
    CancelAwaitRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "accessToken": this.getAccessToken(),
            "awaitName": this.getAwaitName(),
            "config": this.getConfig() ?
                this.getConfig().map(function (item) {
                    return item.toDict();
                }) : null,
        };
    };
    return CancelAwaitRequest;
}());
exports.default = CancelAwaitRequest;
//# sourceMappingURL=CancelAwaitRequest.js.map
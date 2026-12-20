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
var Gs2GlobalCounter = tslib_1.__importStar(require("../model"));
var ReceiveRewardRequest = /** @class */ (function () {
    function ReceiveRewardRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.accessToken = null;
        this.counterName = null;
        this.targetId = null;
        this.threshold = null;
        this.config = null;
        this.duplicationAvoider = null;
    }
    ReceiveRewardRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    ReceiveRewardRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    ReceiveRewardRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    ReceiveRewardRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    ReceiveRewardRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    ReceiveRewardRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    ReceiveRewardRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    ReceiveRewardRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    ReceiveRewardRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    ReceiveRewardRequest.prototype.getAccessToken = function () {
        return this.accessToken;
    };
    ReceiveRewardRequest.prototype.setAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    ReceiveRewardRequest.prototype.withAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    ReceiveRewardRequest.prototype.getCounterName = function () {
        return this.counterName;
    };
    ReceiveRewardRequest.prototype.setCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    ReceiveRewardRequest.prototype.withCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    ReceiveRewardRequest.prototype.getTargetId = function () {
        return this.targetId;
    };
    ReceiveRewardRequest.prototype.setTargetId = function (targetId) {
        this.targetId = targetId;
        return this;
    };
    ReceiveRewardRequest.prototype.withTargetId = function (targetId) {
        this.targetId = targetId;
        return this;
    };
    ReceiveRewardRequest.prototype.getThreshold = function () {
        return this.threshold;
    };
    ReceiveRewardRequest.prototype.setThreshold = function (threshold) {
        this.threshold = threshold;
        return this;
    };
    ReceiveRewardRequest.prototype.withThreshold = function (threshold) {
        this.threshold = threshold;
        return this;
    };
    ReceiveRewardRequest.prototype.getConfig = function () {
        return this.config;
    };
    ReceiveRewardRequest.prototype.setConfig = function (config) {
        this.config = config;
        return this;
    };
    ReceiveRewardRequest.prototype.withConfig = function (config) {
        this.config = config;
        return this;
    };
    ReceiveRewardRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    ReceiveRewardRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    ReceiveRewardRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    ReceiveRewardRequest.fromDict = function (data) {
        return new ReceiveRewardRequest()
            .withNamespaceName(data["namespaceName"])
            .withAccessToken(data["accessToken"])
            .withCounterName(data["counterName"])
            .withTargetId(data["targetId"])
            .withThreshold(data["threshold"])
            .withConfig(data.config ?
            data.config.map(function (item) {
                return Gs2GlobalCounter.Config.fromDict(item);
            }) : null);
    };
    ReceiveRewardRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "accessToken": this.getAccessToken(),
            "counterName": this.getCounterName(),
            "targetId": this.getTargetId(),
            "threshold": this.getThreshold(),
            "config": this.getConfig() ?
                this.getConfig().map(function (item) {
                    return item.toDict();
                }) : null,
        };
    };
    return ReceiveRewardRequest;
}());
exports.default = ReceiveRewardRequest;
//# sourceMappingURL=ReceiveRewardRequest.js.map
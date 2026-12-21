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
var Gs2SeasonRating = tslib_1.__importStar(require("../model"));
var ReceiveSeasonRewardRequest = /** @class */ (function () {
    function ReceiveSeasonRewardRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.accessToken = null;
        this.seasonName = null;
        this.config = null;
        this.duplicationAvoider = null;
    }
    ReceiveSeasonRewardRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    ReceiveSeasonRewardRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    ReceiveSeasonRewardRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    ReceiveSeasonRewardRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    ReceiveSeasonRewardRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    ReceiveSeasonRewardRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    ReceiveSeasonRewardRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    ReceiveSeasonRewardRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    ReceiveSeasonRewardRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    ReceiveSeasonRewardRequest.prototype.getAccessToken = function () {
        return this.accessToken;
    };
    ReceiveSeasonRewardRequest.prototype.setAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    ReceiveSeasonRewardRequest.prototype.withAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    ReceiveSeasonRewardRequest.prototype.getSeasonName = function () {
        return this.seasonName;
    };
    ReceiveSeasonRewardRequest.prototype.setSeasonName = function (seasonName) {
        this.seasonName = seasonName;
        return this;
    };
    ReceiveSeasonRewardRequest.prototype.withSeasonName = function (seasonName) {
        this.seasonName = seasonName;
        return this;
    };
    ReceiveSeasonRewardRequest.prototype.getConfig = function () {
        return this.config;
    };
    ReceiveSeasonRewardRequest.prototype.setConfig = function (config) {
        this.config = config;
        return this;
    };
    ReceiveSeasonRewardRequest.prototype.withConfig = function (config) {
        this.config = config;
        return this;
    };
    ReceiveSeasonRewardRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    ReceiveSeasonRewardRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    ReceiveSeasonRewardRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    ReceiveSeasonRewardRequest.fromDict = function (data) {
        return new ReceiveSeasonRewardRequest()
            .withNamespaceName(data["namespaceName"])
            .withAccessToken(data["accessToken"])
            .withSeasonName(data["seasonName"])
            .withConfig(data.config ?
            data.config.map(function (item) {
                return Gs2SeasonRating.Config.fromDict(item);
            }) : null);
    };
    ReceiveSeasonRewardRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "accessToken": this.getAccessToken(),
            "seasonName": this.getSeasonName(),
            "config": this.getConfig() ?
                this.getConfig().map(function (item) {
                    return item.toDict();
                }) : null,
        };
    };
    return ReceiveSeasonRewardRequest;
}());
exports.default = ReceiveSeasonRewardRequest;
//# sourceMappingURL=ReceiveSeasonRewardRequest.js.map
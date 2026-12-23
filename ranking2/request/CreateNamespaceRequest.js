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
var Gs2Ranking2 = tslib_1.__importStar(require("../model"));
var CreateNamespaceRequest = /** @class */ (function () {
    function CreateNamespaceRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.name = null;
        this.description = null;
        this.transactionSetting = null;
        this.transactionSettingV2 = null;
        this.putGlobalRankingScoreScript = null;
        this.putClusterRankingScoreScript = null;
        this.putSubscribeRankingScoreScript = null;
        this.logSetting = null;
    }
    CreateNamespaceRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    CreateNamespaceRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    CreateNamespaceRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    CreateNamespaceRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    CreateNamespaceRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    CreateNamespaceRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    CreateNamespaceRequest.prototype.getName = function () {
        return this.name;
    };
    CreateNamespaceRequest.prototype.setName = function (name) {
        this.name = name;
        return this;
    };
    CreateNamespaceRequest.prototype.withName = function (name) {
        this.name = name;
        return this;
    };
    CreateNamespaceRequest.prototype.getDescription = function () {
        return this.description;
    };
    CreateNamespaceRequest.prototype.setDescription = function (description) {
        this.description = description;
        return this;
    };
    CreateNamespaceRequest.prototype.withDescription = function (description) {
        this.description = description;
        return this;
    };
    /** @deprecated */
    CreateNamespaceRequest.prototype.getTransactionSetting = function () {
        return this.transactionSetting;
    };
    /** @deprecated */
    CreateNamespaceRequest.prototype.setTransactionSetting = function (transactionSetting) {
        this.transactionSetting = transactionSetting;
        return this;
    };
    /** @deprecated */
    CreateNamespaceRequest.prototype.withTransactionSetting = function (transactionSetting) {
        this.transactionSetting = transactionSetting;
        return this;
    };
    CreateNamespaceRequest.prototype.getTransactionSettingV2 = function () {
        return this.transactionSettingV2;
    };
    CreateNamespaceRequest.prototype.setTransactionSettingV2 = function (transactionSettingV2) {
        this.transactionSettingV2 = transactionSettingV2;
        return this;
    };
    CreateNamespaceRequest.prototype.withTransactionSettingV2 = function (transactionSettingV2) {
        this.transactionSettingV2 = transactionSettingV2;
        return this;
    };
    CreateNamespaceRequest.prototype.getPutGlobalRankingScoreScript = function () {
        return this.putGlobalRankingScoreScript;
    };
    CreateNamespaceRequest.prototype.setPutGlobalRankingScoreScript = function (putGlobalRankingScoreScript) {
        this.putGlobalRankingScoreScript = putGlobalRankingScoreScript;
        return this;
    };
    CreateNamespaceRequest.prototype.withPutGlobalRankingScoreScript = function (putGlobalRankingScoreScript) {
        this.putGlobalRankingScoreScript = putGlobalRankingScoreScript;
        return this;
    };
    CreateNamespaceRequest.prototype.getPutClusterRankingScoreScript = function () {
        return this.putClusterRankingScoreScript;
    };
    CreateNamespaceRequest.prototype.setPutClusterRankingScoreScript = function (putClusterRankingScoreScript) {
        this.putClusterRankingScoreScript = putClusterRankingScoreScript;
        return this;
    };
    CreateNamespaceRequest.prototype.withPutClusterRankingScoreScript = function (putClusterRankingScoreScript) {
        this.putClusterRankingScoreScript = putClusterRankingScoreScript;
        return this;
    };
    CreateNamespaceRequest.prototype.getPutSubscribeRankingScoreScript = function () {
        return this.putSubscribeRankingScoreScript;
    };
    CreateNamespaceRequest.prototype.setPutSubscribeRankingScoreScript = function (putSubscribeRankingScoreScript) {
        this.putSubscribeRankingScoreScript = putSubscribeRankingScoreScript;
        return this;
    };
    CreateNamespaceRequest.prototype.withPutSubscribeRankingScoreScript = function (putSubscribeRankingScoreScript) {
        this.putSubscribeRankingScoreScript = putSubscribeRankingScoreScript;
        return this;
    };
    CreateNamespaceRequest.prototype.getLogSetting = function () {
        return this.logSetting;
    };
    CreateNamespaceRequest.prototype.setLogSetting = function (logSetting) {
        this.logSetting = logSetting;
        return this;
    };
    CreateNamespaceRequest.prototype.withLogSetting = function (logSetting) {
        this.logSetting = logSetting;
        return this;
    };
    CreateNamespaceRequest.fromDict = function (data) {
        return new CreateNamespaceRequest()
            .withName(data["name"])
            .withDescription(data["description"])
            .withTransactionSetting(Gs2Ranking2.TransactionSetting.fromDict(data["transactionSetting"]))
            .withTransactionSettingV2(Gs2Ranking2.TransactionSettingV2.fromDict(data["transactionSettingV2"]))
            .withPutGlobalRankingScoreScript(Gs2Ranking2.ScriptSetting.fromDict(data["putGlobalRankingScoreScript"]))
            .withPutClusterRankingScoreScript(Gs2Ranking2.ScriptSetting.fromDict(data["putClusterRankingScoreScript"]))
            .withPutSubscribeRankingScoreScript(Gs2Ranking2.ScriptSetting.fromDict(data["putSubscribeRankingScoreScript"]))
            .withLogSetting(Gs2Ranking2.LogSetting.fromDict(data["logSetting"]));
    };
    CreateNamespaceRequest.prototype.toDict = function () {
        var _a, _b, _c, _d, _e, _f;
        return {
            "name": this.getName(),
            "description": this.getDescription(),
            "transactionSetting": (_a = this.getTransactionSetting()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "transactionSettingV2": (_b = this.getTransactionSettingV2()) === null || _b === void 0 ? void 0 : _b.toDict(),
            "putGlobalRankingScoreScript": (_c = this.getPutGlobalRankingScoreScript()) === null || _c === void 0 ? void 0 : _c.toDict(),
            "putClusterRankingScoreScript": (_d = this.getPutClusterRankingScoreScript()) === null || _d === void 0 ? void 0 : _d.toDict(),
            "putSubscribeRankingScoreScript": (_e = this.getPutSubscribeRankingScoreScript()) === null || _e === void 0 ? void 0 : _e.toDict(),
            "logSetting": (_f = this.getLogSetting()) === null || _f === void 0 ? void 0 : _f.toDict(),
        };
    };
    return CreateNamespaceRequest;
}());
exports.default = CreateNamespaceRequest;
//# sourceMappingURL=CreateNamespaceRequest.js.map
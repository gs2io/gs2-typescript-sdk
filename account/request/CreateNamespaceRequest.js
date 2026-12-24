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
var Gs2Account = tslib_1.__importStar(require("../model"));
var CreateNamespaceRequest = /** @class */ (function () {
    function CreateNamespaceRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.name = null;
        this.description = null;
        this.transactionSetting = null;
        this.transactionSettingV2 = null;
        this.changePasswordIfTakeOver = null;
        this.differentUserIdForLoginAndDataRetention = null;
        this.createAccountScript = null;
        this.authenticationScript = null;
        this.createTakeOverScript = null;
        this.doTakeOverScript = null;
        this.banScript = null;
        this.unBanScript = null;
        this.accountDeletionSetting = null;
        this.requestDeletionScript = null;
        this.cancelDeletionScript = null;
        this.executeDeletionScript = null;
        this.revocationSetting = null;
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
    CreateNamespaceRequest.prototype.getChangePasswordIfTakeOver = function () {
        return this.changePasswordIfTakeOver;
    };
    CreateNamespaceRequest.prototype.setChangePasswordIfTakeOver = function (changePasswordIfTakeOver) {
        this.changePasswordIfTakeOver = changePasswordIfTakeOver;
        return this;
    };
    CreateNamespaceRequest.prototype.withChangePasswordIfTakeOver = function (changePasswordIfTakeOver) {
        this.changePasswordIfTakeOver = changePasswordIfTakeOver;
        return this;
    };
    CreateNamespaceRequest.prototype.getDifferentUserIdForLoginAndDataRetention = function () {
        return this.differentUserIdForLoginAndDataRetention;
    };
    CreateNamespaceRequest.prototype.setDifferentUserIdForLoginAndDataRetention = function (differentUserIdForLoginAndDataRetention) {
        this.differentUserIdForLoginAndDataRetention = differentUserIdForLoginAndDataRetention;
        return this;
    };
    CreateNamespaceRequest.prototype.withDifferentUserIdForLoginAndDataRetention = function (differentUserIdForLoginAndDataRetention) {
        this.differentUserIdForLoginAndDataRetention = differentUserIdForLoginAndDataRetention;
        return this;
    };
    CreateNamespaceRequest.prototype.getCreateAccountScript = function () {
        return this.createAccountScript;
    };
    CreateNamespaceRequest.prototype.setCreateAccountScript = function (createAccountScript) {
        this.createAccountScript = createAccountScript;
        return this;
    };
    CreateNamespaceRequest.prototype.withCreateAccountScript = function (createAccountScript) {
        this.createAccountScript = createAccountScript;
        return this;
    };
    CreateNamespaceRequest.prototype.getAuthenticationScript = function () {
        return this.authenticationScript;
    };
    CreateNamespaceRequest.prototype.setAuthenticationScript = function (authenticationScript) {
        this.authenticationScript = authenticationScript;
        return this;
    };
    CreateNamespaceRequest.prototype.withAuthenticationScript = function (authenticationScript) {
        this.authenticationScript = authenticationScript;
        return this;
    };
    CreateNamespaceRequest.prototype.getCreateTakeOverScript = function () {
        return this.createTakeOverScript;
    };
    CreateNamespaceRequest.prototype.setCreateTakeOverScript = function (createTakeOverScript) {
        this.createTakeOverScript = createTakeOverScript;
        return this;
    };
    CreateNamespaceRequest.prototype.withCreateTakeOverScript = function (createTakeOverScript) {
        this.createTakeOverScript = createTakeOverScript;
        return this;
    };
    CreateNamespaceRequest.prototype.getDoTakeOverScript = function () {
        return this.doTakeOverScript;
    };
    CreateNamespaceRequest.prototype.setDoTakeOverScript = function (doTakeOverScript) {
        this.doTakeOverScript = doTakeOverScript;
        return this;
    };
    CreateNamespaceRequest.prototype.withDoTakeOverScript = function (doTakeOverScript) {
        this.doTakeOverScript = doTakeOverScript;
        return this;
    };
    CreateNamespaceRequest.prototype.getBanScript = function () {
        return this.banScript;
    };
    CreateNamespaceRequest.prototype.setBanScript = function (banScript) {
        this.banScript = banScript;
        return this;
    };
    CreateNamespaceRequest.prototype.withBanScript = function (banScript) {
        this.banScript = banScript;
        return this;
    };
    CreateNamespaceRequest.prototype.getUnBanScript = function () {
        return this.unBanScript;
    };
    CreateNamespaceRequest.prototype.setUnBanScript = function (unBanScript) {
        this.unBanScript = unBanScript;
        return this;
    };
    CreateNamespaceRequest.prototype.withUnBanScript = function (unBanScript) {
        this.unBanScript = unBanScript;
        return this;
    };
    CreateNamespaceRequest.prototype.getAccountDeletionSetting = function () {
        return this.accountDeletionSetting;
    };
    CreateNamespaceRequest.prototype.setAccountDeletionSetting = function (accountDeletionSetting) {
        this.accountDeletionSetting = accountDeletionSetting;
        return this;
    };
    CreateNamespaceRequest.prototype.withAccountDeletionSetting = function (accountDeletionSetting) {
        this.accountDeletionSetting = accountDeletionSetting;
        return this;
    };
    CreateNamespaceRequest.prototype.getRequestDeletionScript = function () {
        return this.requestDeletionScript;
    };
    CreateNamespaceRequest.prototype.setRequestDeletionScript = function (requestDeletionScript) {
        this.requestDeletionScript = requestDeletionScript;
        return this;
    };
    CreateNamespaceRequest.prototype.withRequestDeletionScript = function (requestDeletionScript) {
        this.requestDeletionScript = requestDeletionScript;
        return this;
    };
    CreateNamespaceRequest.prototype.getCancelDeletionScript = function () {
        return this.cancelDeletionScript;
    };
    CreateNamespaceRequest.prototype.setCancelDeletionScript = function (cancelDeletionScript) {
        this.cancelDeletionScript = cancelDeletionScript;
        return this;
    };
    CreateNamespaceRequest.prototype.withCancelDeletionScript = function (cancelDeletionScript) {
        this.cancelDeletionScript = cancelDeletionScript;
        return this;
    };
    CreateNamespaceRequest.prototype.getExecuteDeletionScript = function () {
        return this.executeDeletionScript;
    };
    CreateNamespaceRequest.prototype.setExecuteDeletionScript = function (executeDeletionScript) {
        this.executeDeletionScript = executeDeletionScript;
        return this;
    };
    CreateNamespaceRequest.prototype.withExecuteDeletionScript = function (executeDeletionScript) {
        this.executeDeletionScript = executeDeletionScript;
        return this;
    };
    CreateNamespaceRequest.prototype.getRevocationSetting = function () {
        return this.revocationSetting;
    };
    CreateNamespaceRequest.prototype.setRevocationSetting = function (revocationSetting) {
        this.revocationSetting = revocationSetting;
        return this;
    };
    CreateNamespaceRequest.prototype.withRevocationSetting = function (revocationSetting) {
        this.revocationSetting = revocationSetting;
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
            .withTransactionSetting(Gs2Account.TransactionSetting.fromDict(data["transactionSetting"]))
            .withTransactionSettingV2(Gs2Account.TransactionSettingV2.fromDict(data["transactionSettingV2"]))
            .withChangePasswordIfTakeOver(data["changePasswordIfTakeOver"])
            .withDifferentUserIdForLoginAndDataRetention(data["differentUserIdForLoginAndDataRetention"])
            .withCreateAccountScript(Gs2Account.ScriptSetting.fromDict(data["createAccountScript"]))
            .withAuthenticationScript(Gs2Account.ScriptSetting.fromDict(data["authenticationScript"]))
            .withCreateTakeOverScript(Gs2Account.ScriptSetting.fromDict(data["createTakeOverScript"]))
            .withDoTakeOverScript(Gs2Account.ScriptSetting.fromDict(data["doTakeOverScript"]))
            .withBanScript(Gs2Account.ScriptSetting.fromDict(data["banScript"]))
            .withUnBanScript(Gs2Account.ScriptSetting.fromDict(data["unBanScript"]))
            .withAccountDeletionSetting(Gs2Account.AccountDeletionSetting.fromDict(data["accountDeletionSetting"]))
            .withRequestDeletionScript(Gs2Account.ScriptSetting.fromDict(data["requestDeletionScript"]))
            .withCancelDeletionScript(Gs2Account.ScriptSetting.fromDict(data["cancelDeletionScript"]))
            .withExecuteDeletionScript(Gs2Account.ScriptSetting.fromDict(data["executeDeletionScript"]))
            .withRevocationSetting(Gs2Account.RevocationSetting.fromDict(data["revocationSetting"]))
            .withLogSetting(Gs2Account.LogSetting.fromDict(data["logSetting"]));
    };
    CreateNamespaceRequest.prototype.toDict = function () {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        return {
            "name": this.getName(),
            "description": this.getDescription(),
            "transactionSetting": (_a = this.getTransactionSetting()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "transactionSettingV2": (_b = this.getTransactionSettingV2()) === null || _b === void 0 ? void 0 : _b.toDict(),
            "changePasswordIfTakeOver": this.getChangePasswordIfTakeOver(),
            "differentUserIdForLoginAndDataRetention": this.getDifferentUserIdForLoginAndDataRetention(),
            "createAccountScript": (_c = this.getCreateAccountScript()) === null || _c === void 0 ? void 0 : _c.toDict(),
            "authenticationScript": (_d = this.getAuthenticationScript()) === null || _d === void 0 ? void 0 : _d.toDict(),
            "createTakeOverScript": (_e = this.getCreateTakeOverScript()) === null || _e === void 0 ? void 0 : _e.toDict(),
            "doTakeOverScript": (_f = this.getDoTakeOverScript()) === null || _f === void 0 ? void 0 : _f.toDict(),
            "banScript": (_g = this.getBanScript()) === null || _g === void 0 ? void 0 : _g.toDict(),
            "unBanScript": (_h = this.getUnBanScript()) === null || _h === void 0 ? void 0 : _h.toDict(),
            "accountDeletionSetting": (_j = this.getAccountDeletionSetting()) === null || _j === void 0 ? void 0 : _j.toDict(),
            "requestDeletionScript": (_k = this.getRequestDeletionScript()) === null || _k === void 0 ? void 0 : _k.toDict(),
            "cancelDeletionScript": (_l = this.getCancelDeletionScript()) === null || _l === void 0 ? void 0 : _l.toDict(),
            "executeDeletionScript": (_m = this.getExecuteDeletionScript()) === null || _m === void 0 ? void 0 : _m.toDict(),
            "revocationSetting": (_o = this.getRevocationSetting()) === null || _o === void 0 ? void 0 : _o.toDict(),
            "logSetting": (_p = this.getLogSetting()) === null || _p === void 0 ? void 0 : _p.toDict(),
        };
    };
    return CreateNamespaceRequest;
}());
exports.default = CreateNamespaceRequest;
//# sourceMappingURL=CreateNamespaceRequest.js.map
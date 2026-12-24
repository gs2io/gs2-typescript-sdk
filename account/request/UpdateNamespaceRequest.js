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
var UpdateNamespaceRequest = /** @class */ (function () {
    function UpdateNamespaceRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.description = null;
        this.transactionSetting = null;
        this.transactionSettingV2 = null;
        this.changePasswordIfTakeOver = null;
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
    UpdateNamespaceRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    UpdateNamespaceRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    UpdateNamespaceRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    UpdateNamespaceRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    UpdateNamespaceRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    UpdateNamespaceRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    UpdateNamespaceRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    UpdateNamespaceRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    UpdateNamespaceRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    UpdateNamespaceRequest.prototype.getDescription = function () {
        return this.description;
    };
    UpdateNamespaceRequest.prototype.setDescription = function (description) {
        this.description = description;
        return this;
    };
    UpdateNamespaceRequest.prototype.withDescription = function (description) {
        this.description = description;
        return this;
    };
    /** @deprecated */
    UpdateNamespaceRequest.prototype.getTransactionSetting = function () {
        return this.transactionSetting;
    };
    /** @deprecated */
    UpdateNamespaceRequest.prototype.setTransactionSetting = function (transactionSetting) {
        this.transactionSetting = transactionSetting;
        return this;
    };
    /** @deprecated */
    UpdateNamespaceRequest.prototype.withTransactionSetting = function (transactionSetting) {
        this.transactionSetting = transactionSetting;
        return this;
    };
    UpdateNamespaceRequest.prototype.getTransactionSettingV2 = function () {
        return this.transactionSettingV2;
    };
    UpdateNamespaceRequest.prototype.setTransactionSettingV2 = function (transactionSettingV2) {
        this.transactionSettingV2 = transactionSettingV2;
        return this;
    };
    UpdateNamespaceRequest.prototype.withTransactionSettingV2 = function (transactionSettingV2) {
        this.transactionSettingV2 = transactionSettingV2;
        return this;
    };
    UpdateNamespaceRequest.prototype.getChangePasswordIfTakeOver = function () {
        return this.changePasswordIfTakeOver;
    };
    UpdateNamespaceRequest.prototype.setChangePasswordIfTakeOver = function (changePasswordIfTakeOver) {
        this.changePasswordIfTakeOver = changePasswordIfTakeOver;
        return this;
    };
    UpdateNamespaceRequest.prototype.withChangePasswordIfTakeOver = function (changePasswordIfTakeOver) {
        this.changePasswordIfTakeOver = changePasswordIfTakeOver;
        return this;
    };
    UpdateNamespaceRequest.prototype.getCreateAccountScript = function () {
        return this.createAccountScript;
    };
    UpdateNamespaceRequest.prototype.setCreateAccountScript = function (createAccountScript) {
        this.createAccountScript = createAccountScript;
        return this;
    };
    UpdateNamespaceRequest.prototype.withCreateAccountScript = function (createAccountScript) {
        this.createAccountScript = createAccountScript;
        return this;
    };
    UpdateNamespaceRequest.prototype.getAuthenticationScript = function () {
        return this.authenticationScript;
    };
    UpdateNamespaceRequest.prototype.setAuthenticationScript = function (authenticationScript) {
        this.authenticationScript = authenticationScript;
        return this;
    };
    UpdateNamespaceRequest.prototype.withAuthenticationScript = function (authenticationScript) {
        this.authenticationScript = authenticationScript;
        return this;
    };
    UpdateNamespaceRequest.prototype.getCreateTakeOverScript = function () {
        return this.createTakeOverScript;
    };
    UpdateNamespaceRequest.prototype.setCreateTakeOverScript = function (createTakeOverScript) {
        this.createTakeOverScript = createTakeOverScript;
        return this;
    };
    UpdateNamespaceRequest.prototype.withCreateTakeOverScript = function (createTakeOverScript) {
        this.createTakeOverScript = createTakeOverScript;
        return this;
    };
    UpdateNamespaceRequest.prototype.getDoTakeOverScript = function () {
        return this.doTakeOverScript;
    };
    UpdateNamespaceRequest.prototype.setDoTakeOverScript = function (doTakeOverScript) {
        this.doTakeOverScript = doTakeOverScript;
        return this;
    };
    UpdateNamespaceRequest.prototype.withDoTakeOverScript = function (doTakeOverScript) {
        this.doTakeOverScript = doTakeOverScript;
        return this;
    };
    UpdateNamespaceRequest.prototype.getBanScript = function () {
        return this.banScript;
    };
    UpdateNamespaceRequest.prototype.setBanScript = function (banScript) {
        this.banScript = banScript;
        return this;
    };
    UpdateNamespaceRequest.prototype.withBanScript = function (banScript) {
        this.banScript = banScript;
        return this;
    };
    UpdateNamespaceRequest.prototype.getUnBanScript = function () {
        return this.unBanScript;
    };
    UpdateNamespaceRequest.prototype.setUnBanScript = function (unBanScript) {
        this.unBanScript = unBanScript;
        return this;
    };
    UpdateNamespaceRequest.prototype.withUnBanScript = function (unBanScript) {
        this.unBanScript = unBanScript;
        return this;
    };
    UpdateNamespaceRequest.prototype.getAccountDeletionSetting = function () {
        return this.accountDeletionSetting;
    };
    UpdateNamespaceRequest.prototype.setAccountDeletionSetting = function (accountDeletionSetting) {
        this.accountDeletionSetting = accountDeletionSetting;
        return this;
    };
    UpdateNamespaceRequest.prototype.withAccountDeletionSetting = function (accountDeletionSetting) {
        this.accountDeletionSetting = accountDeletionSetting;
        return this;
    };
    UpdateNamespaceRequest.prototype.getRequestDeletionScript = function () {
        return this.requestDeletionScript;
    };
    UpdateNamespaceRequest.prototype.setRequestDeletionScript = function (requestDeletionScript) {
        this.requestDeletionScript = requestDeletionScript;
        return this;
    };
    UpdateNamespaceRequest.prototype.withRequestDeletionScript = function (requestDeletionScript) {
        this.requestDeletionScript = requestDeletionScript;
        return this;
    };
    UpdateNamespaceRequest.prototype.getCancelDeletionScript = function () {
        return this.cancelDeletionScript;
    };
    UpdateNamespaceRequest.prototype.setCancelDeletionScript = function (cancelDeletionScript) {
        this.cancelDeletionScript = cancelDeletionScript;
        return this;
    };
    UpdateNamespaceRequest.prototype.withCancelDeletionScript = function (cancelDeletionScript) {
        this.cancelDeletionScript = cancelDeletionScript;
        return this;
    };
    UpdateNamespaceRequest.prototype.getExecuteDeletionScript = function () {
        return this.executeDeletionScript;
    };
    UpdateNamespaceRequest.prototype.setExecuteDeletionScript = function (executeDeletionScript) {
        this.executeDeletionScript = executeDeletionScript;
        return this;
    };
    UpdateNamespaceRequest.prototype.withExecuteDeletionScript = function (executeDeletionScript) {
        this.executeDeletionScript = executeDeletionScript;
        return this;
    };
    UpdateNamespaceRequest.prototype.getRevocationSetting = function () {
        return this.revocationSetting;
    };
    UpdateNamespaceRequest.prototype.setRevocationSetting = function (revocationSetting) {
        this.revocationSetting = revocationSetting;
        return this;
    };
    UpdateNamespaceRequest.prototype.withRevocationSetting = function (revocationSetting) {
        this.revocationSetting = revocationSetting;
        return this;
    };
    UpdateNamespaceRequest.prototype.getLogSetting = function () {
        return this.logSetting;
    };
    UpdateNamespaceRequest.prototype.setLogSetting = function (logSetting) {
        this.logSetting = logSetting;
        return this;
    };
    UpdateNamespaceRequest.prototype.withLogSetting = function (logSetting) {
        this.logSetting = logSetting;
        return this;
    };
    UpdateNamespaceRequest.fromDict = function (data) {
        return new UpdateNamespaceRequest()
            .withNamespaceName(data["namespaceName"])
            .withDescription(data["description"])
            .withTransactionSetting(Gs2Account.TransactionSetting.fromDict(data["transactionSetting"]))
            .withTransactionSettingV2(Gs2Account.TransactionSettingV2.fromDict(data["transactionSettingV2"]))
            .withChangePasswordIfTakeOver(data["changePasswordIfTakeOver"])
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
    UpdateNamespaceRequest.prototype.toDict = function () {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        return {
            "namespaceName": this.getNamespaceName(),
            "description": this.getDescription(),
            "transactionSetting": (_a = this.getTransactionSetting()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "transactionSettingV2": (_b = this.getTransactionSettingV2()) === null || _b === void 0 ? void 0 : _b.toDict(),
            "changePasswordIfTakeOver": this.getChangePasswordIfTakeOver(),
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
    return UpdateNamespaceRequest;
}());
exports.default = UpdateNamespaceRequest;
//# sourceMappingURL=UpdateNamespaceRequest.js.map
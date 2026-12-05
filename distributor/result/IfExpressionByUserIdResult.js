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
var Gs2Distributor = tslib_1.__importStar(require("../model"));
var IfExpressionByUserIdResult = /** @class */ (function () {
    function IfExpressionByUserIdResult() {
        this.item = null;
        this.expressionResult = null;
        this.revertAcquireActions = null;
    }
    IfExpressionByUserIdResult.prototype.getItem = function () {
        return this.item;
    };
    IfExpressionByUserIdResult.prototype.setItem = function (item) {
        this.item = item;
        return this;
    };
    IfExpressionByUserIdResult.prototype.withItem = function (item) {
        this.item = item;
        return this;
    };
    IfExpressionByUserIdResult.prototype.getExpressionResult = function () {
        return this.expressionResult;
    };
    IfExpressionByUserIdResult.prototype.setExpressionResult = function (expressionResult) {
        this.expressionResult = expressionResult;
        return this;
    };
    IfExpressionByUserIdResult.prototype.withExpressionResult = function (expressionResult) {
        this.expressionResult = expressionResult;
        return this;
    };
    IfExpressionByUserIdResult.prototype.getRevertAcquireActions = function () {
        return this.revertAcquireActions;
    };
    IfExpressionByUserIdResult.prototype.setRevertAcquireActions = function (revertAcquireActions) {
        this.revertAcquireActions = revertAcquireActions;
        return this;
    };
    IfExpressionByUserIdResult.prototype.withRevertAcquireActions = function (revertAcquireActions) {
        this.revertAcquireActions = revertAcquireActions;
        return this;
    };
    IfExpressionByUserIdResult.fromDict = function (data) {
        return new IfExpressionByUserIdResult()
            .withItem(Gs2Distributor.TransactionResult.fromDict(data["item"]))
            .withExpressionResult(data["expressionResult"])
            .withRevertAcquireActions(data.revertAcquireActions ?
            data.revertAcquireActions.map(function (item) {
                return Gs2Distributor.AcquireAction.fromDict(item);
            }) : null);
    };
    IfExpressionByUserIdResult.prototype.toDict = function () {
        var _a;
        return {
            "item": (_a = this.getItem()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "expressionResult": this.getExpressionResult(),
            "revertAcquireActions": this.getRevertAcquireActions() ?
                this.getRevertAcquireActions().map(function (item) {
                    return item.toDict();
                }) : null,
        };
    };
    return IfExpressionByUserIdResult;
}());
exports.default = IfExpressionByUserIdResult;
//# sourceMappingURL=IfExpressionByUserIdResult.js.map
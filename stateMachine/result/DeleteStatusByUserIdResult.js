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
var Gs2StateMachine = tslib_1.__importStar(require("../model"));
var DeleteStatusByUserIdResult = /** @class */ (function () {
    function DeleteStatusByUserIdResult() {
        this.item = null;
        this.revertAcquireActions = null;
    }
    DeleteStatusByUserIdResult.prototype.getItem = function () {
        return this.item;
    };
    DeleteStatusByUserIdResult.prototype.setItem = function (item) {
        this.item = item;
        return this;
    };
    DeleteStatusByUserIdResult.prototype.withItem = function (item) {
        this.item = item;
        return this;
    };
    DeleteStatusByUserIdResult.prototype.getRevertAcquireActions = function () {
        return this.revertAcquireActions;
    };
    DeleteStatusByUserIdResult.prototype.setRevertAcquireActions = function (revertAcquireActions) {
        this.revertAcquireActions = revertAcquireActions;
        return this;
    };
    DeleteStatusByUserIdResult.prototype.withRevertAcquireActions = function (revertAcquireActions) {
        this.revertAcquireActions = revertAcquireActions;
        return this;
    };
    DeleteStatusByUserIdResult.fromDict = function (data) {
        return new DeleteStatusByUserIdResult()
            .withItem(Gs2StateMachine.Status.fromDict(data["item"]))
            .withRevertAcquireActions(data.revertAcquireActions ?
            data.revertAcquireActions.map(function (item) {
                return Gs2StateMachine.AcquireAction.fromDict(item);
            }) : null);
    };
    DeleteStatusByUserIdResult.prototype.toDict = function () {
        var _a;
        return {
            "item": (_a = this.getItem()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "revertAcquireActions": this.getRevertAcquireActions() ?
                this.getRevertAcquireActions().map(function (item) {
                    return item.toDict();
                }) : null,
        };
    };
    return DeleteStatusByUserIdResult;
}());
exports.default = DeleteStatusByUserIdResult;
//# sourceMappingURL=DeleteStatusByUserIdResult.js.map
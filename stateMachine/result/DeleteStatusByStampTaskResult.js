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
var DeleteStatusByStampTaskResult = /** @class */ (function () {
    function DeleteStatusByStampTaskResult() {
        this.item = null;
        this.newContextStack = null;
    }
    DeleteStatusByStampTaskResult.prototype.getItem = function () {
        return this.item;
    };
    DeleteStatusByStampTaskResult.prototype.setItem = function (item) {
        this.item = item;
        return this;
    };
    DeleteStatusByStampTaskResult.prototype.withItem = function (item) {
        this.item = item;
        return this;
    };
    DeleteStatusByStampTaskResult.prototype.getNewContextStack = function () {
        return this.newContextStack;
    };
    DeleteStatusByStampTaskResult.prototype.setNewContextStack = function (newContextStack) {
        this.newContextStack = newContextStack;
        return this;
    };
    DeleteStatusByStampTaskResult.prototype.withNewContextStack = function (newContextStack) {
        this.newContextStack = newContextStack;
        return this;
    };
    DeleteStatusByStampTaskResult.fromDict = function (data) {
        return new DeleteStatusByStampTaskResult()
            .withItem(Gs2StateMachine.Status.fromDict(data["item"]))
            .withNewContextStack(data["newContextStack"]);
    };
    DeleteStatusByStampTaskResult.prototype.toDict = function () {
        var _a;
        return {
            "item": (_a = this.getItem()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "newContextStack": this.getNewContextStack(),
        };
    };
    return DeleteStatusByStampTaskResult;
}());
exports.default = DeleteStatusByStampTaskResult;
//# sourceMappingURL=DeleteStatusByStampTaskResult.js.map
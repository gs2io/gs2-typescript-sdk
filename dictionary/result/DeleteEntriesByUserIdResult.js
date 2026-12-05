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
var Gs2Dictionary = tslib_1.__importStar(require("../model"));
var DeleteEntriesByUserIdResult = /** @class */ (function () {
    function DeleteEntriesByUserIdResult() {
        this.items = null;
        this.revertAcquireActions = null;
    }
    DeleteEntriesByUserIdResult.prototype.getItems = function () {
        return this.items;
    };
    DeleteEntriesByUserIdResult.prototype.setItems = function (items) {
        this.items = items;
        return this;
    };
    DeleteEntriesByUserIdResult.prototype.withItems = function (items) {
        this.items = items;
        return this;
    };
    DeleteEntriesByUserIdResult.prototype.getRevertAcquireActions = function () {
        return this.revertAcquireActions;
    };
    DeleteEntriesByUserIdResult.prototype.setRevertAcquireActions = function (revertAcquireActions) {
        this.revertAcquireActions = revertAcquireActions;
        return this;
    };
    DeleteEntriesByUserIdResult.prototype.withRevertAcquireActions = function (revertAcquireActions) {
        this.revertAcquireActions = revertAcquireActions;
        return this;
    };
    DeleteEntriesByUserIdResult.fromDict = function (data) {
        return new DeleteEntriesByUserIdResult()
            .withItems(data.items ?
            data.items.map(function (item) {
                return Gs2Dictionary.Entry.fromDict(item);
            }) : null)
            .withRevertAcquireActions(data.revertAcquireActions ?
            data.revertAcquireActions.map(function (item) {
                return Gs2Dictionary.AcquireAction.fromDict(item);
            }) : null);
    };
    DeleteEntriesByUserIdResult.prototype.toDict = function () {
        return {
            "items": this.getItems() ?
                this.getItems().map(function (item) {
                    return item.toDict();
                }) : null,
            "revertAcquireActions": this.getRevertAcquireActions() ?
                this.getRevertAcquireActions().map(function (item) {
                    return item.toDict();
                }) : null,
        };
    };
    return DeleteEntriesByUserIdResult;
}());
exports.default = DeleteEntriesByUserIdResult;
//# sourceMappingURL=DeleteEntriesByUserIdResult.js.map
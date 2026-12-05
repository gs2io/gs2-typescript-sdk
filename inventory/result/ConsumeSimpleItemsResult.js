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
var Gs2Inventory = tslib_1.__importStar(require("../model"));
var ConsumeSimpleItemsResult = /** @class */ (function () {
    function ConsumeSimpleItemsResult() {
        this.items = null;
        this.revertAcquireActions = null;
    }
    ConsumeSimpleItemsResult.prototype.getItems = function () {
        return this.items;
    };
    ConsumeSimpleItemsResult.prototype.setItems = function (items) {
        this.items = items;
        return this;
    };
    ConsumeSimpleItemsResult.prototype.withItems = function (items) {
        this.items = items;
        return this;
    };
    ConsumeSimpleItemsResult.prototype.getRevertAcquireActions = function () {
        return this.revertAcquireActions;
    };
    ConsumeSimpleItemsResult.prototype.setRevertAcquireActions = function (revertAcquireActions) {
        this.revertAcquireActions = revertAcquireActions;
        return this;
    };
    ConsumeSimpleItemsResult.prototype.withRevertAcquireActions = function (revertAcquireActions) {
        this.revertAcquireActions = revertAcquireActions;
        return this;
    };
    ConsumeSimpleItemsResult.fromDict = function (data) {
        return new ConsumeSimpleItemsResult()
            .withItems(data.items ?
            data.items.map(function (item) {
                return Gs2Inventory.SimpleItem.fromDict(item);
            }) : null)
            .withRevertAcquireActions(data.revertAcquireActions ?
            data.revertAcquireActions.map(function (item) {
                return Gs2Inventory.AcquireAction.fromDict(item);
            }) : null);
    };
    ConsumeSimpleItemsResult.prototype.toDict = function () {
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
    return ConsumeSimpleItemsResult;
}());
exports.default = ConsumeSimpleItemsResult;
//# sourceMappingURL=ConsumeSimpleItemsResult.js.map
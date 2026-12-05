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
var Gs2Log = tslib_1.__importStar(require("../model"));
var DescribeResourceFlowPivotsResult = /** @class */ (function () {
    function DescribeResourceFlowPivotsResult() {
        this.items = null;
    }
    DescribeResourceFlowPivotsResult.prototype.getItems = function () {
        return this.items;
    };
    DescribeResourceFlowPivotsResult.prototype.setItems = function (items) {
        this.items = items;
        return this;
    };
    DescribeResourceFlowPivotsResult.prototype.withItems = function (items) {
        this.items = items;
        return this;
    };
    DescribeResourceFlowPivotsResult.fromDict = function (data) {
        return new DescribeResourceFlowPivotsResult()
            .withItems(data.items ?
            data.items.map(function (item) {
                return Gs2Log.ResourceFlowPivot.fromDict(item);
            }) : null);
    };
    DescribeResourceFlowPivotsResult.prototype.toDict = function () {
        return {
            "items": this.getItems() ?
                this.getItems().map(function (item) {
                    return item.toDict();
                }) : null,
        };
    };
    return DescribeResourceFlowPivotsResult;
}());
exports.default = DescribeResourceFlowPivotsResult;
//# sourceMappingURL=DescribeResourceFlowPivotsResult.js.map
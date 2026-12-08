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
var Gs2Chat = tslib_1.__importStar(require("../model"));
var DescribePostBansResult = /** @class */ (function () {
    function DescribePostBansResult() {
        this.items = null;
        this.nextPageToken = null;
    }
    DescribePostBansResult.prototype.getItems = function () {
        return this.items;
    };
    DescribePostBansResult.prototype.setItems = function (items) {
        this.items = items;
        return this;
    };
    DescribePostBansResult.prototype.withItems = function (items) {
        this.items = items;
        return this;
    };
    DescribePostBansResult.prototype.getNextPageToken = function () {
        return this.nextPageToken;
    };
    DescribePostBansResult.prototype.setNextPageToken = function (nextPageToken) {
        this.nextPageToken = nextPageToken;
        return this;
    };
    DescribePostBansResult.prototype.withNextPageToken = function (nextPageToken) {
        this.nextPageToken = nextPageToken;
        return this;
    };
    DescribePostBansResult.fromDict = function (data) {
        return new DescribePostBansResult()
            .withItems(data.items ?
            data.items.map(function (item) {
                return Gs2Chat.PostBan.fromDict(item);
            }) : null)
            .withNextPageToken(data["nextPageToken"]);
    };
    DescribePostBansResult.prototype.toDict = function () {
        return {
            "items": this.getItems() ?
                this.getItems().map(function (item) {
                    return item.toDict();
                }) : null,
            "nextPageToken": this.getNextPageToken(),
        };
    };
    return DescribePostBansResult;
}());
exports.default = DescribePostBansResult;
//# sourceMappingURL=DescribePostBansResult.js.map
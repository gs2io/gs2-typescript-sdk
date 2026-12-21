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
var Gs2SeasonRating = tslib_1.__importStar(require("../model"));
var DescribeParticipationsResult = /** @class */ (function () {
    function DescribeParticipationsResult() {
        this.items = null;
        this.nextPageToken = null;
    }
    DescribeParticipationsResult.prototype.getItems = function () {
        return this.items;
    };
    DescribeParticipationsResult.prototype.setItems = function (items) {
        this.items = items;
        return this;
    };
    DescribeParticipationsResult.prototype.withItems = function (items) {
        this.items = items;
        return this;
    };
    DescribeParticipationsResult.prototype.getNextPageToken = function () {
        return this.nextPageToken;
    };
    DescribeParticipationsResult.prototype.setNextPageToken = function (nextPageToken) {
        this.nextPageToken = nextPageToken;
        return this;
    };
    DescribeParticipationsResult.prototype.withNextPageToken = function (nextPageToken) {
        this.nextPageToken = nextPageToken;
        return this;
    };
    DescribeParticipationsResult.fromDict = function (data) {
        return new DescribeParticipationsResult()
            .withItems(data.items ?
            data.items.map(function (item) {
                return Gs2SeasonRating.Participation.fromDict(item);
            }) : null)
            .withNextPageToken(data["nextPageToken"]);
    };
    DescribeParticipationsResult.prototype.toDict = function () {
        return {
            "items": this.getItems() ?
                this.getItems().map(function (item) {
                    return item.toDict();
                }) : null,
            "nextPageToken": this.getNextPageToken(),
        };
    };
    return DescribeParticipationsResult;
}());
exports.default = DescribeParticipationsResult;
//# sourceMappingURL=DescribeParticipationsResult.js.map